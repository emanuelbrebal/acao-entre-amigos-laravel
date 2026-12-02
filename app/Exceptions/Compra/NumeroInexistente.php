<?php

namespace App\Exceptions\Compra;

class NumeroInexistente extends CompraException
{
    /** @param  list<int>  $numeros */
    public function __construct(public readonly array $numeros = [])
    {
        parent::__construct(
            count($numeros) === 1
                ? "A cota {$numeros[0]} não existe nesta rifa."
                : 'Alguma das cotas selecionadas não existe nesta rifa.'
        );
    }
}
