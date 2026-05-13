<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password as PasswordRule;

class AdminController extends Controller
{
    public function listUsers(Request $request): JsonResponse
    {
        $authUser = $request->user();
        $query    = User::with('campus', 'department', 'section');

        if ($authUser->isCampusAdmin()) {
            $query->where('campus_id', $authUser->campus_id)
                  ->whereNotIn('role', ['super_admin', 'campus_admin']);
        }

        if ($request->filled('campus_id')) {
            $query->where('campus_id', $request->campus_id);
        }

        if ($request->filled('department_id')) {
            $query->where('department_id', $request->department_id);
        }

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        return response()->json([
            'data' => UserResource::collection($query->orderBy('first_name')->get()),
        ]);
    }

    public function createUser(Request $request): JsonResponse
    {
        $authUser = $request->user();

        $allowedRoles = match (true) {
            $authUser->isSuperAdmin()  => ['campus_admin', 'dept_head', 'staff'],
            $authUser->isCampusAdmin() => ['dept_head', 'staff'],
            default                    => [],
        };

        $data = $request->validate([
            'first_name'    => 'required|string|max:100',
            'last_name'     => 'required|string|max:100',
            'email'         => 'required|email|unique:users,email',
            'phone'         => 'nullable|string|max:20',
            'role'          => 'required|in:' . implode(',', $allowedRoles),
            'campus_id'     => 'required|exists:campuses,id',
            'department_id' => 'nullable|exists:departments,id',
            'section_id'    => 'nullable|exists:sections,id',
            'password'      => ['required', 'confirmed', PasswordRule::min(8)],
        ]);

        if ($authUser->isCampusAdmin() && $data['campus_id'] !== $authUser->campus_id) {
            return response()->json([
                'message' => 'You can only create users for your campus.',
            ], 403);
        }

        $user = User::create([
            ...$data,
            'password'  => Hash::make($data['password']),
            'is_active' => true,
        ]);

        $user->load('campus', 'department', 'section');

        return response()->json(['data' => new UserResource($user)], 201);
    }

    public function updateUser(Request $request, User $user): JsonResponse
    {
        $authUser = $request->user();

        if ($authUser->isCampusAdmin() && $user->campus_id !== $authUser->campus_id) {
            return response()->json(['message' => 'Access denied.'], 403);
        }

        $data = $request->validate([
            'first_name'    => 'sometimes|string|max:100',
            'last_name'     => 'sometimes|string|max:100',
            'phone'         => 'nullable|string|max:20',
            'department_id' => 'nullable|exists:departments,id',
            'section_id'    => 'nullable|exists:sections,id',
            'is_active'     => 'sometimes|boolean',
        ]);

        $user->update($data);
        $user->load('campus', 'department', 'section');

        return response()->json(['data' => new UserResource($user)]);
    }

    public function deactivateUser(Request $request, User $user): JsonResponse
    {
        $authUser = $request->user();

        if ($authUser->isCampusAdmin() && $user->campus_id !== $authUser->campus_id) {
            return response()->json(['message' => 'Access denied.'], 403);
        }

        if ($user->isSuperAdmin()) {
            return response()->json(['message' => 'Super admin cannot be deactivated.'], 403);
        }

        $user->update(['is_active' => false]);
        $user->tokens()->delete();

        return response()->json(['message' => 'User deactivated successfully.']);
    }

    public function resetUserPassword(Request $request, User $user): JsonResponse
    {
        $authUser = $request->user();

        if ($authUser->isCampusAdmin() && $user->campus_id !== $authUser->campus_id) {
            return response()->json(['message' => 'Access denied.'], 403);
        }

        $data = $request->validate([
            'password' => ['required', 'confirmed', PasswordRule::min(8)],
        ]);

        $user->update(['password' => Hash::make($data['password'])]);
        $user->tokens()->delete();

        return response()->json(['message' => 'Password reset successfully.']);
    }
}