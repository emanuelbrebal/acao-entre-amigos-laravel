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
            'auth' => [
                'user' => $this->authUser(),
            ],
        ];
    }

    /**
     * Formato já no padrão da unificação de usuários (AEA-10): id, name, email, role.
     * Até lá, vem dos dois guards legados.
     *
     * @return array{id: int, name: string, email: string, role: string}|null
     */
    private function authUser(): ?array
    {
        if ($comprador = auth('usuarios')->user()) {
            return ['id' => $comprador->id, 'name' => $comprador->nome, 'email' => $comprador->email, 'role' => 'comprador'];
        }

        if ($organizador = auth('instituicao')->user()) {
            return ['id' => $organizador->id, 'name' => $organizador->nome, 'email' => $organizador->email, 'role' => 'organizador'];
        }

        return null;
    }
}
