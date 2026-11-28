<?php

use App\Models\Numero;
use Tests\Support\Fabrica;

it('compra pela rota e grava o comprador', function () {
    $rifa = Fabrica::rifa();
    $ana = Fabrica::comprador();

    $this->actingAs($ana, 'usuarios')
        ->from("/rifa/{$rifa->id}")
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => '3, 1, 2'])
        ->assertRedirect("/rifa/{$rifa->id}")
        ->assertSessionHas('success');

    expect(Numero::where('comprador', $ana->id)->count())->toBe(3);
});

it('seleção vazia volta com erro e não grava nada', function () {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::comprador(), 'usuarios')
        ->from("/rifa/{$rifa->id}")
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => ''])
        ->assertRedirect("/rifa/{$rifa->id}")
        ->assertSessionHasErrors('numeros');

    expect(Numero::where('comprado', true)->count())->toBe(0);
});

it('o texto "Nenhuma cota selecionada." vira erro de validação', function () {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::comprador(), 'usuarios')
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => 'Nenhuma cota selecionada.'])
        ->assertSessionHasErrors(['numeros' => 'Selecione ao menos uma cota.']);

    expect(Numero::where('comprado', true)->count())->toBe(0);
});

it('instituição logada comprando recebe 403', function () {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::instituicao(), 'instituicao')
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => '1'])
        ->assertForbidden();

    expect(Numero::where('comprado', true)->count())->toBe(0);
});

it('instituição consegue abrir a página da rifa', function () {
    $rifa = Fabrica::rifa(10);

    $this->actingAs(Fabrica::instituicao(), 'instituicao')
        ->get("/rifa/{$rifa->id}")
        ->assertOk();
});

it('comprador abre a página da rifa', function () {
    $rifa = Fabrica::rifa(10);

    $this->actingAs(Fabrica::comprador(), 'usuarios')
        ->get("/rifa/{$rifa->id}")
        ->assertOk();
});

it('número vendido mostra a mensagem "cota X já foi vendida"', function () {
    $rifa = Fabrica::rifa();
    $ana = Fabrica::comprador(1);
    $bia = Fabrica::comprador(2);

    $this->actingAs($ana, 'usuarios')->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => '5']);

    $this->actingAs($bia, 'usuarios')
        ->from("/rifa/{$rifa->id}")
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => '4, 5'])
        ->assertRedirect("/rifa/{$rifa->id}")
        ->assertSessionHasErrors(['compra' => 'A cota 5 já foi vendida.']);

    expect(Numero::where('comprador', $bia->id)->count())->toBe(0);
});

it('mais de 20 cotas volta com erro', function () {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::comprador(), 'usuarios')
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => implode(', ', range(1, 21))])
        ->assertSessionHasErrors('compra');

    expect(Numero::where('comprado', true)->count())->toBe(0);
});
