<?php

namespace App\Http\Controllers;

use App\Actions\ComprarNumeros;
use App\Actions\CriarRifa;
use App\Http\Requests\CriarRifaRequest;
use App\Models\Rifa;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class RifaController extends Controller
{
    public const POR_PAGINA = 12;

    public function index(): Response
    {
        $rifas = Rifa::query()
            ->where('ativado', true)
            ->withCount(['numeros as livres' => fn ($q) => $q->where('comprado', false)])
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->paginate(self::POR_PAGINA)
            ->through(fn (Rifa $rifa) => [
                'id' => $rifa->id,
                'titulo' => $rifa->titulo_rifa,
                'preco' => (float) $rifa->preco_numeros,
                'data_sorteio' => $rifa->data_sorteio?->toDateString(),
                'imagem' => $rifa->imagemUrl(),
                'total' => $rifa->qtd_num,
                'livres' => $rifa->livres,
            ]);

        return Inertia::render('rifas/index', ['rifas' => $rifas]);
    }

    public function show(Request $request, Rifa $rifa): Response
    {
        $user = $request->user();
        $dono = $user && $rifa->organizador_id === $user->id;

        // Rifa inativa só é visível para o próprio organizador.
        abort_unless($rifa->ativado || $dono, 404);

        // Uma única consulta; `comprador_id` não sai do servidor, só o status relativo ao usuário.
        $numeros = $rifa->numeros()
            ->orderBy('descricao')
            ->get(['descricao', 'comprado', 'comprador_id'])
            ->map(fn ($n) => [
                'numero' => (int) $n->descricao,
                'status' => ! $n->comprado ? 'livre' : ($user && $n->comprador_id === $user->id ? 'meu' : 'vendido'),
            ]);

        return Inertia::render('rifas/show', [
            'rifa' => [
                'id' => $rifa->id,
                'titulo' => $rifa->titulo_rifa,
                'premiacao' => $rifa->premiacao,
                'preco' => (float) $rifa->preco_numeros,
                'data_sorteio' => $rifa->data_sorteio?->toDateString(),
                'hora_sorteio' => $rifa->hora_sorteio ? substr($rifa->hora_sorteio, 0, 5) : null,
                'imagem' => $rifa->imagemUrl(),
                'total' => $rifa->qtd_num,
                'ativado' => $rifa->ativado,
                // Só o nome: nenhum dado de contato do organizador.
                'organizador' => $rifa->organizador->name,
            ],
            'numeros' => $numeros,
            'limite' => ComprarNumeros::MAX_NUMEROS_POR_COMPRA,
            'pode_comprar' => (bool) $user?->isComprador(),
        ]);
    }

    public function create(): Response
    {
        Gate::authorize('create', Rifa::class);

        return Inertia::render('rifas/create', ['max_numeros' => 1000]);
    }

    public function store(CriarRifaRequest $request, CriarRifa $criarRifa): RedirectResponse
    {
        $dados = $request->validated();

        // Nome gerado pelo Laravel (hash), no disk `public` (requer `php artisan storage:link`).
        $dados['imagem'] = $request->file('imagem')?->store('rifas', 'public');

        $criarRifa->execute($request->user()->id, $dados);

        return redirect()->route('rifas.minhas')->with('success', 'Rifa criada com sucesso!');
    }

    public function minhas(Request $request): Response
    {
        Gate::authorize('create', Rifa::class); // só organizador

        $rifas = Rifa::query()
            ->where('organizador_id', $request->user()->id)
            ->withCount(['numeros as vendidos' => fn ($q) => $q->where('comprado', true)])
            ->orderByDesc('id')
            ->get()
            ->map(fn (Rifa $rifa) => [
                'id' => $rifa->id,
                'titulo' => $rifa->titulo_rifa,
                'ativa' => $rifa->ativado,
                'preco' => (float) $rifa->preco_numeros,
                'total' => $rifa->qtd_num,
                'vendidos' => $rifa->vendidos,
                // Arrecadado fictício: vendidos x preço, só das rifas deste organizador.
                'arrecadado' => round($rifa->vendidos * (float) $rifa->preco_numeros, 2),
            ]);

        return Inertia::render('rifas/minhas', [
            'rifas' => $rifas,
            'total_arrecadado' => round($rifas->sum('arrecadado'), 2),
        ]);
    }

    public function ativar(Rifa $rifa): RedirectResponse
    {
        Gate::authorize('ativar', $rifa);

        $rifa->forceFill(['ativado' => true])->save();

        return back()->with('success', 'Rifa ativada.');
    }

    public function desativar(Rifa $rifa): RedirectResponse
    {
        Gate::authorize('desativar', $rifa);

        $rifa->forceFill(['ativado' => false])->save();

        return back()->with('success', 'Rifa desativada.');
    }
}
