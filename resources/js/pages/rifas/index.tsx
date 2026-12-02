import { Head, Link } from '@inertiajs/react';

import RifaCard from '@/components/rifa-card';
import type { Paginado, RifaResumo } from '@/types/rifa';

export default function RifasIndex({ rifas }: { rifas: Paginado<RifaResumo> }) {
    return (
        <>
            <Head title="Rifas" />
            <main className="mx-auto max-w-6xl px-6 py-10">
                <h1 className="text-3xl font-bold">Rifas ativas</h1>
                <p className="mt-1 text-sm text-amber-900">
                    Demonstração: nenhum pagamento é real.
                </p>

                {rifas.data.length === 0 ? (
                    <p className="mt-10 rounded-md bg-slate-50 p-6 text-center text-slate-600">
                        Nenhuma rifa ativa no momento. Volte em breve!
                    </p>
                ) : (
                    <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {rifas.data.map((rifa) => (
                            <li key={rifa.id} className="flex">
                                <div className="flex w-full flex-col">
                                    <RifaCard rifa={rifa} />
                                </div>
                            </li>
                        ))}
                    </ul>
                )}

                {rifas.last_page > 1 && (
                    <nav aria-label="Paginação" className="mt-8 flex flex-wrap gap-2">
                        {rifas.links.map((link, i) =>
                            link.url ? (
                                <Link
                                    key={i}
                                    href={link.url}
                                    aria-current={link.active ? 'page' : undefined}
                                    className={`rounded border px-3 py-1 text-sm ${link.active ? 'bg-indigo-700 text-white' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ) : (
                                <span
                                    key={i}
                                    className="rounded border px-3 py-1 text-sm text-slate-400"
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ),
                        )}
                    </nav>
                )}
            </main>
        </>
    );
}
