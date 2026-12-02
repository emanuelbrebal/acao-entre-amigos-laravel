import { Link } from '@inertiajs/react';
import { CalendarDays, ImageOff } from 'lucide-react';

import Ticket, { NumeroBilhete } from '@/components/ui/ticket';
import { formatarData, formatarMoeda } from '@/lib/format';
import type { RifaResumo } from '@/types/rifa';

/** Barra de números livres: texto sempre presente; esgotada usa listras, não só cor. */
export function BarraLivres({ livres, total }: { livres: number; total: number }) {
    const esgotada = livres === 0;
    const vendidos = Math.max(0, total - livres);
    const pct = total > 0 ? Math.round((vendidos / total) * 100) : 0;

    return (
        <div>
            <div
                aria-hidden="true"
                className={`h-3 overflow-hidden rounded-pill border-2 border-grafite ${
                    esgotada ? 'listras' : 'bg-branco'
                }`}
            >
                {!esgotada && <div className="h-full bg-grafite" style={{ width: `${pct}%` }} />}
            </div>
            <p
                className={`mt-1.5 text-sm ${esgotada ? 'font-semibold text-erro' : 'text-tinta-suave'}`}
            >
                {esgotada ? (
                    'Esgotada'
                ) : (
                    <>
                        <strong className="font-semibold text-grafite">{livres}</strong> de {total}{' '}
                        números livres
                    </>
                )}
            </p>
        </div>
    );
}

export default function RifaCard({ rifa }: { rifa: RifaResumo }) {
    return (
        <Ticket canhoto={<NumeroBilhete numero={rifa.id} />} className="group h-full">
            <div className="flex h-full flex-col">
                <div className="relative m-2 mb-0 aspect-[16/10] overflow-hidden rounded-tile border-2 border-grafite bg-papel">
                    {rifa.imagem ? (
                        <img
                            src={rifa.imagem}
                            alt={`Prêmio: ${rifa.titulo}`}
                            loading="lazy"
                            className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                    ) : (
                        <div className="flex size-full flex-col items-center justify-center gap-1 text-tinta-suave">
                            <ImageOff aria-hidden="true" className="size-8" />
                            <span className="text-sm">Sem foto do prêmio</span>
                        </div>
                    )}
                    <p className="absolute top-2 left-2 rounded-pill border-2 border-grafite bg-accent px-3 py-1 text-sm font-bold text-grafite">
                        {formatarMoeda(rifa.preco)}
                        <span className="font-medium"> /número</span>
                    </p>
                </div>
                <div className="flex flex-1 flex-col gap-3 p-4">
                    <h2 className="font-display-wide text-xl leading-tight text-grafite">
                        {/* Link estendido: o card inteiro é clicável, o foco fica no título. */}
                        <Link
                            href={`/rifas/${rifa.id}`}
                            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:rounded-ticket focus-visible:after:outline-3 focus-visible:after:outline-azul focus-visible:after:-outline-offset-8"
                        >
                            {rifa.titulo}
                        </Link>
                    </h2>
                    <p className="flex items-center gap-1.5 text-sm text-tinta-suave">
                        <CalendarDays aria-hidden="true" className="size-4" />
                        Sorteio: {formatarData(rifa.data_sorteio)}
                    </p>
                    <div className="mt-auto">
                        <BarraLivres livres={rifa.livres} total={rifa.total} />
                    </div>
                </div>
            </div>
        </Ticket>
    );
}
