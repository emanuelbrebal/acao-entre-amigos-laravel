<?php

use App\Models\Numero;
use App\Models\User;
use Illuminate\Support\Facades\Gate;
use Tests\Support\Fabrica;

it('comprador não cria rifa (403)', function () {
    $this->actingAs(Fabrica::comprador())
        ->post('/create-raffle/store', ['titulo_rifa' => 'x'])
        ->assertForbidden();
});

it('organizador não compra (403)', function () {
    $rifa = Fabrica::rifa(10);

    $this->actingAs(Fabrica::organizador(2))
        ->post('/buy-raffle-numbers', ['id_rifa' => $rifa->id, 'selecionados' => '1'])
        ->assertForbidden();

    expect(Numero::where('comprado', true)->count())->toBe(0);
});

it('organizador B não edita, ativa nem desativa rifa do A (403)', function () {
    $a = Fabrica::organizador(1);
    $b = Fabrica::organizador(2);
    $rifa = Fabrica::rifa(10, [], $a);

    expect(Gate::forUser($b)->denies('update', $rifa))->toBeTrue()
        ->and(Gate::forUser($a)->allows('update', $rifa))->toBeTrue();

    $this->actingAs($b)->patch("/rifas/{$rifa->id}/desativar")->assertForbidden();
    $this->actingAs($b)->patch("/rifas/{$rifa->id}/ativar")->assertForbidden();
    expect($rifa->fresh()->ativado)->toBeTrue();
});

it('dono ativa e desativa a própria rifa', function () {
    $a = Fabrica::organizador(1);
    $rifa = Fabrica::rifa(10, [], $a);

    $this->actingAs($a)->patch("/rifas/{$rifa->id}/desativar")->assertRedirect();
    expect($rifa->fresh()->ativado)->toBeFalse();

    $this->actingAs($a)->patch("/rifas/{$rifa->id}/ativar")->assertRedirect();
    expect($rifa->fresh()->ativado)->toBeTrue();
});

it('mutações não aceitam GET', function () {
    $a = Fabrica::organizador(1);
    $rifa = Fabrica::rifa(10, [], $a);

    $this->actingAs($a)->get("/rifas/{$rifa->id}/desativar")->assertStatus(405);
    expect($rifa->fresh()->ativado)->toBeTrue();
});

it('visitante é mandado para o login', function () {
    $this->patch('/rifas/1/ativar')->assertRedirect('/login');
    $this->patch('/perfil', [])->assertRedirect('/login');
});

it('atualizar perfil usa só o usuário autenticado e ignora id alheio', function () {
    $eu = User::factory()->create(['name' => 'Eu Mesmo']);
    $outro = User::factory()->create(['name' => 'Outro Alguém']);

    $this->actingAs($eu)->patch('/perfil', [
        'id' => $outro->id, 'role' => 'organizador', 'name' => 'Novo Nome', 'email' => 'novo@teste.dev',
    ])->assertSessionHas('success');

    expect($eu->fresh()->name)->toBe('Novo Nome')
        ->and($eu->fresh()->role)->toBe('comprador')
        ->and($outro->fresh()->name)->toBe('Outro Alguém');
});

it('não deixa trocar o e-mail por um já usado', function () {
    $eu = User::factory()->create();
    $outro = User::factory()->create();

    $this->actingAs($eu)->patch('/perfil', ['name' => 'Fulano X', 'email' => $outro->email])
        ->assertSessionHasErrors('email');
});
