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
