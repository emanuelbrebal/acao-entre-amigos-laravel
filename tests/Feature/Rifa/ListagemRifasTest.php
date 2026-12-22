<?php

use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Support\Fabrica;

it('lista só rifas ativas, 12 por página', function () {
    foreach (range(1, 14) as $i) {
        Fabrica::rifa(5, ['titulo_rifa' => "Rifa {$i}"]);
    }
    $inativa = Fabrica::rifa(5, ['titulo_rifa' => 'Inativa']);
    $inativa->forceFill(['ativado' => false])->save();

    $this->get('/rifas')->assertOk()->assertInertia(fn (Assert $p) => $p
        ->component('rifas/index')
        ->has('rifas.data', 12)
        ->where('rifas.total', 14)
        ->where('rifas.last_page', 2)
        ->missing('rifas.data.0.organizador'));

    $this->get('/rifas?page=2')->assertInertia(fn (Assert $p) => $p->has('rifas.data', 2));
});

it('expõe só os campos necessários e os números livres', function () {
    $rifa = Fabrica::rifa(10, ['preco_numeros' => '12.5']);
    app(App\Actions\ComprarNumeros::class)->execute(Fabrica::comprador(), $rifa->id, [1, 2, 3]);

    $this->get('/rifas')->assertInertia(fn (Assert $p) => $p
        ->where('rifas.data.0.id', $rifa->id)
        ->where('rifas.data.0.preco', 12.5)
        ->where('rifas.data.0.total', 10)
        ->where('rifas.data.0.livres', 7)
        ->has('rifas.data.0', fn (Assert $r) => $r->hasAll(['id', 'titulo', 'preco', 'data_sorteio', 'imagem', 'total', 'livres'])));
});

it('estado vazio sem rifas', function () {
    $this->get('/rifas')->assertInertia(fn (Assert $p) => $p->has('rifas.data', 0));
});

it('número de queries é constante (sem N+1)', function () {
    $contar = function () {
        DB::enableQueryLog();
        DB::flushQueryLog();
        test()->get('/rifas')->assertOk();
        $n = count(DB::getQueryLog());
        DB::disableQueryLog();

        return $n;
    };

    Fabrica::rifa(5);
    $com1 = $contar();

    foreach (range(1, 11) as $i) {
        Fabrica::rifa(5);
    }
    $com12 = $contar();

    expect($com12)->toBe($com1);
});
