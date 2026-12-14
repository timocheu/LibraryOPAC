<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreUserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $actor = $this->user();

        if (! $actor) {
            return false;
        }

        $role = (string) $this->input('role');

        if ($actor->role === 'admin') {
            return true;
        }

        if ($actor->role === 'librarian') {
            return in_array($role, ['student', 'teacher'], true);
        }

        return false;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $actor = $this->user();
        $allowedRoles = $actor?->role === 'admin'
            ? ['student', 'teacher', 'librarian', 'admin']
            : ['student', 'teacher'];

        return [
            'user_id' => ['required', 'string', 'max:255', Rule::unique('users', 'user_id')],
            'name' => ['required', 'string', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')],
            'role' => ['required', 'string', Rule::in($allowedRoles)],
        ];
    }
}
