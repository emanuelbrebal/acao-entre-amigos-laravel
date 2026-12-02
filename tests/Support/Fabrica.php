<?php

namespace Tests\Support;

use App\Actions\CriarRifa;
use App\Models\Instituicao;
use App\Models\Rifa;
use App\Models\Usuarios;

/** Criação de dados de teste (sem factories, o projeto ainda não tem). */
class Fabrica
{
    public static function instituicao(string $cnpj = '12345678000199'): Instituicao
    {
        return Instituicao::firstOrCreate(['cnpj' => $cnpj], [
            'nome' => "Instituição {$cnpj}",
            'email' => "{$cnpj}@teste.dev",
            'celular' => '82999999999',
            'endereco' => 'Rua da Instituição',
            'password' => bcrypt('x'),
        ]);
    }

    public static function comprador(int $n = 1): Usuarios
    {
        return Usuarios::firstOrCreate(['cpf' => str_pad((string) $n, 11, '0', STR_PAD_LEFT)], [
            'nome' => "Comprador {$n}",
            'email' => "comprador{$n}@teste.dev",
            'password' => bcrypt("senha{$n}"),
            'celular' => '82999999999',
            'endereco' => "Rua {$n}",
        ]);
    }

    /** Rifa criada pela Action real, com todos os números 1..qtd livres. */
    public static function rifa(int $qtdNum = 100, array $extra = []): Rifa
    {
        $rifa = app(CriarRifa::class)->execute(self::instituicao()->id, array_merge([
            'titulo_rifa' => 'Rifa de teste',
            'preco_numeros' => '10',
            'premiacao' => 'Prêmio',
            'data_sorteio' => now()->addMonth()->toDateString(),
            'hora_sorteio' => '14:30',
            'qtd_num' => $qtdNum,
        ], $extra));

        return $rifa->fresh();
    }
}
