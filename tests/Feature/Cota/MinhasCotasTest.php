<?php

use App\Actions\ComprarNumeros;
use Illuminate\Support\Facades\DB;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Support\Fabrica;

it('lista só as cotas do usuário logado, agrupadas por rifa', function () {
    $ana = Fabrica::comprador(1);
    $bia = Fabrica::comprador(2);
    $r1 = Fabrica::rifa(10, ['titulo_rifa' => 'R1']);
    $r2 = Fabrica::rifa(20, ['titulo_rifa' => 'R2']);
    $comprar = app(ComprarNumeros::class);
    $comprar->execute($ana, $r1->id, [4, 2]);
    $comprar->execute($ana, $r2->id, [1]);
    $comprar->execute($bia, $r1->id, [9]);

    $this->actingAs($ana)->get('/minhas-cotas')->assertOk()->assertInertia(fn (Assert $p) => $p
        ->component('cotas/index')
        ->has('ativas', 2)
        ->has('encerradas', 0)
        ->where('ativas.0.titulo', 'R1')
        ->where('ativas.0.numeros', [2, 4])
        ->where('ativas.0.chance', 20)
        ->where('ativas.1.numeros', [1])
        ->where('ativas.1.chance', 5));
});

it('separa rifas encerradas (desativadas)', function () {
    $ana = Fabrica::comprador();
    $rifa = Fabrica::rifa(10);
    app(ComprarNumeros::class)->execute($ana, $rifa->id, [1]);
    $rifa->forceFill(['ativado' => false])->save();

    $this->actingAs($ana)->get('/minhas-cotas')->assertInertia(fn (Assert $p) => $p
        ->has('ativas', 0)->has('encerradas', 1));
});

it('organizador não acessa (403) e visitante vai ao login', function () {
    $this->actingAs(Fabrica::organizador())->get('/minhas-cotas')->assertForbidden();
    auth()->logout();
    $this->get('/minhas-cotas')->assertRedirect('/login');
});

it('número de queries não cresce com a quantidade de rifas (sem N+1)', function () {
    $ana = Fabrica::comprador();
    $contar = function () use ($ana) {
        DB::enableQueryLog();
        DB::flushQueryLog();
        test()->actingAs($ana)->get('/minhas-cotas')->assertOk();
        $n = count(DB::getQueryLog());
        DB::disableQueryLog();

        return $n;
    };

    app(ComprarNumeros::class)->execute($ana, Fabrica::rifa(5)->id, [1]);
    $com1 = $contar();
    foreach (range(1, 5) as $i) {
        app(ComprarNumeros::class)->execute($ana, Fabrica::rifa(5)->id, [1]);
    }

    expect($contar())->toBe($com1);
});
