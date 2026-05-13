<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\FeedbackReceived;
use App\Models\Campus;
use App\Models\Feedback;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class FeedbackController extends Controller
{
    /**
     * Resolve the feedback recipient email.
     * If a campus is selected and has a feedback_email, use it.
     * Otherwise fall back to the global FEEDBACK_RECIPIENT_EMAIL from config.
     */
    private function resolveRecipient(?string $campusId): string
    {
        if ($campusId) {
            $campus = Campus::find($campusId);

            if ($campus && $campus->feedback_email) {
                return $campus->feedback_email;
            }
        }

        return config('mail.feedback_recipient');
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'category'  => 'required|string|max:100',
            'subject'   => 'required|string|min:3|max:255',
            'message'   => 'required|string|min:10',
            'campus_id' => 'nullable|exists:campuses,id',
            'rating'    => 'nullable|integer|min:1|max:5',
        ]);

        $feedback = Feedback::create($data);
        $feedback->load('campus');

        $recipient = $this->resolveRecipient($feedback->campus_id);

        Mail::to($recipient)->send(new FeedbackReceived($feedback));

        return response()->json([
            'data'    => ['reference' => $feedback->reference],
            'message' => 'Feedback submitted successfully.',
        ], 201);
    }
}