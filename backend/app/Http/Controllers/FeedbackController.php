<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Storage;

class FeedbackController extends Controller
{
    public function send(Request $request)
    {
        $data = $request->validate([
            'subject'  => ['required', 'string', 'max:150'],
            'category' => ['required', 'in:complaint,suggestion,compliment'],
            'message'  => ['required', 'string', 'max:3000'],
            'attachment' => ['nullable', 'file', 'max:5120', 'mimes:pdf,jpg,jpeg,png,docx'],
        ]);

        $attachment = null;
        if ($request->hasFile('attachment')) {
            $attachment = $request->file('attachment');
        }

        $recipient = config('mail.feedback_address', env('FEEDBACK_EMAIL', 'feedback@ksg.ac.ke'));

        Mail::send([], [], function ($mail) use ($data, $attachment, $recipient) {
            $mail->to($recipient)
                 ->subject('[Anonymous Feedback] ' . $data['subject'])
                 ->html(view('emails.feedback', $data)->render());

            if ($attachment) {
                $mail->attach(
                    $attachment->getRealPath(),
                    [
                        'as'   => $attachment->getClientOriginalName(),
                        'mime' => $attachment->getMimeType(),
                    ]
                );
            }
        });

        return response()->json(['message' => 'Feedback submitted successfully.']);
    }
}