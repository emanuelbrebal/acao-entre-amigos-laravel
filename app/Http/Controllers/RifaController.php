<?php

namespace App\Http\Controllers;

use App\Actions\ComprarNumeros;
use App\Actions\CriarRifa;
use App\Exceptions\Compra\CompraException;
use App\Http\Requests\ComprarNumerosRequest;
use App\Http\Requests\CreateRaffleRequest;
use App\Models\Numero;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class RifaController extends Controller
{
    public function store(CreateRaffleRequest $request, CriarRifa $criarRifa)
    {
        $instituicao = Auth::guard('instituicao')->user();
        abort_unless($instituicao, 403);

        try {
            $validated = $request->validated();

            if ($request->hasFile('imagem') && $request->file('imagem')->isValid()) {

                $requestImage = $request->file('imagem');

                $extension = $requestImage->extension();

                $imageName = md5($requestImage->getClientOriginalName()).'-'.strtotime('now').'.'.$extension;

                $requestImage->move(public_path('img/raffles'), $imageName);

                $validated['imagem'] = $imageName;
            }

            $criarRifa->execute($instituicao->id, $validated);

            return redirect()->route('redirecionarHome')->with('success', 'Rifa criada com sucesso!');
        } catch (\Exception $e) {
            return redirect()->back()->with('error', 'Falha ao criar rifa.');
        }
    }

    public function receberCheckboxes(Request $request)
    {
        $selecionados = json_decode($request->input('selecionados'), true);

        return $selecionados;
    }

    public function buyRaffleNumbers(ComprarNumerosRequest $request, ComprarNumeros $comprarNumeros)
    {
        $comprador = Auth::guard('usuarios')->user();
        abort_unless($comprador, 403);

        try {
            $comprarNumeros->execute($comprador, (int) $request->validated('id_rifa'), $request->validated('numeros'));
        } catch (CompraException $e) {
            return redirect()->back()->withErrors(['compra' => $e->getMessage()]);
        }

        return redirect()->back()->with('success', 'Compra realizada com sucesso!');
    }

    public function boughtRaffleNumbers()
    {
        $usuarioLogado = Auth::guard('usuarios')->user()->id;

        $numerosComprados = Numero::where('comprador', $usuarioLogado)
            ->with('rifa')
            ->orderBy('descricao', 'asc')
            ->get()
            ->groupBy('id_rifa');

        $qtsComprei = [];
        $chancesVitoria = [];

        $rifasAtivadas = [];
        $rifasDesativadas = [];

        foreach ($numerosComprados as $idRifa => $numeros) {
            $rifa = $numeros->first()->rifa;
            $totalNumeros = $rifa->qtd_num;
            $qtdComprada = $numeros->count();
            $chance = $totalNumeros ? ($qtdComprada / $totalNumeros) * 100 : 0;
            $chancesVitoria[$idRifa] = round($chance, 2);
            $qtsComprei[$idRifa] = $qtdComprada;

            if ($rifa->ativado) {
                $rifasAtivadas[$idRifa] = $numeros;
            } else {
                $rifasDesativadas[$idRifa] = $numeros;
            }
        }

        return view('users.boughtRaffleNumbers', compact('rifasAtivadas', 'rifasDesativadas', 'chancesVitoria', 'qtsComprei'));
    }
}
