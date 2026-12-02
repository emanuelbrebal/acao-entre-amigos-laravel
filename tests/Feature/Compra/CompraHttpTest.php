<?php

use App\Models\Numero;
use Tests\Support\Fabrica;

it('compra pela rota, grava o comprador e devolve flash de sucesso', function () {
    $rifa = Fabrica::rifa();
    $ana = Fabrica::comprador();

    $this->actingAs($ana)
        ->from("/rifas/{$rifa->id}")
        ->post("/rifas/{$rifa->id}/comprar", ['numeros' => [3, 1, 2]])
        ->assertRedirect("/rifas/{$rifa->id}")
        ->assertSessionHas('success');

    expect(Numero::where('comprador_id', $ana->id)->count())->toBe(3);
});

it('seleção vazia volta com erro e não grava nada', function (array $corpo) {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::comprador())
        ->from("/rifas/{$rifa->id}")
        ->post("/rifas/{$rifa->id}/comprar", $corpo)
        ->assertRedirect("/rifas/{$rifa->id}")
        ->assertSessionHasErrors(['numeros' => 'Selecione ao menos uma cota.']);

    expect(Numero::where('comprado', true)->count())->toBe(0);
})->with([[[]], [['numeros' => []]]]);

it('organizador comprando recebe 403', function () {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::organizador(2))
        ->post("/rifas/{$rifa->id}/comprar", ['numeros' => [1]])
        ->assertForbidden();

    expect(Numero::where('comprado', true)->count())->toBe(0);
});

it('visitante é mandado ao login', function () {
    $rifa = Fabrica::rifa();

    $this->post("/rifas/{$rifa->id}/comprar", ['numeros' => [1]])->assertRedirect('/login');
});

it('conflito devolve 422 com numeros_indisponiveis (cliente JSON)', function () {
    $rifa = Fabrica::rifa();
    $this->actingAs(Fabrica::comprador(1))->post("/rifas/{$rifa->id}/comprar", ['numeros' => [5]]);

    $this->actingAs(Fabrica::comprador(2))
        ->postJson("/rifas/{$rifa->id}/comprar", ['numeros' => [4, 5, 6]])
        ->assertStatus(422)
        ->assertJson(['message' => 'A cota 5 já foi vendida.', 'numeros_indisponiveis' => [5]]);

    expect(Numero::where('comprador_id', Fabrica::comprador(2)->id)->count())->toBe(0);
});

it('conflito pelo front Inertia volta com erro e flash dos números vendidos', function () {
    $rifa = Fabrica::rifa();
    $this->actingAs(Fabrica::comprador(1))->post("/rifas/{$rifa->id}/comprar", ['numeros' => [5]]);

    $this->actingAs(Fabrica::comprador(2))
        ->from("/rifas/{$rifa->id}")
        ->withHeaders(['X-Inertia' => 'true'])
        ->post("/rifas/{$rifa->id}/comprar", ['numeros' => [4, 5]])
        ->assertRedirect("/rifas/{$rifa->id}")
        ->assertSessionHasErrors(['compra' => 'A cota 5 já foi vendida.'])
        ->assertSessionHas('numeros_indisponiveis', [5]);
});

it('mais de 20 cotas volta com erro', function () {
    $rifa = Fabrica::rifa();

    $this->actingAs(Fabrica::comprador())
        ->postJson("/rifas/{$rifa->id}/comprar", ['numeros' => range(1, 21)])
        ->assertStatus(422);

    expect(Numero::where('comprado', true)->count())->toBe(0);
});

it('rifa inexistente dá 404', function () {
    $this->actingAs(Fabrica::comprador())->post('/rifas/999999/comprar', ['numeros' => [1]])->assertNotFound();
});
