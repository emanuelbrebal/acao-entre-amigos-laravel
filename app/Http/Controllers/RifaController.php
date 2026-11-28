<?php

namespace App\Http\Controllers;

use App\Actions\ComprarNumeros;
use App\Actions\CriarRifa;
use App\Exceptions\Compra\CompraException;
use App\Http\Requests\ComprarNumerosRequest;
use App\Http\Requests\CreateRaffleRequest;
use App\Models\Rifa;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Gate;

class RifaController extends Controller
{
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
