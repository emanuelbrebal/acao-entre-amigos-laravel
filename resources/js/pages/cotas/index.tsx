import { Head, Link } from '@inertiajs/react';

import { formatarData } from '@/lib/format';
import type { CotasDaRifa } from '@/types/rifa';

function Grupo({ titulo, itens }: { titulo: string; itens: CotasDaRifa[] }) {
    if (itens.length === 0) return null;

    return (
        <section className="mt-8">
            <h2 className="text-xl font-semibold">{titulo}</h2>
            <ul className="mt-4 grid gap-4">
                {itens.map((c) => (
                    <li key={c.rifa_id} className="rounded-lg border border-slate-200 p-4">
                        <h3 className="font-semibold">
                            <Link href={`/rifas/${c.rifa_id}`} className="hover:underline">
                                {c.titulo}
                            </Link>
                        </h3>
                        <p className="text-sm text-slate-600">
                            Sorteio: {formatarData(c.data_sorteio)} · {c.numeros.length} de{' '}
                            {c.total} números · chance de {c.chance.toLocaleString('pt-BR')}%
                        </p>
                        <p className="mt-2">Seus números: {c.numeros.join(', ')}</p>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function MinhasCotas({
    ativas,
    encerradas,
}: {
    ativas: CotasDaRifa[];
    encerradas: CotasDaRifa[];
}) {
    const vazio = ativas.length === 0 && encerradas.length === 0;

    return (
        <>
            <Head title="Minhas cotas" />
            <main className="mx-auto max-w-3xl px-6 py-10">
                <h1 className="text-3xl font-bold">Minhas cotas</h1>
                {vazio && (
                    <p className="mt-6 text-slate-600">
                        Você ainda não comprou números.{' '}
                        <Link href="/rifas" className="text-indigo-700 underline">
                            Ver rifas
                        </Link>
                    </p>
                )}
                <Grupo titulo="Rifas ativas" itens={ativas} />
                <Grupo titulo="Rifas encerradas" itens={encerradas} />
            </main>
        </>
    );
}
