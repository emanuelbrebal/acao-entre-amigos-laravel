<?php

use Inertia\Testing\AssertableInertia as Assert;

it('renderiza a página inicial como página Inertia', function () {
    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('welcome')->where('auth.user', null));
});

it('exibe a página de login', function () {
    $this->get('/login')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('auth/login'));
});

it('a landing é pública e não exige login', function () {
    $this->get('/')
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('welcome'));
});

it('os destinos dos CTAs da landing existem e carregam o papel pedido', function () {
    foreach (['organizador', 'comprador'] as $papel) {
        $this->get("/login?papel={$papel}")
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('auth/login')->where('papel', $papel));
    }
});
