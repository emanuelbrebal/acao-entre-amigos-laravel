<?php

use App\Actions\ComprarNumeros;
use App\Exceptions\Compra\NumeroIndisponivel;
use App\Exceptions\Compra\NumeroInexistente;
use App\Exceptions\Compra\RifaIndisponivel;
use App\Exceptions\Compra\SelecaoInvalida;
use App\Models\Numero;
use Illuminate\Support\Facades\DB;
use Tests\Support\Fabrica;

function comprar($comprador, $rifa, array $numeros)
{
    return app(ComprarNumeros::class)->execute($comprador, $rifa->id, $numeros);
}

it('grava os números e o comprador numa compra simples', function () {
    $rifa = Fabrica::rifa();
    $ana = Fabrica::comprador(1);

    $comprados = comprar($ana, $rifa, [7, 3, 5]);

    expect($comprados->pluck('descricao')->map(fn ($d) => (int) $d)->all())->toBe([3, 5, 7]);

    $gravados = Numero::where('id_rifa', $rifa->id)->where('comprado', true)->orderBy('descricao')->get();
    expect($gravados->pluck('descricao')->map(fn ($d) => (int) $d)->all())->toBe([3, 5, 7])
        ->and($gravados->every(fn ($n) => $n->comprador_id === $ana->id))->toBeTrue()
        ->and(Numero::where('id_rifa', $rifa->id)->where('comprado', false)->count())->toBe(97);
});

it('aceita números como texto numérico', function () {
    $rifa = Fabrica::rifa();

    comprar(Fabrica::comprador(), $rifa, ['1', '2']);

    expect(Numero::where('comprado', true)->count())->toBe(2);
});

it('recusa número já vendido e não grava nenhum da mesma compra', function () {
    $rifa = Fabrica::rifa();
    comprar(Fabrica::comprador(1), $rifa, [5]);

    $bia = Fabrica::comprador(2);

    try {
        comprar($bia, $rifa, [4, 5, 6]);
        $this->fail('Deveria lançar NumeroIndisponivel');
    } catch (NumeroIndisponivel $e) {
        expect($e->numeros)->toBe([5])
            ->and($e->getMessage())->toBe('A cota 5 já foi vendida.');
    }

    expect(Numero::where('comprador_id', $bia->id)->count())->toBe(0)
        ->and(Numero::where('id_rifa', $rifa->id)->where('comprado', true)->count())->toBe(1);
});

it('recusa números fora do intervalo da rifa', function (int $numero) {
    $rifa = Fabrica::rifa(10);

    expect(fn () => comprar(Fabrica::comprador(), $rifa, [1, $numero]))->toThrow(NumeroInexistente::class);

    expect(Numero::where('comprado', true)->count())->toBe(0);
})->with([0, 11, -3]);

it('recusa rifa desativada', function () {
    $rifa = Fabrica::rifa();
    $rifa->forceFill(['ativado' => false])->save();

    expect(fn () => comprar(Fabrica::comprador(), $rifa, [1]))->toThrow(RifaIndisponivel::class);
});

it('recusa rifa inexistente', function () {
    expect(fn () => app(ComprarNumeros::class)->execute(Fabrica::comprador(), 999999, [1]))
        ->toThrow(RifaIndisponivel::class);
});

it('recusa seleção inválida', function (array $numeros, string $mensagem) {
    $rifa = Fabrica::rifa();

    expect(fn () => comprar(Fabrica::comprador(), $rifa, $numeros))
        ->toThrow(SelecaoInvalida::class, $mensagem);

    expect(Numero::where('comprado', true)->count())->toBe(0);
})->with([
    'lista vazia' => [[], 'Selecione ao menos uma cota.'],
    'mais de 20' => [range(1, 21), 'no máximo 20'],
    'repetidos' => [[3, 3], 'repetidas'],
    'não numérico' => [['abc'], 'inteiros'],
    'decimal' => [[1.5], 'inteiros'],
    'texto com decimal' => [['1.5'], 'inteiros'],
]);

it('aceita exatamente 20 números', function () {
    $rifa = Fabrica::rifa();

    comprar(Fabrica::comprador(), $rifa, range(1, 20));

    expect(Numero::where('comprado', true)->count())->toBe(20);
});

it('trava as linhas em ordem ascendente (order by descricao + for update)', function () {
    $rifa = Fabrica::rifa();

    DB::enableQueryLog();
    comprar(Fabrica::comprador(), $rifa, [9, 2, 5]);
    $sqls = collect(DB::getQueryLog())->pluck('query');

    $lock = $sqls->first(fn ($q) => str_contains($q, 'for update'));

    expect($lock)->not->toBeNull()
        ->and($lock)->toContain('order by "descricao" asc')
        ->and(strpos($lock, 'order by'))->toBeLessThan(strpos($lock, 'for update'));
});
