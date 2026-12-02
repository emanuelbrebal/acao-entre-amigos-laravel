<?php

namespace App\Actions;

use App\Exceptions\Compra\NumeroIndisponivel;
use App\Exceptions\Compra\NumeroInexistente;
use App\Exceptions\Compra\RifaIndisponivel;
use App\Exceptions\Compra\SelecaoInvalida;
use App\Models\Numero;
use App\Models\Rifa;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * Compra de números, tudo ou nada, segura sob concorrência.
 *
 * Estratégia: os números já existem (CriarRifa) e há unique (id_rifa, descricao).
 * Dentro de uma transação travamos as linhas pedidas com SELECT ... FOR UPDATE
 * em ordem ascendente de `descricao` (ordem global única evita deadlock entre
 * compras com conjuntos sobrepostos). Quem chega depois espera o commit do
 * primeiro e então enxerga `comprado = true`.
 *
 * Sem dependência de HTTP: nada de Request, redirect ou Auth aqui.
 */
class ComprarNumeros
{
    public const MAX_NUMEROS_POR_COMPRA = 20;

    /**
     * @param  Model  $comprador  quem compra (só a chave primária é usada)
     * @param  array<int, int|string>  $numeros  descrições (1..qtd_num) desejadas
     * @return Collection<int, Numero> os números comprados
     *
     * @throws SelecaoInvalida
     * @throws RifaIndisponivel
     * @throws NumeroInexistente
     * @throws NumeroIndisponivel
     */
    public function execute(Model $comprador, int $rifaId, array $numeros): Collection
    {
        $numeros = $this->normalizar($numeros);

        return DB::transaction(function () use ($comprador, $rifaId, $numeros) {
            $rifa = Rifa::find($rifaId);

            if (! $rifa || ! $rifa->ativado) {
                throw new RifaIndisponivel;
            }

            $fora = array_values(array_filter($numeros, fn (int $n) => $n < 1 || $n > $rifa->qtd_num));
            if ($fora !== []) {
                throw new NumeroInexistente($fora);
            }

            // Ordem ascendente + FOR UPDATE: lock sempre na mesma ordem.
            $linhas = Numero::query()
                ->where('id_rifa', $rifa->id)
                ->whereIn('descricao', $numeros)
                ->orderBy('descricao')
                ->lockForUpdate()
                ->get();

            if ($linhas->count() !== count($numeros)) {
                $existentes = $linhas->pluck('descricao')->map(fn ($d) => (int) $d)->all();

                throw new NumeroInexistente(array_values(array_diff($numeros, $existentes)));
            }

            $vendidos = $linhas->where('comprado', true)->pluck('descricao')->map(fn ($d) => (int) $d)->values()->all();
            if ($vendidos !== []) {
                throw new NumeroIndisponivel($vendidos);
            }

            Numero::whereIn('id', $linhas->modelKeys())->update([
                'comprado' => true,
                'comprador_id' => $comprador->getKey(),
            ]);

            return $linhas->each(function (Numero $n) use ($comprador) {
                $n->comprado = true;
                $n->comprador_id = $comprador->getKey();
                $n->syncOriginal();
            });
        });
    }

    /**
     * @param  array<int, mixed>  $numeros
     * @return list<int> ordenados, sem repetição
     */
    private function normalizar(array $numeros): array
    {
        if ($numeros === []) {
            throw new SelecaoInvalida('Selecione ao menos uma cota.');
        }

        if (count($numeros) > self::MAX_NUMEROS_POR_COMPRA) {
            throw new SelecaoInvalida('Você pode comprar no máximo '.self::MAX_NUMEROS_POR_COMPRA.' cotas por vez.');
        }

        $inteiros = [];
        foreach ($numeros as $numero) {
            $ehInteiro = is_int($numero) || (is_string($numero) && preg_match('/^\d+$/', trim($numero)) === 1);
            if (! $ehInteiro) {
                throw new SelecaoInvalida('As cotas selecionadas devem ser números inteiros.');
            }
            $inteiros[] = (int) $numero;
        }

        if (count(array_unique($inteiros)) !== count($inteiros)) {
            throw new SelecaoInvalida('Há cotas repetidas na seleção.');
        }

        sort($inteiros);

        return $inteiros;
    }
}
