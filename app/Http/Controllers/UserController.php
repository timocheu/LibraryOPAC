<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreUserRequest;
use App\Http\Requests\UpdateUserRequest;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Display a listing of members.
     */
    public function index(Request $request): Response
    {
        $filters = [
            'search' => trim($request->string('search')->toString()),
        ];

        $users = User::query()
            ->when($filters['search'] !== '', function (Builder $query) use ($filters): void {
                $search = '%'.$filters['search'].'%';

                $query->where(function (Builder $query) use ($search, $filters): void {
                    $query->where('name', 'like', $search)
                        ->orWhere('email', 'like', $search)
                        ->orWhere('user_id', 'like', $search)
                        ->orWhere('role', 'like', $search)
                        ->orWhere('status', 'like', $search);

                    if (ctype_digit($filters['search'])) {
                        $query->orWhere('id', (int) $filters['search']);
                    }
                });
            })
            ->latest('id')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (User $user): array => [
                'id' => $user->id,
                'user_id' => $user->user_id,
                'name' => $user->name,
                'email' => $user->email,
                'email_verified_at' => $user->email_verified_at?->toDateString(),
                'role' => $user->role,
                'status' => $user->status,
            ]);

        return Inertia::render('users/index', [
            'users' => $users,
            'filters' => $filters,
            'canManageRoles' => $request->user()?->role === 'admin'
                ? ['student', 'teacher', 'librarian', 'admin']
                : ['student', 'teacher'],
        ]);
    }

    /**
     * Store a newly registered member.
     */
    public function store(StoreUserRequest $request): RedirectResponse
    {
        User::create([
            ...$request->validated(),
            'password' => '123',
            'status' => 'active',
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __('Member registered.'),
        ]);

        return to_route('users.index');
    }

    /**
     * Display the member and borrowing history.
     */
    public function show(User $user): Response
    {
        return Inertia::render('users/show', [
            'member' => [
                'id' => $user->id,
                'user_id' => $user->user_id,
                'name' => $user->name,
                'email' => $user->email,
                'email_verified_at' => $user->email_verified_at?->toDateString(),
                'role' => $user->role,
                'status' => $user->status,
            ],
            'borrowingHistory' => [],
        ]);
    }

    /**
     * Update the specified member.
     */
    public function update(UpdateUserRequest $request, User $user): RedirectResponse
    {
        $user->update($request->validated());

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => __('Member updated.'),
        ]);

        return back();
    }

    /**
     * Toggle the member status.
     */
    public function toggleStatus(User $user): RedirectResponse
    {
        $user->update([
            'status' => $user->status === 'active' ? 'inactive' : 'active',
        ]);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => $user->status === 'active'
                ? __('Member reactivated.')
                : __('Member deactivated.'),
        ]);

        return back();
    }
}
