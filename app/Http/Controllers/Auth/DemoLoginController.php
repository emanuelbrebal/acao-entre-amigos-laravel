<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class DemoLoginController extends Controller
{
    /** Entra na conta demo do papel pedido. Só existe com APP_DEMO=true. */
    public function __invoke(Request $request, string $papel): RedirectResponse
    {
        abort_unless(config('demo.enabled'), 404);

        $user = User::where('email', config("demo.contas.{$papel}"))->where('role', $papel)->firstOrFail();

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route($user->isOrganizador() ? 'rifas.minhas' : 'rifas.index');
    }
}
