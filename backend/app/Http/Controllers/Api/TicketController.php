<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\TicketResource;
use App\Models\Service;
use App\Models\Ticket;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    // GET /api/v1/tickets
    // - Guests see only their own tickets
    // - Staff see only their department's tickets
    // - Management and admin see all tickets
    public function index(Request $request): JsonResponse
    {
        $user  = $request->user();
        $query = Ticket::with([
            'service', 'campus', 'department', 'raisedBy', 'assignedTo',
        ]);

        match ($user->role) {
            'guest' => $query->where('raised_by', $user->id),
            'staff' => $query->where('department_id', $user->department_id),
            default => null,   // management and admin see everything
        };

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        return response()->json([
            'data' => TicketResource::collection($query->latest()->get()),
        ]);
    }

    // GET /api/v1/tickets/{ticket}
    public function show(Ticket $ticket): JsonResponse
    {
        $ticket->load([
            'service', 'campus', 'department',
            'raisedBy', 'assignedTo', 'comments.user',
        ]);

        return response()->json(['data' => new TicketResource($ticket)]);
    }

    // GET /api/v1/tickets/track/{reference}
    // No auth required — guests track by reference code
    public function track(string $reference): JsonResponse
    {
        $ticket = Ticket::with(['service', 'campus', 'department', 'comments.user'])
            ->where('reference', $reference)
            ->firstOrFail();

        return response()->json(['data' => new TicketResource($ticket)]);
    }

    // POST /api/v1/tickets
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'title'       => 'required|string|min:5|max:255',
            'description' => 'required|string|min:20',
            'service_id'  => 'required|exists:services,id',
            'campus_id'   => 'required|exists:campuses,id',
            'priority'    => 'sometimes|in:low,normal,high,urgent',
        ]);

        // Department is resolved automatically from the service
        $service = Service::findOrFail($data['service_id']);

        $ticket = Ticket::create([
            ...$data,
            'department_id' => $service->department_id,
            'raised_by'     => $request->user()->id,
            'priority'      => $data['priority'] ?? 'normal',
        ]);

        $ticket->load(['service', 'campus', 'department', 'raisedBy']);

        return response()->json(['data' => new TicketResource($ticket)], 201);
    }

    // PATCH /api/v1/tickets/{ticket}/status
    public function updateStatus(Request $request, Ticket $ticket): JsonResponse
    {
        $data = $request->validate([
            'status' => 'required|in:open,in_progress,resolved,closed',
        ]);

        $ticket->update($data);
        $ticket->load(['service', 'campus', 'department', 'raisedBy', 'assignedTo']);

        return response()->json(['data' => new TicketResource($ticket)]);
    }

    // PATCH /api/v1/tickets/{ticket}/assign
    public function assign(Request $request, Ticket $ticket): JsonResponse
    {
        $data = $request->validate([
            'assigned_to' => 'required|exists:users,id',
        ]);

        $ticket->update($data);
        $ticket->load(['service', 'campus', 'department', 'raisedBy', 'assignedTo']);

        return response()->json(['data' => new TicketResource($ticket)]);
    }
}