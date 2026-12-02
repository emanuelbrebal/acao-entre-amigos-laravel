import { Head, Link, router, usePage } from '@inertiajs/react';

import { formatarMoeda } from '@/lib/format';
import type { SharedData } from '@/types';
import type { MinhaRifa } from '@/types/rifa';

export default function MinhasRifas({
    rifas,
    total_arrecadado,
}: {
    rifas: MinhaRifa[];
    total_arrecadado: number;
}) {
    const { flash } = usePage<SharedData>().props;

    const alternar = (r: MinhaRifa) =>
        router.patch(
            `/rifas/${r.id}/${r.ativa ? 'desativar' : 'ativar'}`,
            {},
            { preserveScroll: true },
        );

    return (
        <>
            <Head title="Minhas rifas" />
            <main className="mx-auto max-w-4xl px-6 py-10">
                <div className="flex items-center justify-between">
                    <h1 className="text-3xl font-bold">Minhas rifas</h1>
                    <Link
                        href="/rifas/criar"
                        className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white"
                    >
                        Criar rifa
                    </Link>
                </div>
                <p className="mt-1 text-sm text-amber-900">
                    Demonstração: o arrecadado é fictício (vendidos × preço).
                </p>
                {flash.success && (
                    <p
                        role="status"
                        className="mt-3 rounded bg-emerald-50 p-2 text-sm text-emerald-900"
                    >
                        {flash.success}
                    </p>
                )}
                <p className="mt-4">
                    Total arrecadado (fictício): <strong>{formatarMoeda(total_arrecadado)}</strong>
                </p>
                {rifas.length === 0 ? (
                    <p className="mt-6 text-slate-600">Você ainda não criou rifas.</p>
                ) : (
                    <table className="mt-6 w-full text-left text-sm">
                        <caption className="sr-only">Suas rifas</caption>
                        <thead>
                            <tr className="border-b">
                                <th scope="col" className="py-2">
                                    Rifa
                                </th>
                                <th scope="col">Vendidos</th>
                                <th scope="col">Arrecadado</th>
                                <th scope="col">Situação</th>
                                <th scope="col">
                                    <span className="sr-only">Ações</span>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rifas.map((r) => (
                                <tr key={r.id} className="border-b">
                                    <th scope="row" className="py-2 font-medium">
                                        <Link href={`/rifas/${r.id}`} className="hover:underline">
                                            {r.titulo}
                                        </Link>
                                    </th>
                                    <td>
                                        {r.vendidos}/{r.total}
                                    </td>
                                    <td>{formatarMoeda(r.arrecadado)}</td>
                                    <td>{r.ativa ? 'Ativa' : 'Desativada'}</td>
                                    <td>
                                        <button
                                            type="button"
                                            onClick={() => alternar(r)}
                                            className="text-indigo-700 underline"
                                        >
                                            {r.ativa ? 'Desativar' : 'Ativar'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </main>
        </>
    );
}
