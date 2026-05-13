<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class RoomResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'hostel_id'   => $this->hostel_id,
            'room_number' => $this->room_number,
            'class'       => $this->class,
            'status'      => $this->status,
            'capacity'    => $this->capacity,
            'price'       => (float) $this->price,
            'amenities'   => $this->amenities ?? [],
            'image'       => $this->image,
            'description' => $this->description,
            'hostel'      => $this->whenLoaded('hostel', fn () => [
                'id'   => $this->hostel->id,
                'name' => $this->hostel->name,
            ]),
        ];
    }
}