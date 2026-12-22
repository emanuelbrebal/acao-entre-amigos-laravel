<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class ProfileController extends Controller
{
    /** Atualiza SEMPRE o usuário autenticado; qualquer `id` no corpo é ignorado. */
    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (config('demo.enabled') && in_array($user->email, config('demo.protegidas'), true)) {
            throw ValidationException::withMessages([
                'email' => 'A conta de demonstração não permite trocar nome nem e-mail.',
            ]);
        }

        $dados = $request->validate([
            'name' => ['required', 'string', 'min:3', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
        ]);

        $user->update($dados);

        return back()->with('success', 'Perfil atualizado.');
    }
}
