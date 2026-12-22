<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Props compartilhadas com todas as páginas.
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'demo' => (bool) config('demo.enabled'),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'numeros_indisponiveis' => fn () => $request->session()->get('numeros_indisponiveis', []),
            ],
            'auth' => [
                'user' => $this->authUser($request),
            ],
        ];
    }

    /** @return array{id: int, name: string, email: string, role: string}|null */
    private function authUser(Request $request): ?array
    {
        $user = $request->user();

        return $user ? [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role,
        ] : null;
    }
}
