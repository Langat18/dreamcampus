<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookingResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'               => $this->id,
            'reference'        => $this->reference,
            'check_in'         => $this->check_in,
            'check_out'        => $this->check_out,
            'guest_count'      => $this->guest_count,
            'total_price'      => (float) $this->total_price,
            'status'           => $this->status,
            'special_requests' => $this->special_requests,
            'created_at'       => $this->created_at,
            'room'             => $this->whenLoaded('room', fn () => [
                'id'          => $this->room->id,
                'room_number' => $this->room->room_number,
                'class'       => $this->room->class,
                'hostel'      => $this->room->relationLoaded('hostel')
                    ? ['id' => $this->room->hostel->id, 'name' => $this->room->hostel->name]
                    : null,
            ]),
        ];
    }
}