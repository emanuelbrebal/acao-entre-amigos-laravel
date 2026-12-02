<?php

namespace App\Http\Controllers;

use App\Actions\ComprarNumeros;
use App\Exceptions\Compra\CompraException;
use App\Exceptions\Compra\NumeroIndisponivel;
use App\Http\Requests\ComprarRequest;
use App\Models\Rifa;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;

class CompraController extends Controller
{
    public function store(ComprarRequest $request, Rifa $rifa, ComprarNumeros $comprarNumeros): RedirectResponse|JsonResponse
    {
        try {
            $comprados = $comprarNumeros->execute($request->user(), $rifa->id, $request->validated('numeros'));
        } catch (CompraException $e) {
            $indisponiveis = $e instanceof NumeroIndisponivel ? $e->numeros : [];

            // Clientes JSON (API/testes) recebem 422; o front Inertia recebe redirect com erro + flash
            // e a grade é recarregada com o estado atual do servidor.
            if (! $request->header('X-Inertia') && $request->expectsJson()) {
                return response()->json([
                    'message' => $e->getMessage(),
                    'numeros_indisponiveis' => $indisponiveis,
                ], 422);
            }

            return redirect()->back()
                ->withErrors(['compra' => $e->getMessage()])
                ->with('numeros_indisponiveis', $indisponiveis);
        }

        return redirect()->back()->with('success', sprintf(
            '%d número(s) reservado(s) com sucesso (demonstração: nenhum pagamento é real).',
            $comprados->count(),
        ));
    }
}
