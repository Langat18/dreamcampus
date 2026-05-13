<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Campus;
use App\Models\Ticket;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    // GET /api/v1/reports/campuses
    public function campuses(Request $request): JsonResponse
    {
        $campuses = Campus::all();
        $today    = now()->toDateString();

        // One query to get all stats across all campuses (PostgreSQL FILTER syntax)
        $stats = DB::table('tickets')
            ->selectRaw("
                campus_id,
                COUNT(*)                                                    AS total_tickets,
                COUNT(*) FILTER (WHERE status IN ('open','in_progress'))    AS open_tickets,
                COUNT(*) FILTER (WHERE status = 'resolved'
                                   AND DATE(resolved_at) = ?)               AS resolved_today,
                ROUND(
                    AVG(
                        EXTRACT(EPOCH FROM (resolved_at - created_at)) / 3600
                    ) FILTER (WHERE resolved_at IS NOT NULL), 1
                )                                                            AS avg_resolution
            ", [$today])
            ->groupBy('campus_id')
            ->get()
            ->keyBy('campus_id');

        $summaries = $campuses->map(function ($campus) use ($stats) {
            $s = $stats->get($campus->id);

            return [
                'campus' => [
                    'id'    => $campus->id,
                    'name'  => $campus->name,
                    'is_hq' => $campus->is_hq,
                ],
                'total_tickets'  => (int)   ($s->total_tickets  ?? 0),
                'open_tickets'   => (int)   ($s->open_tickets   ?? 0),
                'resolved_today' => (int)   ($s->resolved_today ?? 0),
                'avg_resolution' => (float) ($s->avg_resolution ?? 0),
            ];
        });

        return response()->json(['data' => $summaries->values()]);
    }

    // GET /api/v1/reports/departments?campus_id=nairobi
    public function departments(Request $request): JsonResponse
    {
        $query = DB::table('tickets')
            ->join('departments', 'tickets.department_id', '=', 'departments.id')
            ->selectRaw("
                departments.id,
                departments.name,
                COUNT(*)                                                        AS total_tickets,
                COUNT(*) FILTER (WHERE tickets.status IN ('open','in_progress'))AS open_tickets,
                COUNT(*) FILTER (WHERE tickets.status = 'resolved')             AS resolved_tickets
            ")
            ->groupBy('departments.id', 'departments.name');

        if ($request->filled('campus_id')) {
            $query->where('tickets.campus_id', $request->campus_id);
        }

        return response()->json(['data' => $query->get()]);
    }

    // GET /api/v1/reports/export
    // Returns a downloadable CSV of all tickets
    public function export(): \Illuminate\Http\Response
    {
        $tickets = Ticket::with([
            'service', 'campus', 'department', 'raisedBy', 'assignedTo',
        ])->latest()->get();

        $csv = "Reference,Title,Status,Priority,Service,Campus,Department,Raised By,Assigned To,Created,Resolved\n";

        foreach ($tickets as $t) {
            $csv .= implode(',', [
                $t->reference,
                '"' . str_replace('"', '""', $t->title) . '"',
                $t->status,
                $t->priority,
                $t->service?->name,
                $t->campus?->name,
                $t->department?->name,
                $t->raisedBy?->full_name,
                $t->assignedTo?->full_name ?? 'Unassigned',
                $t->created_at->toDateTimeString(),
                $t->resolved_at?->toDateTimeString() ?? '',
            ]) . "\n";
        }

        return response($csv, 200, [
            'Content-Type'        => 'text/csv',
            'Content-Disposition' => 'attachment; filename="ksg-tickets-' . now()->format('Y-m-d') . '.csv"',
        ]);
    }
}