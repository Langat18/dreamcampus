<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TicketCommentResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'         => $this->id,
            'body'       => $this->body,
            'created_at' => $this->created_at,
            'user'       => $this->whenLoaded('user', fn () => [
                'id'        => $this->user->id,
                'full_name' => $this->user->full_name,
            ]),
        ];
    }
}