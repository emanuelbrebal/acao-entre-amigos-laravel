<?php

namespace App\Exceptions\Compra;

class NumeroIndisponivel extends CompraException
{
    /** @param  list<int>  $numeros cotas que já foram vendidas */
    public function __construct(public readonly array $numeros)
    {
        parent::__construct(
            count($numeros) === 1
                ? "A cota {$numeros[0]} já foi vendida."
                : 'As cotas '.implode(', ', $numeros).' já foram vendidas.'
        );
    }
}
