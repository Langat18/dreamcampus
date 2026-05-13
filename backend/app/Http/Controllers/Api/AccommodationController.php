<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\BookingResource;
use App\Http\Resources\HostelResource;
use App\Http\Resources\RoomResource;
use App\Models\Booking;
use App\Models\Hostel;
use App\Models\Room;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AccommodationController extends Controller
{
    // GET /api/v1/accommodations/hostels
    public function hostels(): JsonResponse
    {
        $hostels = Hostel::with(['rooms', 'campus'])->get();

        return response()->json(['data' => HostelResource::collection($hostels)]);
    }

    // GET /api/v1/accommodations/hostels/{hostel}
    public function hostel(Hostel $hostel): JsonResponse
    {
        $hostel->load(['rooms', 'campus']);

        return response()->json(['data' => new HostelResource($hostel)]);
    }

    // GET /api/v1/accommodations/hostels/{hostel}/rooms
    public function rooms(Request $request, Hostel $hostel): JsonResponse
    {
        $query = $hostel->rooms();

        if ($request->filled('class') && $request->class !== 'all') {
            $query->where('class', $request->class);
        }

        if ($request->filled('status') && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        return response()->json(['data' => RoomResource::collection($query->get())]);
    }

    // GET /api/v1/accommodations/hostels/{hostel}/rooms/{room}
    public function room(Hostel $hostel, Room $room): JsonResponse
    {
        abort_if($room->hostel_id !== $hostel->id, 404, 'Room not found in this hostel.');

        $room->load('hostel');

        return response()->json(['data' => new RoomResource($room)]);
    }

    // POST /api/v1/accommodations/rooms/{room}/check-availability
    public function checkAvailability(Request $request, Room $room): JsonResponse
    {
        $data = $request->validate([
            'check_in'  => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
        ]);

        $conflict = Booking::where('room_id', $room->id)
            ->whereNotIn('status', ['cancelled', 'checked_out'])
            ->where('check_in', '<', $data['check_out'])
            ->where('check_out', '>', $data['check_in'])
            ->exists();

        return response()->json(['data' => ['available' => ! $conflict]]);
    }

    // POST /api/v1/accommodations/bookings
    public function createBooking(Request $request): JsonResponse
    {
        $data = $request->validate([
            'room_id'          => 'required|exists:rooms,id',
            'check_in'         => 'required|date|after_or_equal:today',
            'check_out'        => 'required|date|after:check_in',
            'guest_count'      => 'required|integer|min:1',
            'total_price'      => 'required|numeric|min:0',
            'special_requests' => 'nullable|string',
        ]);

        $room = Room::findOrFail($data['room_id']);

        abort_if($data['guest_count'] > $room->capacity, 422, 'Exceeds room capacity.');

        $conflict = Booking::where('room_id', $room->id)
            ->whereNotIn('status', ['cancelled', 'checked_out'])
            ->where('check_in', '<', $data['check_out'])
            ->where('check_out', '>', $data['check_in'])
            ->exists();

        abort_if($conflict, 422, 'Room is not available for the selected dates.');

        $booking = Booking::create([
            ...$data,
            'user_id' => $request->user()->id,
            'status'  => 'pending',
        ]);

        $room->update(['status' => 'booked']);
        $booking->load(['room.hostel']);

        return response()->json(['data' => new BookingResource($booking)], 201);
    }

    // GET /api/v1/accommodations/bookings/guest
    public function guestBookings(Request $request): JsonResponse
    {
        $bookings = Booking::with(['room.hostel'])
            ->where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return response()->json(['data' => BookingResource::collection($bookings)]);
    }

    // GET /api/v1/accommodations/bookings/{booking}
    public function booking(Request $request, Booking $booking): JsonResponse
    {
        abort_if(
            $request->user()->role === 'guest' && $booking->user_id !== $request->user()->id,
            403,
            'Access denied.'
        );

        $booking->load(['room.hostel']);

        return response()->json(['data' => new BookingResource($booking)]);
    }

    // DELETE /api/v1/accommodations/bookings/{booking}
    public function cancelBooking(Request $request, Booking $booking): JsonResponse
    {
        abort_if($booking->user_id !== $request->user()->id, 403, 'Access denied.');
        abort_if(
            ! in_array($booking->status, ['pending', 'confirmed']),
            422,
            'Only pending or confirmed bookings can be cancelled.'
        );

        $booking->update(['status' => 'cancelled']);
        $booking->room->update(['status' => 'available']);

        return response()->json(['data' => new BookingResource($booking)]);
    }
}