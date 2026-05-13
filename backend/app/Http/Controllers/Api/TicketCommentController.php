<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\TicketCommentResource;
use App\Models\Ticket;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TicketCommentController extends Controller
{
    // POST /api/v1/tickets/{ticket}/comments
    public function store(Request $request, Ticket $ticket): JsonResponse
    {
        $data = $request->validate([
            'body' => 'required|string|min:1',
        ]);

        $comment = $ticket->comments()->create([
            'user_id' => $request->user()->id,
            'body'    => $data['body'],
        ]);

        $comment->load('user');

        return response()->json(['data' => new TicketCommentResource($comment)], 201);
    }
}