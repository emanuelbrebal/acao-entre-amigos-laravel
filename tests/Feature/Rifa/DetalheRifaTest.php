<?php

use App\Actions\ComprarNumeros;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Support\Fabrica;

it('envia os 50 números com flags corretas', function () {
    $rifa = Fabrica::rifa(50);
    $ana = Fabrica::comprador(1);
    $bia = Fabrica::comprador(2);
    app(ComprarNumeros::class)->execute($ana, $rifa->id, [3, 4]);
    app(ComprarNumeros::class)->execute($bia, $rifa->id, [10]);

    $this->actingAs($ana)->get("/rifas/{$rifa->id}")->assertOk()->assertInertia(fn (Assert $p) => $p
        ->component('rifas/show')
        ->has('numeros', 50)
        ->where('numeros.0', ['numero' => 1, 'status' => 'livre'])
        ->where('numeros.2', ['numero' => 3, 'status' => 'meu'])
        ->where('numeros.3', ['numero' => 4, 'status' => 'meu'])
        ->where('numeros.9', ['numero' => 10, 'status' => 'vendido'])
        ->where('limite', 20)
        ->where('pode_comprar', true));
});

it('visitante vê vendidos como vendido e não pode comprar', function () {
    $rifa = Fabrica::rifa(10);
    app(ComprarNumeros::class)->execute(Fabrica::comprador(), $rifa->id, [1]);

    $this->get("/rifas/{$rifa->id}")->assertInertia(fn (Assert $p) => $p
        ->where('numeros.0.status', 'vendido')
        ->where('pode_comprar', false));
});

it('não expõe contato do organizador nem comprador_id', function () {
    $rifa = Fabrica::rifa(5);
    app(ComprarNumeros::class)->execute(Fabrica::comprador(), $rifa->id, [1]);

    $resposta = $this->get("/rifas/{$rifa->id}");

    $resposta->assertInertia(fn (Assert $p) => $p
        ->where('rifa.organizador', 'Organizador 1')
        ->has('rifa', fn (Assert $r) => $r->hasAll([
            'id', 'titulo', 'premiacao', 'preco', 'data_sorteio', 'hora_sorteio', 'imagem', 'total', 'ativado', 'organizador',
        ])));
    expect($resposta->getContent())->not->toContain('organizador1@teste.dev')->not->toContain('comprador_id');
});

it('rifa inativa dá 404 para comprador e visitante, mas o dono vê', function () {
    $dono = Fabrica::organizador(1);
    $rifa = Fabrica::rifa(5, [], $dono);
    $rifa->forceFill(['ativado' => false])->save();

    $this->actingAs(Fabrica::comprador())->get("/rifas/{$rifa->id}")->assertNotFound();
    $this->get("/rifas/{$rifa->id}")->assertNotFound();
    $this->actingAs(Fabrica::organizador(2))->get("/rifas/{$rifa->id}")->assertNotFound();
    $this->actingAs($dono)->get("/rifas/{$rifa->id}")->assertOk();
});

it('rifa inexistente dá 404', function () {
    $this->get('/rifas/999999')->assertNotFound();
});
