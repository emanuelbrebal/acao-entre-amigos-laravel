<?php

use App\Models\Instituicao;
use App\Models\Numero;
use App\Models\Rifa;
use App\Models\Usuarios;
use Tests\Support\ParallelRunner;

function criarCompradorConcorrente(int $n): Usuarios
{
    return Usuarios::create([
        'nome' => "Comprador {$n}",
        'cpf' => str_pad((string) $n, 11, '0', STR_PAD_LEFT),
        'email' => "comprador{$n}@teste.dev",
        'password' => bcrypt("senha{$n}"),
        'celular' => '82999999999',
        'endereco' => "Rua {$n}",
    ]);
}

function criarRifaConcorrente(): Rifa
{
    $instituicao = Instituicao::firstOrCreate(['cnpj' => '12345678000199'], [
        'nome' => 'Instituição Teste',
        'email' => 'inst@teste.dev',
        'celular' => '82999999999',
        'endereco' => 'Rua da Instituição',
        'password' => bcrypt('x'),
    ]);

    return Rifa::create([
        'titulo_rifa' => 'Rifa concorrente',
        'preco_numeros' => '10',
        'premiacao' => 'Prêmio',
        'data_sorteio' => now()->addMonth()->toDateString(),
        'qtd_num' => 100,
        'id_instituicao' => $instituicao->id,
    ]);
}

const RODADAS_CONCORRENCIA = 20;

/*
| Reproduz a venda duplicada: dois processos reais compram o MESMO número da
| mesma rifa ao mesmo tempo. O comportamento correto é exatamente 1 sucesso e
| exatamente 1 linha em `numero`.
|
| O código atual (RifaController::buyRaffleNumbers) cria Numero em loop, sem
| transação, lock nem unique, então a corrida acontece. Rodamos 20 rodadas e
| exigimos que NENHUMA duplique; basta uma rodada duplicada para o teste falhar.
| Marcado ->fails() até a AEA-07 (CI verde enquanto o bug existe).
*/
it('permite exatamente uma compra do mesmo número com dois processos simultâneos', function () {
    $a = criarCompradorConcorrente(1);
    $b = criarCompradorConcorrente(2);

    $duplicadas = [];

    foreach (range(1, RODADAS_CONCORRENCIA) as $rodada) {
        $rifa = criarRifaConcorrente();

        $resultados = ParallelRunner::run([
            ['target' => 'controller', 'args' => ['usuario_id' => $a->id, 'rifa_id' => $rifa->id, 'numeros' => [5]]],
            ['target' => 'controller', 'args' => ['usuario_id' => $b->id, 'rifa_id' => $rifa->id, 'numeros' => [5]]],
        ]);

        $sucessos = count(array_filter($resultados, fn ($r) => $r['ok']));
        $linhas = Numero::where('id_rifa', $rifa->id)->where('descricao', 5)->count();

        if ($sucessos !== 1 || $linhas !== 1) {
            $duplicadas[] = "rodada {$rodada}: {$sucessos} sucesso(s), {$linhas} linha(s)";
        }
    }

    fwrite(STDERR, sprintf("\n[concorrencia] %d de %d rodadas violaram a unicidade\n", count($duplicadas), RODADAS_CONCORRENCIA));

    expect($duplicadas)->toBeEmpty();
})->fails()->group('concurrency');
