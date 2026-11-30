<?php

use App\Actions\ComprarNumeros;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\Support\Fabrica;

it('o arrecadado não soma rifas de outros organizadores', function () {
    $a = Fabrica::organizador(1);
    $b = Fabrica::organizador(2);
    $minha = Fabrica::rifa(10, ['preco_numeros' => '5'], $a);
    $alheia = Fabrica::rifa(10, ['preco_numeros' => '100'], $b);
    $comprar = app(ComprarNumeros::class);
    $comprar->execute(Fabrica::comprador(), $minha->id, [1, 2, 3]);
    $comprar->execute(Fabrica::comprador(), $alheia->id, [1, 2]);

    $this->actingAs($a)->get('/minhas-rifas')->assertOk()->assertInertia(fn (Assert $p) => $p
        ->component('rifas/minhas')
        ->has('rifas', 1)
        ->where('rifas.0.vendidos', 3)
        ->where('rifas.0.arrecadado', 15)
        ->where('total_arrecadado', 15));
});

it('lista também rifas desativadas do organizador', function () {
    $a = Fabrica::organizador(1);
    $rifa = Fabrica::rifa(5, [], $a);
    $rifa->forceFill(['ativado' => false])->save();

    $this->actingAs($a)->get('/minhas-rifas')->assertInertia(fn (Assert $p) => $p
        ->where('rifas.0.ativa', false));
});

it('comprador não acessa (403)', function () {
    $this->actingAs(Fabrica::comprador())->get('/minhas-rifas')->assertForbidden();
});

it('PATCH em rifa alheia é 403 e em rifa própria funciona', function () {
    $a = Fabrica::organizador(1);
    $rifa = Fabrica::rifa(5, [], $a);

    $this->actingAs(Fabrica::organizador(2))->patch("/rifas/{$rifa->id}/desativar")->assertForbidden();
    expect($rifa->fresh()->ativado)->toBeTrue();

    $this->actingAs($a)->patch("/rifas/{$rifa->id}/desativar")->assertRedirect();
    expect($rifa->fresh()->ativado)->toBeFalse();
});
