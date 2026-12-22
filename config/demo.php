<?php

use App\Models\User;

return [
    // Liga a entrada com um clique, trava o perfil das contas demo e permite o demo:reset.
    'enabled' => (bool) env('APP_DEMO', false),

    // Conta usada por cada papel (criada pelo seed).
    'contas' => [
        User::ROLE_COMPRADOR => 'laraveloso@example.com',
        User::ROLE_ORGANIZADOR => 'casadaacacia@example.com',
    ],

    // Contas do seed: com a demo ligada, não trocam nome nem e-mail.
    'protegidas' => [
        'laraveloso@example.com',
        'casadaacacia@example.com',
        'jamboebom@example.com',
    ],
];
