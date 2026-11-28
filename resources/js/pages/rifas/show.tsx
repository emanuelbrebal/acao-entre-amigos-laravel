import { Head, Link } from '@inertiajs/react';

import NumberGrid from '@/components/number-grid';
import { useSelecao } from '@/hooks/use-selecao';
import { formatarData, formatarMoeda } from '@/lib/format';
import type { NumeroRifa, RifaDetalhe } from '@/types/rifa';

interface ShowProps {
    rifa: RifaDetalhe;
    numeros: NumeroRifa[];
    limite: number;
    pode_comprar: boolean;
}

export default function RifaShow({ rifa, numeros, limite, pode_comprar }: ShowProps) {
    const { selecionados, alternar, limiteAtingido } = useSelecao(limite);
    const total = selecionados.size * rifa.preco;
    const livres = numeros.filter((n) => n.status === 'livre').length;

    return (
        <>
            <Head title={rifa.titulo} />
            <main className="mx-auto max-w-5xl px-6 py-10">
                <Link href="/rifas" className="text-sm text-indigo-700 underline">
                    Todas as rifas
                </Link>
                <h1 className="mt-2 text-3xl font-bold">{rifa.titulo}</h1>
                {!rifa.ativado && (
                    <p
                        role="status"
                        className="mt-2 rounded bg-amber-50 p-2 text-sm text-amber-900"
                    >
                        Esta rifa está desativada e só você, organizador, a vê.
                    </p>
                )}

                <section className="mt-6 grid gap-6 md:grid-cols-[18rem_1fr]">
                    {rifa.imagem && (
                        <img
                            src={rifa.imagem}
                            alt={`Prêmio: ${rifa.premiacao}`}
                            className="w-full rounded-lg object-cover"
                        />
                    )}
                    <dl className="grid content-start gap-2">
                        <div>
                            <dt className="text-sm text-slate-600">Prêmio</dt>
                            <dd className="font-medium">{rifa.premiacao}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-slate-600">Valor por número</dt>
                            <dd>{formatarMoeda(rifa.preco)}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-slate-600">Sorteio</dt>
                            <dd>
                                {formatarData(rifa.data_sorteio)}
                                {rifa.hora_sorteio ? ` às ${rifa.hora_sorteio}` : ''}
                            </dd>
                        </div>
                        <div>
                            <dt className="text-sm text-slate-600">Organizador</dt>
                            <dd>{rifa.organizador}</dd>
                        </div>
                        <div>
                            <dt className="text-sm text-slate-600">Disponíveis</dt>
                            <dd>
                                {livres} de {rifa.total}
                            </dd>
                        </div>
                    </dl>
                </section>

                <section aria-labelledby="escolha" className="mt-10">
                    <h2 id="escolha" className="text-xl font-semibold">
                        Escolha seus números
                    </h2>
                    <p className="mb-4 text-sm text-slate-600">
                        Até {limite} números por compra. Demonstração: nenhum pagamento é real.
                    </p>
                    <NumberGrid numeros={numeros} selecionados={selecionados} onToggle={alternar} />

                    <div
                        className="mt-6 rounded-md border border-slate-200 p-4"
                        aria-live="polite"
                        aria-atomic="true"
                    >
                        <p>
                            <strong>{selecionados.size}</strong> número(s) selecionado(s) ·{' '}
                            <strong>{formatarMoeda(total)}</strong>
                        </p>
                        {limiteAtingido && (
                            <p role="alert" className="text-sm text-red-700">
                                Limite de {limite} números por compra atingido.
                            </p>
                        )}
                        {!pode_comprar && (
                            <p className="mt-1 text-sm text-slate-600">
                                Para comprar,{' '}
                                <Link href="/login" className="underline">
                                    entre
                                </Link>{' '}
                                como comprador.
                            </p>
                        )}
                    </div>
                </section>
            </main>
        </>
    );
}
