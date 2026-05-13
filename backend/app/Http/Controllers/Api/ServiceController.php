<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;

class ServiceController extends Controller
{
    // GET /api/v1/services
    public function index(): JsonResponse
    {
        $services = Service::with('department')->get();

        return response()->json([
            'data' => $services->map(fn ($s) => [
                'id'         => $s->id,
                'name'       => $s->name,
                'tag'        => $s->tag,
                'dept_slug'  => $s->department->slug,
                'department' => [
                    'id'   => $s->department->id,
                    'name' => $s->department->name,
                ],
            ]),
        ]);
    }

    // GET /api/v1/services/{service}
    public function show(Service $service): JsonResponse
    {
        $service->load('department');

        return response()->json([
            'data' => [
                'id'         => $service->id,
                'name'       => $service->name,
                'tag'        => $service->tag,
                'dept_slug'  => $service->department->slug,
                'department' => [
                    'id'   => $service->department->id,
                    'name' => $service->department->name,
                ],
            ],
        ]);
    }
}