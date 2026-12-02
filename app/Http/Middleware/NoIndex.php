<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Só a landing (`/`) deve ser indexada; todas as outras rotas respondem noindex.
 */
class NoIndex
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        if (! $request->is('/')) {
            $response->headers->set('X-Robots-Tag', 'noindex');
        }

        return $response;
    }
}
