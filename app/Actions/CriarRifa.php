<?php

namespace App\Actions;

use App\Models\Numero;
use App\Models\Rifa;
use Illuminate\Support\Facades\DB;

class CriarRifa
{
    /**
     * Cria a rifa e todos os seus números (1..qtd_num, livres) numa única transação:
     * ou existe a rifa completa, ou nada existe.
     *
     * A instituição vem como parâmetro (nunca do formulário).
     *
     * @param  array<string, mixed>  $dados
     */
    public function execute(int $instituicaoId, array $dados): Rifa
    {
        return DB::transaction(function () use ($instituicaoId, $dados) {
            $rifa = Rifa::create([...$dados, 'id_instituicao' => $instituicaoId]);

            $agora = now();
            $numeros = [];
            for ($n = 1; $n <= (int) $rifa->qtd_num; $n++) {
                $numeros[] = [
                    'id_rifa' => $rifa->id,
                    'descricao' => $n,
                    'comprado' => false,
                    'comprador' => null,
                    'created_at' => $agora,
                    'updated_at' => $agora,
                ];
            }

            foreach (array_chunk($numeros, 500) as $lote) {
                Numero::insert($lote);
            }

            return $rifa;
        });
    }
}
