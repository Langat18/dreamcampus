<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PaymentConfirmation;
use App\Models\Tariff;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PaymentConfirmationController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $user  = $request->user();
        $query = PaymentConfirmation::with(['confirmedBy', 'campus', 'roomBlock.room'])
            ->orderByDesc('created_at');

        if (!in_array($user->role, ['super_admin', 'campus_admin'])) {
            $query->where('campus_id', $user->campus_id);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $query->where(function ($q) use ($request) {
                $q->where('participant_name', 'ilike', "%{$request->search}%")
                  ->orWhere('payment_reference', 'ilike', "%{$request->search}%")
                  ->orWhere('purpose', 'ilike', "%{$request->search}%");
            });
        }

        return response()->json($query->paginate(20));
    }

    public function store(Request $request): JsonResponse
    {
        $this->authorizeFinance($request);

        $data = $request->validate([
            'payment_reference' => 'required|string|unique:payment_confirmations,payment_reference',
            'participant_name'  => 'required|string|max:255',
            'purpose'           => 'required|string|max:255',
            'board_type'        => 'required|in:full_board,half_board,bed_and_breakfast',
            'room_class'        => 'required|in:standard,deluxe,executive',
            'campus_id'         => 'required|exists:campuses,id',
            'nights'            => 'required|integer|min:1',
            'amount_paid'       => 'required|integer|min:1',
        ]);

        $amountExpected = Tariff::calculate(
            $data['campus_id'],
            $data['room_class'],
            $data['board_type'],
            $data['nights']
        );

        if ($amountExpected === null) {
            return response()->json([
                'message' => 'No active tariff found for this campus, room class and board type combination. Please ask your administrator to set up tariffs first.',
            ], 422);
        }

        if ($data['amount_paid'] < $amountExpected) {
            return response()->json([
                'message'         => 'Amount paid is less than the expected amount. Full payment is required before a room can be assigned.',
                'amount_expected' => $amountExpected,
                'amount_paid'     => $data['amount_paid'],
                'shortfall'       => $amountExpected - $data['amount_paid'],
            ], 422);
        }

        $data['confirmed_by']    = $request->user()->id;
        $data['amount_expected'] = $amountExpected;

        $confirmation = PaymentConfirmation::create($data);
        $confirmation->load(['confirmedBy', 'campus']);

        return response()->json(['data' => $confirmation], 201);
    }

    public function show(Request $request, PaymentConfirmation $paymentConfirmation): JsonResponse
    {
        $this->authorizeCampusAccess($request, $paymentConfirmation);
        $paymentConfirmation->load(['confirmedBy', 'campus', 'roomBlock.room.hostel', 'roomBlock.blockedBy']);
        return response()->json(['data' => $paymentConfirmation]);
    }

    public function destroy(Request $request, PaymentConfirmation $paymentConfirmation): JsonResponse
    {
        $this->authorizeFinance($request);
        $this->authorizeCampusAccess($request, $paymentConfirmation);

        if ($paymentConfirmation->status !== 'pending_room') {
            return response()->json(['message' => 'Cannot delete a confirmation that already has a room assigned.'], 422);
        }

        $paymentConfirmation->delete();
        return response()->json(['message' => 'Payment confirmation deleted.']);
    }

    private function authorizeFinance(Request $request): void
    {
        $user = $request->user();
        $allowed = $user->department?->slug === 'finance'
            || in_array($user->role, ['super_admin', 'campus_admin']);
        abort_if(!$allowed, 403, 'Only Finance staff can manage payment confirmations.');
    }

    private function authorizeCampusAccess(Request $request, PaymentConfirmation $record): void
    {
        $user = $request->user();
        if (in_array($user->role, ['super_admin', 'campus_admin'])) return;
        abort_if($record->campus_id !== $user->campus_id, 403, 'Access denied.');
    }
}
