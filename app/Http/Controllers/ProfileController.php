<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ProfileController extends Controller
{
    /** Atualiza SEMPRE o usuário autenticado; qualquer `id` no corpo é ignorado. */
    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();

        $dados = $request->validate([
            'name' => ['required', 'string', 'min:3', 'max:255'],
            'email' => ['required', 'string', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
        ]);

        $user->update($dados);

        return back()->with('success', 'Perfil atualizado.');
    }
}
