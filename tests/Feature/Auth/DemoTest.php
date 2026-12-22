<?php

use App\Models\Numero;
use App\Models\Rifa;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;

beforeEach(function () {
    config(['demo.enabled' => true]);
    $this->seed(DatabaseSeeder::class);
});

it('entra na conta demo de cada papel com um clique', function (string $papel, string $rota) {
    $this->post("/demo/{$papel}")->assertRedirect(route($rota));

    expect(auth()->user()->email)->toBe(config("demo.contas.{$papel}"));
})->with([
    ['comprador', 'rifas.index'],
    ['organizador', 'rifas.minhas'],
]);

it('não existe com APP_DEMO desligado nem para outro papel', function () {
    $this->post('/demo/admin')->assertNotFound();

    config(['demo.enabled' => false]);
    $this->post('/demo/comprador')->assertNotFound();
    $this->assertGuest();
});

it('informa às páginas se a demo está ligada', function () {
    $this->get('/')->assertInertia(fn ($page) => $page->where('demo', true));
});

it('não deixa a conta demo trocar nome nem e-mail', function () {
    $this->post('/demo/comprador');

    $this->patch('/perfil', ['name' => 'Outro Nome', 'email' => 'outro@example.com'])
        ->assertSessionHasErrors('email');

    expect(auth()->user()->fresh()->email)->toBe('laraveloso@example.com');
});

it('deixa uma conta comum atualizar o perfil com a demo ligada', function () {
    $user = User::factory()->comprador()->create();

    $this->actingAs($user)->patch('/perfil', ['name' => 'Nome Novo', 'email' => $user->email])
        ->assertSessionHasNoErrors();
});

it('usa só e-mails @example.com no seed', function () {
    expect(User::pluck('email'))->each->toEndWith('@example.com');
});

it('demo:reset duas vezes dá o mesmo resultado e desfaz o que o visitante fez', function () {
    $retrato = fn () => [
        User::orderBy('id')->get(['id', 'name', 'email', 'role'])->toArray(),
        Rifa::orderBy('id')->get(['id', 'titulo_rifa', 'data_sorteio', 'ativado', 'organizador_id'])->toArray(),
        Numero::count(),
        Numero::where('comprado', true)->count(),
    ];

    $this->artisan('demo:reset')->assertSuccessful();
    $primeiro = $retrato();

    Numero::query()->limit(3)->update(['comprado' => true, 'comprador_id' => User::first()->id]);
    Rifa::first()->forceFill(['ativado' => false])->save();
    User::factory()->create();

    $this->artisan('demo:reset')->assertSuccessful();

    expect($retrato())->toBe($primeiro);
});

it('demo:reset não apaga nada com APP_DEMO desligado', function () {
    config(['demo.enabled' => false]);
    $antes = User::factory()->create();

    $this->artisan('demo:reset')->assertFailed();

    expect($antes->fresh())->not->toBeNull();
});
