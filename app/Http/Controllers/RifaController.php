<?php

namespace App\Http\Controllers;

use App\Actions\ComprarNumeros;
use App\Actions\CriarRifa;
use App\Exceptions\Compra\CompraException;
use App\Http\Requests\ComprarNumerosRequest;
use App\Http\Requests\CreateRaffleRequest;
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
                'imagem' => $rifa->imagem ? "/img/raffles/{$rifa->imagem}" : null,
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
                'imagem' => $rifa->imagem ? "/img/raffles/{$rifa->imagem}" : null,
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

    public function store(CreateRaffleRequest $request, CriarRifa $criarRifa): RedirectResponse
    {
        try {
            $validated = $request->validated();

            if ($request->hasFile('imagem') && $request->file('imagem')->isValid()) {
                $requestImage = $request->file('imagem');
                $imageName = md5($requestImage->getClientOriginalName()).'-'.strtotime('now').'.'.$requestImage->extension();
                $requestImage->move(public_path('img/raffles'), $imageName);
                $validated['imagem'] = $imageName;
            }

            $criarRifa->execute($request->user()->id, $validated);

            return redirect()->route('rifas.index')->with('success', 'Rifa criada com sucesso!');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Falha ao criar rifa.');
        }
    }

    public function buyRaffleNumbers(ComprarNumerosRequest $request, ComprarNumeros $comprarNumeros): RedirectResponse
    {
        try {
            $comprarNumeros->execute($request->user(), (int) $request->validated('id_rifa'), $request->validated('numeros'));
        } catch (CompraException $e) {
            return redirect()->back()->withErrors(['compra' => $e->getMessage()]);
        }

        return redirect()->back()->with('success', 'Compra realizada com sucesso!');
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
