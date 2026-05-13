<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Tariff;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TariffController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Tariff::with('campus')->orderBy('campus_id')->orderBy('room_class');

        if ($request->filled('campus_id')) {
            $query->where('campus_id', $request->campus_id);
        }

        if (!in_array($request->user()->role, ['super_admin', 'campus_admin'])) {
            $query->where('campus_id', $request->user()->campus_id);
        }

        return response()->json(['data' => $query->get()]);
    }

    public function calculate(Request $request): JsonResponse
    {
        $data = $request->validate([
            'campus_id'  => 'required|exists:campuses,id',
            'room_class' => 'required|in:standard,deluxe,executive',
            'board_type' => 'required|in:full_board,half_board,bed_and_breakfast',
            'nights'     => 'required|integer|min:1',
        ]);

        $amount = Tariff::calculate(
            $data['campus_id'],
            $data['room_class'],
            $data['board_type'],
            $data['nights']
        );

        if ($amount === null) {
            return response()->json([
                'message' => 'No active tariff found for this combination.',
                'data'    => null,
            ], 404);
        }

        return response()->json([
            'data' => [
                'rate_per_night'  => Tariff::getRate($data['campus_id'], $data['room_class'], $data['board_type']),
                'nights'          => $data['nights'],
                'amount_expected' => $amount,
            ],
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $this->authorizeAdmin($request);

        $data = $request->validate([
            'campus_id'      => 'required|exists:campuses,id',
            'room_class'     => 'required|in:standard,deluxe,executive',
            'board_type'     => 'required|in:full_board,half_board,bed_and_breakfast',
            'rate_per_night' => 'required|integer|min:1',
        ]);

        $tariff = Tariff::updateOrCreate(
            ['campus_id' => $data['campus_id'], 'room_class' => $data['room_class'], 'board_type' => $data['board_type']],
            ['rate_per_night' => $data['rate_per_night'], 'is_active' => true]
        );

        return response()->json(['data' => $tariff->load('campus')], 201);
    }

    public function update(Request $request, Tariff $tariff): JsonResponse
    {
        $this->authorizeAdmin($request);

        $data = $request->validate([
            'rate_per_night' => 'sometimes|integer|min:1',
            'is_active'      => 'sometimes|boolean',
        ]);

        $tariff->update($data);

        return response()->json(['data' => $tariff->fresh('campus')]);
    }

    public function destroy(Request $request, Tariff $tariff): JsonResponse
    {
        $this->authorizeAdmin($request);
        $tariff->delete();
        return response()->json(['message' => 'Tariff deleted.']);
    }

    private function authorizeAdmin(Request $request): void
    {
        abort_if(
            !in_array($request->user()->role, ['super_admin', 'campus_admin']),
            403,
            'Only campus administrators can manage tariffs.'
        );
    }
}