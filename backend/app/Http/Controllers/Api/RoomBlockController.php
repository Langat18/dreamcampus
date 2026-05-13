<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\RoomBlock;
use App\Models\Room;
use App\Models\PaymentConfirmation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RoomBlockController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();

        $query = RoomBlock::with([
                'room.hostel',
                'paymentConfirmation.campus',
                'blockedBy',
                'releasedBy',
            ])
            ->orderByDesc('created_at');

        if (!in_array($user->role, ['super_admin', 'campus_admin'])) {
            $query->whereHas('paymentConfirmation', function ($q) use ($user) {
                $q->where('campus_id', $user->campus_id);
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('campus_id')) {
            $query->whereHas('paymentConfirmation', function ($q) use ($request) {
                $q->where('campus_id', $request->campus_id);
            });
        }

        return response()->json($query->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $this->authorizeAdmissions($request);

        $data = $request->validate([
            'payment_confirmation_id' => 'required|exists:payment_confirmations,id',
            'room_id'                 => 'required|exists:rooms,id',
            'check_in'                => 'required|date|after_or_equal:today',
            'check_out'               => 'required|date|after:check_in',
        ]);

        $confirmation = PaymentConfirmation::findOrFail($data['payment_confirmation_id']);

        if ($confirmation->status !== 'pending_room') {
            return response()->json(['message' => 'This payment already has a room assigned.'], 422);
        }

        $room = Room::findOrFail($data['room_id']);

        if ($room->status !== 'available') {
            return response()->json(['message' => 'This room is not available.'], 422);
        }

        $overlap = RoomBlock::where('room_id', $data['room_id'])
            ->where('status', 'active')
            ->where('check_in', '<', $data['check_out'])
            ->where('check_out', '>', $data['check_in'])
            ->exists();

        if ($overlap) {
            return response()->json(['message' => 'Room has an overlapping active block for those dates.'], 422);
        }

        $block = DB::transaction(function () use ($data, $request) {
            return RoomBlock::create([
                ...$data,
                'blocked_by' => $request->user()->id,
            ]);
        });

        $block->load(['room.hostel', 'paymentConfirmation.campus', 'blockedBy']);

        return response()->json(['data' => $block], 201);
    }

    public function show(Request $request, RoomBlock $roomBlock): JsonResponse
    {
        $this->authorizeCampusAccess($request, $roomBlock);

        $roomBlock->load(['room.hostel', 'paymentConfirmation.campus', 'blockedBy', 'releasedBy']);

        return response()->json(['data' => $roomBlock]);
    }

    public function checkIn(Request $request, RoomBlock $roomBlock): JsonResponse
    {
        $this->authorizeAdmissions($request);
        $this->authorizeCampusAccess($request, $roomBlock);

        if ($roomBlock->status !== 'active') {
            return response()->json(['message' => 'Only active blocks can be checked in.'], 422);
        }

        $roomBlock->update(['status' => 'checked_in']);

        return response()->json(['data' => $roomBlock->fresh(['room', 'paymentConfirmation'])]);
    }

    public function release(Request $request, RoomBlock $roomBlock): JsonResponse
    {
        $this->authorizeAdmissions($request);
        $this->authorizeCampusAccess($request, $roomBlock);

        $data = $request->validate([
            'release_reason' => 'required|string|min:5',
        ]);

        if ($roomBlock->status === 'released') {
            return response()->json(['message' => 'Room is already released.'], 422);
        }

        $roomBlock->update([
            'status'         => 'released',
            'released_by'    => $request->user()->id,
            'release_reason' => $data['release_reason'],
            'released_at'    => now(),
        ]);

        return response()->json(['data' => $roomBlock->fresh(['room', 'paymentConfirmation', 'releasedBy'])]);
    }

    private function authorizeAdmissions(Request $request): void
    {
        $user = $request->user();
        $isAdmissions = $user->section?->name === 'Admissions' ||
                        $user->department?->slug === 'training' ||
                        in_array($user->role, ['super_admin', 'campus_admin']);

        abort_if(!$isAdmissions, 403, 'Only Admissions staff can manage room blocks.');
    }

    private function authorizeCampusAccess(Request $request, RoomBlock $block): void
    {
        $user = $request->user();
        if (in_array($user->role, ['super_admin', 'campus_admin'])) return;
        abort_if(
            $block->paymentConfirmation->campus_id !== $user->campus_id,
            403,
            'Access denied.'
        );
    }
}