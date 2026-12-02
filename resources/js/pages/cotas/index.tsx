import { Head, Link } from '@inertiajs/react';
import { CalendarDays, Check } from 'lucide-react';

import { EstadoVazio } from '@/components/ui/aviso';
import { ButtonLink } from '@/components/ui/button';
import Ticket, { NumeroBilhete } from '@/components/ui/ticket';
import AppLayout, { TituloPagina } from '@/layouts/app-layout';
import { formatarData } from '@/lib/format';
import type { CotasDaRifa } from '@/types/rifa';

function Grupo({ titulo, itens }: { titulo: string; itens: CotasDaRifa[] }) {
    if (itens.length === 0) return null;

    return (
        <section className="mt-8 first:mt-0">
            <h2 className="mb-4 font-display-wide text-2xl text-grafite">{titulo}</h2>
            <ul className="grid gap-5">
                {itens.map((c) => (
                    <li key={c.rifa_id}>
                        <Ticket
                            lateral
                            canhoto={<NumeroBilhete numero={c.rifa_id} />}
                            className={c.ativa ? '' : 'grayscale-[0.4]'}
                        >
                            <div className="flex flex-col gap-3 p-4">
                                <h3 className="font-display-wide text-xl leading-tight text-grafite">
                                    <Link
                                        href={`/rifas/${c.rifa_id}`}
                                        className="underline-offset-4 hover:underline"
                                    >
                                        {c.titulo}
                                    </Link>
                                </h3>
                                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-tinta-suave">
                                    <span className="inline-flex items-center gap-1.5">
                                        <CalendarDays aria-hidden="true" className="size-4" />
                                        Sorteio: {formatarData(c.data_sorteio)}
                                    </span>
                                    <span>
                                        {c.numeros.length} de {c.total} números
                                    </span>
                                    <span className="rounded-pill border-2 border-grafite px-2 py-0.5 font-semibold text-grafite">
                                        chance de {c.chance.toLocaleString('pt-BR')}%
                                    </span>
                                </p>
                                <div>
                                    <p className="sr-only">Seus números: {c.numeros.join(', ')}</p>
                                    <ul aria-hidden="true" className="flex flex-wrap gap-2">
                                        {c.numeros.map((n) => (
                                            <li
                                                key={n}
                                                className="numero-display relative inline-flex h-10 min-w-12 items-center justify-center rounded-tile border-2 border-grafite bg-accent pr-4 pl-3 text-lg text-grafite"
                                            >
                                                <Check
                                                    className="absolute top-0.5 right-0.5 size-3"
                                                    strokeWidth={3}
                                                />
                                                {n}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </Ticket>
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
        <AppLayout largura="estreita">
            <Head title="Minhas cotas" />
            <TituloPagina>Minhas cotas</TituloPagina>
            {vazio && (
                <EstadoVazio
                    titulo="Você ainda não comprou números"
                    instrucao="Escolha uma rifa, toque nos números que quiser e confirme. Eles aparecem aqui em lima."
                    acao={<ButtonLink href="/rifas">Ver rifas</ButtonLink>}
                />
            )}
            <Grupo titulo="Rifas ativas" itens={ativas} />
            <Grupo titulo="Rifas encerradas" itens={encerradas} />
        </AppLayout>
    );
}
