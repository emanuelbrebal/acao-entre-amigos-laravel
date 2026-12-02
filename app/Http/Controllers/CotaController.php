<?php

namespace App\Http\Controllers;

use App\Models\Numero;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CotaController extends Controller
{
    public function index(Request $request): Response
    {
        abort_unless($request->user()->isComprador(), 403);

        $grupos = Numero::query()
            ->where('comprador_id', $request->user()->id)
            ->where('comprado', true)
            ->with('rifa:id,titulo_rifa,qtd_num,ativado,data_sorteio,preco_numeros')
            ->orderBy('id_rifa')
            ->orderBy('descricao')
            ->get()
            ->groupBy('id_rifa')
            ->map(function ($numeros) {
                $rifa = $numeros->first()->rifa;

                return [
                    'rifa_id' => $rifa->id,
                    'titulo' => $rifa->titulo_rifa,
                    'ativa' => $rifa->ativado,
                    'data_sorteio' => $rifa->data_sorteio?->toDateString(),
                    'total' => $rifa->qtd_num,
                    'numeros' => $numeros->pluck('descricao')->map(fn ($d) => (int) $d)->values()->all(),
                    // chance = comprados / total (mesma conta do legado)
                    'chance' => round($numeros->count() / max($rifa->qtd_num, 1) * 100, 2),
                ];
            })
            ->values();

        return Inertia::render('cotas/index', [
            'ativas' => $grupos->where('ativa', true)->values(),
            'encerradas' => $grupos->where('ativa', false)->values(),
        ]);
    }
}
