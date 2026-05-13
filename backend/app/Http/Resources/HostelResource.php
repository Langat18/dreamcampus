<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HostelResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'name'        => $this->name,
            'location'    => $this->location,
            'description' => $this->description,
            'image'       => $this->image,
            'campus'      => $this->whenLoaded('campus', fn () => [
                'id'   => $this->campus->id,
                'name' => $this->campus->name,
            ]),
            'rooms'       => RoomResource::collection($this->whenLoaded('rooms')),
        ];
    }
}