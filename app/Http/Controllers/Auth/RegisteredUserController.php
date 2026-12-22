<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(Request $request): Response
    {
        $papel = $request->query('papel');

        return Inertia::render('auth/register', [
            'papel' => in_array($papel, [User::ROLE_ORGANIZADOR, User::ROLE_COMPRADOR], true) ? $papel : null,
        ]);
    }

    public function store(RegisterRequest $request): RedirectResponse
    {
        if (config('demo.enabled')) {
            throw ValidationException::withMessages([
                'email' => 'Na demonstração o cadastro fica desligado. Use os botões da página inicial para entrar.',
            ]);
        }

        $dados = $request->validated();

        $user = new User(['name' => $dados['name'], 'email' => $dados['email'], 'password' => $dados['password']]);
        $user->role = $dados['role']; // papel definido explicitamente (fora do fillable)
        $user->save();

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('rifas.index');
    }
}
