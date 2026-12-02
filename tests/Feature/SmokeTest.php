<?php

it('exibe a página de login', function () {
    $this->get('/login')->assertOk();
});
