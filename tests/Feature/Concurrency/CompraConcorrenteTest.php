<?php

use App\Models\Numero;
use Tests\Support\Fabrica;
use Tests\Support\ParallelRunner;

const RODADAS_CONCORRENCIA = 20;

/*
| Dois processos reais compram o MESMO número da mesma rifa ao mesmo tempo,
| pela rota real (POST /buy-raffle-numbers). Correto: exatamente 1 sucesso e
| exatamente 1 linha vendida. Rodamos 20 rodadas; nenhuma pode violar.
| (A AEA-07 amplia os cenários: ordem inversa, 8 processos, números disjuntos.)
*/
it('permite exatamente uma compra do mesmo número com dois processos simultâneos', function () {
    $a = Fabrica::comprador(1);
    $b = Fabrica::comprador(2);

    $violacoes = [];

    foreach (range(1, RODADAS_CONCORRENCIA) as $rodada) {
        $rifa = Fabrica::rifa();

        $resultados = ParallelRunner::run([
            ['target' => 'http', 'args' => ['usuario_id' => $a->id, 'rifa_id' => $rifa->id, 'numeros' => [5]]],
            ['target' => 'http', 'args' => ['usuario_id' => $b->id, 'rifa_id' => $rifa->id, 'numeros' => [5]]],
        ]);

        $sucessos = count(array_filter($resultados, fn ($r) => $r['ok']));
        $vendidas = Numero::where('id_rifa', $rifa->id)->where('descricao', 5)->where('comprado', true)->count();
        $total = Numero::where('id_rifa', $rifa->id)->where('descricao', 5)->count();

        if ($sucessos !== 1 || $vendidas !== 1 || $total !== 1) {
            $violacoes[] = "rodada {$rodada}: {$sucessos} sucesso(s), {$vendidas} vendida(s), {$total} linha(s); ".json_encode($resultados);
        }
    }

    fwrite(STDERR, sprintf("\n[concorrencia] %d de %d rodadas violaram a unicidade\n", count($violacoes), RODADAS_CONCORRENCIA));

    expect($violacoes)->toBeEmpty();
})->group('concurrency');
