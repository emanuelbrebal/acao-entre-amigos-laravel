<?php

namespace App\Exceptions\Compra;

class RifaIndisponivel extends CompraException
{
    public function __construct(string $message = 'Esta rifa não está disponível para compra.')
    {
        parent::__construct($message);
    }
}
