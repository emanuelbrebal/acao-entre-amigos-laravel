import { Link } from '@inertiajs/react';

import { formatarData, formatarMoeda } from '@/lib/format';
import type { RifaResumo } from '@/types/rifa';

export default function RifaCard({ rifa }: { rifa: RifaResumo }) {
    const esgotada = rifa.livres === 0;

    return (
        <article className="flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            {rifa.imagem ? (
                <img
                    src={rifa.imagem}
                    alt={`Prêmio: ${rifa.titulo}`}
                    loading="lazy"
                    className="h-40 w-full object-cover"
                />
            ) : (
                <div className="h-40 w-full bg-slate-100" aria-hidden="true" />
            )}
            <div className="flex flex-1 flex-col gap-2 p-4">
                <h2 className="text-lg font-semibold">
                    <Link href={`/rifas/${rifa.id}`} className="hover:underline">
                        {rifa.titulo}
                    </Link>
                </h2>
                <p className="text-slate-700">{formatarMoeda(rifa.preco)} por número</p>
                <p className="text-sm text-slate-600">Sorteio: {formatarData(rifa.data_sorteio)}</p>
                <p
                    className={`text-sm ${esgotada ? 'font-medium text-red-700' : 'text-slate-600'}`}
                >
                    {esgotada ? 'Esgotada' : `${rifa.livres} de ${rifa.total} números livres`}
                </p>
            </div>
        </article>
    );
}
