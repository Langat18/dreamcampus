<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TicketResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'          => $this->id,
            'reference'   => $this->reference,
            'title'       => $this->title,
            'description' => $this->description,
            'status'      => $this->status,
            'priority'    => $this->priority,
            'created_at'  => $this->created_at,
            'updated_at'  => $this->updated_at,
            'resolved_at' => $this->resolved_at,
            'service'     => $this->whenLoaded('service', fn () => [
                'id'   => $this->service->id,
                'name' => $this->service->name,
            ]),
            'campus'      => $this->whenLoaded('campus', fn () => [
                'id'   => $this->campus->id,
                'name' => $this->campus->name,
            ]),
            'department'  => $this->whenLoaded('department', fn () => [
                'id'   => $this->department->id,
                'name' => $this->department->name,
            ]),
            'raised_by'   => $this->whenLoaded('raisedBy', fn () => [
                'id'        => $this->raisedBy->id,
                'full_name' => $this->raisedBy->full_name,
            ]),
            'assigned_to' => $this->whenLoaded('assignedTo', fn () => $this->assignedTo
                ? [
                    'id'         => $this->assignedTo->id,
                    'full_name'  => $this->assignedTo->full_name,
                    'first_name' => $this->assignedTo->first_name,
                  ]
                : null
            ),
            'comments'    => TicketCommentResource::collection(
                $this->whenLoaded('comments')
            ),
        ];
    }
}