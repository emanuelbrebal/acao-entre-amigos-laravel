<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

it('registra comprador e o loga', function () {
    $this->post('/registro', [
        'name' => 'Ana Souza', 'email' => 'ana@teste.dev', 'role' => 'comprador',
        'password' => 'senha-segura', 'password_confirmation' => 'senha-segura',
    ])->assertRedirect(route('rifas.index'));

    $user = User::firstWhere('email', 'ana@teste.dev');
    expect($user->role)->toBe('comprador')->and($user->password)->not->toBe('senha-segura');
    $this->assertAuthenticatedAs($user);
});

it('registra organizador', function () {
    $this->post('/registro', [
        'name' => 'Casa X', 'email' => 'x@teste.dev', 'role' => 'organizador',
        'password' => 'senha-segura', 'password_confirmation' => 'senha-segura',
    ]);

    expect(User::firstWhere('email', 'x@teste.dev')->isOrganizador())->toBeTrue();
});

it('rejeita papel inválido, e-mail repetido e senha curta', function () {
    User::factory()->create(['email' => 'dup@teste.dev']);

    $this->post('/registro', [
        'name' => 'Fulano', 'email' => 'dup@teste.dev', 'role' => 'admin',
        'password' => '123', 'password_confirmation' => '123',
    ])->assertSessionHasErrors(['email', 'role', 'password']);

    expect(User::count())->toBe(1);
});

it('faz login por e-mail e senha', function () {
    $user = User::factory()->create(['email' => 'l@teste.dev', 'password' => 'segredo123']);

    $this->post('/login', ['email' => 'l@teste.dev', 'password' => 'segredo123'])
        ->assertRedirect(route('rifas.index'));

    $this->assertAuthenticatedAs($user);
});

it('recusa senha errada', function () {
    User::factory()->create(['email' => 'l@teste.dev', 'password' => 'segredo123']);

    $this->post('/login', ['email' => 'l@teste.dev', 'password' => 'errada'])
        ->assertSessionHasErrors('email');

    $this->assertGuest();
});

it('limita tentativas de login (throttle)', function () {
    foreach (range(1, 5) as $i) {
        $this->post('/login', ['email' => 'x@teste.dev', 'password' => 'errada'])->assertSessionHasErrors('email');
    }

    $this->post('/login', ['email' => 'x@teste.dev', 'password' => 'errada'])->assertStatus(429);
});

it('faz logout', function () {
    $this->actingAs(User::factory()->create())->post('/logout')->assertRedirect(route('home'));

    $this->assertGuest();
});

it('?papel= só pré-seleciona o papel no cadastro', function () {
    $this->get('/registro?papel=organizador')
        ->assertInertia(fn (Assert $p) => $p->component('auth/register')->where('papel', 'organizador'));
    $this->get('/registro?papel=admin')
        ->assertInertia(fn (Assert $p) => $p->where('papel', null));
});

it('compartilha auth.user com id, name, email e role', function () {
    $user = User::factory()->organizador()->create();

    $this->actingAs($user)->get('/')
        ->assertInertia(fn (Assert $p) => $p->where('auth.user', [
            'id' => $user->id, 'name' => $user->name, 'email' => $user->email, 'role' => 'organizador',
        ]));
});
