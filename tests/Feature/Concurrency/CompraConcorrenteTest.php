<?php

use App\Exceptions\Compra\NumeroIndisponivel;
use App\Models\Numero;
use Tests\Support\Fabrica;
use Tests\Support\ParallelRunner;

/*
| Critério de aceite central do projeto: compras simultâneas do mesmo número,
| com exatamente uma vencendo. Processos PHP reais contra o Postgres (sem
| transação envolvente: grupo `concurrency` usa DatabaseMigrations).
*/

function jobCompra(string $alvo, $comprador, $rifa, array $numeros): array
{
    return ['target' => $alvo, 'args' => ['usuario_id' => $comprador->id, 'rifa_id' => $rifa->id, 'numeros' => $numeros]];
}

function sucessos(array $resultados): int
{
    return count(array_filter($resultados, fn ($r) => $r['ok']));
}

function recusadasPorIndisponivel(array $resultados): int
{
    return count(array_filter($resultados, fn ($r) => ! $r['ok'] && $r['exception'] === NumeroIndisponivel::class));
}

// (a) 2 processos, mesmo número, 20 repetições para pegar flakiness.
it('(a) dois processos no mesmo número: um vence, o outro recebe NumeroIndisponivel', function (int $repeticao) {
    $a = Fabrica::comprador(1);
    $b = Fabrica::comprador(2);
    $rifa = Fabrica::rifa();

    $resultados = ParallelRunner::run([
        jobCompra('action', $a, $rifa, [5]),
        jobCompra('action', $b, $rifa, [5]),
    ]);

    $linhas = Numero::where('id_rifa', $rifa->id)->where('descricao', 5)->get();

    expect(sucessos($resultados))->toBe(1)
        ->and(recusadasPorIndisponivel($resultados))->toBe(1)
        ->and($linhas)->toHaveCount(1)
        ->and($linhas->first()->comprado)->toBeTrue()
        ->and([$a->id, $b->id])->toContain($linhas->first()->comprador_id);
})->with(range(1, 20))->group('concurrency');

// (b) conjuntos sobrepostos em ordem inversa: o lock em ordem ascendente evita deadlock.
it('(b) [1,2,3] contra [3,2,1]: sem deadlock, só um vence', function (int $repeticao) {
    $a = Fabrica::comprador(1);
    $b = Fabrica::comprador(2);
    $rifa = Fabrica::rifa();

    $resultados = ParallelRunner::run([
        jobCompra('action', $a, $rifa, [1, 2, 3]),
        jobCompra('action', $b, $rifa, [3, 2, 1]),
    ]);

    $deadlocks = array_filter($resultados, fn ($r) => str_contains(strtolower((string) $r['message']), 'deadlock'));
    $vendidos = Numero::where('id_rifa', $rifa->id)->where('comprado', true)->get();

    expect($deadlocks)->toBeEmpty()
        ->and(sucessos($resultados))->toBe(1)
        ->and(recusadasPorIndisponivel($resultados))->toBe(1)
        ->and($vendidos)->toHaveCount(3)
        ->and($vendidos->pluck('comprador_id')->unique())->toHaveCount(1);
})->with(range(1, 20))->group('concurrency');

// (c) 8 processos disputando o mesmo número.
it('(c) oito processos no mesmo número: exatamente um vence', function (int $repeticao) {
    $rifa = Fabrica::rifa();
    $jobs = array_map(fn (int $i) => jobCompra('action', Fabrica::comprador($i), $rifa, [5]), range(1, 8));

    $resultados = ParallelRunner::run($jobs, bootSeconds: 4.0);

    expect(sucessos($resultados))->toBe(1)
        ->and(recusadasPorIndisponivel($resultados))->toBe(7)
        ->and(Numero::where('id_rifa', $rifa->id)->where('descricao', 5)->where('comprado', true)->count())->toBe(1);
})->with(range(1, 5))->group('concurrency');

// (d) 8 processos em números disjuntos: todos vencem (o lock é por linha, não por rifa).
it('(d) oito processos em números disjuntos: todos vencem', function (int $repeticao) {
    $rifa = Fabrica::rifa();
    $jobs = array_map(fn (int $i) => jobCompra('action', Fabrica::comprador($i), $rifa, [$i * 10]), range(1, 8));

    $resultados = ParallelRunner::run($jobs, bootSeconds: 4.0);

    expect(sucessos($resultados))->toBe(8)
        ->and(Numero::where('id_rifa', $rifa->id)->where('comprado', true)->count())->toBe(8);
})->with(range(1, 5))->group('concurrency');

// (e) ponta a ponta pela rota real (middleware + request + controller + Action).
it('(e) dois processos pela rota HTTP: exatamente uma compra vence', function (int $repeticao) {
    $a = Fabrica::comprador(1);
    $b = Fabrica::comprador(2);
    $rifa = Fabrica::rifa();

    $resultados = ParallelRunner::run([
        jobCompra('http', $a, $rifa, [5]),
        jobCompra('http', $b, $rifa, [5]),
    ]);

    expect(sucessos($resultados))->toBe(1)
        ->and(Numero::where('id_rifa', $rifa->id)->where('descricao', 5)->where('comprado', true)->count())->toBe(1);
})->with(range(1, 10))->group('concurrency');
