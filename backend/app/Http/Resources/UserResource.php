<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'         => $this->id,
            'first_name' => $this->first_name,
            'last_name'  => $this->last_name,
            'full_name'  => $this->full_name,
            'email'      => $this->email,
            'role'       => $this->role,
            'is_active'  => $this->is_active,
            'phone'      => $this->phone,
            'campus'     => $this->whenLoaded('campus', fn () => [
                'id'    => $this->campus->id,
                'name'  => $this->campus->name,
                'is_hq' => $this->campus->is_hq,
            ]),
            'department' => $this->whenLoaded('department', fn () => [
                'id'   => $this->department->id,
                'name' => $this->department->name,
                'slug' => $this->department->slug,
            ]),
            'section'    => $this->whenLoaded('section', fn () => $this->section
                ? ['id' => $this->section->id, 'name' => $this->section->name]
                : null
            ),
        ];
    }
}