import { Head, Link, router, usePage } from '@inertiajs/react';
import { Eye, EyeOff, Plus } from 'lucide-react';

import { BarraLivres } from '@/components/rifa-card';
import { Aviso, EstadoVazio } from '@/components/ui/aviso';
import { ButtonLink } from '@/components/ui/button';
import Ticket, { NumeroBilhete } from '@/components/ui/ticket';
import AppLayout, { TituloPagina } from '@/layouts/app-layout';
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

    const criar = (
        <ButtonLink href="/rifas/criar">
            <Plus aria-hidden="true" className="size-5" />
            Criar rifa
        </ButtonLink>
    );

    return (
        <AppLayout largura="media">
            <Head title="Minhas rifas" />
            <TituloPagina acao={rifas.length > 0 ? criar : undefined}>Minhas rifas</TituloPagina>

            {flash.success && (
                <Aviso tom="sucesso" role="status" className="mb-4">
                    {flash.success}
                </Aviso>
            )}

            <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-ticket border-2 border-grafite bg-grafite px-5 py-4 text-papel shadow-dura">
                <p className="text-sm text-landing-muted">Total arrecadado (fictício)</p>
                <p className="numero-display text-3xl text-accent">
                    {formatarMoeda(total_arrecadado)}
                </p>
                <p className="w-full text-xs text-musgo">
                    Demonstração: o arrecadado é fictício (vendidos × preço).
                </p>
            </div>

            {rifas.length === 0 ? (
                <EstadoVazio
                    titulo="Você ainda não criou rifas"
                    instrucao="Crie a primeira: informe o prêmio, o preço por número e a quantidade. Os números são gerados na hora."
                    acao={criar}
                />
            ) : (
                <ul className="grid gap-5">
                    {rifas.map((r) => {
                        const livres = r.total - r.vendidos;
                        return (
                            <li key={r.id}>
                                <Ticket
                                    lateral
                                    canhoto={<NumeroBilhete numero={r.id} />}
                                    className={r.ativa ? '' : 'opacity-90'}
                                >
                                    <div className="grid gap-4 p-4 md:grid-cols-[1fr_auto] md:items-center">
                                        <div className="flex flex-col gap-3">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h2 className="font-display-wide text-xl leading-tight text-grafite">
                                                    <Link
                                                        href={`/rifas/${r.id}`}
                                                        className="underline-offset-4 hover:underline"
                                                    >
                                                        {r.titulo}
                                                    </Link>
                                                </h2>
                                                <span
                                                    className={`inline-flex items-center gap-1 rounded-pill border-2 px-2.5 py-0.5 text-xs font-bold ${
                                                        r.ativa
                                                            ? 'border-grafite bg-accent text-grafite'
                                                            : 'border-dashed border-grafite bg-branco text-tinta-suave'
                                                    }`}
                                                >
                                                    {r.ativa ? (
                                                        <Eye
                                                            aria-hidden="true"
                                                            className="size-3.5"
                                                        />
                                                    ) : (
                                                        <EyeOff
                                                            aria-hidden="true"
                                                            className="size-3.5"
                                                        />
                                                    )}
                                                    {r.ativa ? 'Ativa' : 'Desativada'}
                                                </span>
                                            </div>
                                            <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                                                <div className="flex gap-1">
                                                    <dt className="text-tinta-suave">Vendidos</dt>
                                                    <dd className="font-semibold text-grafite">
                                                        {r.vendidos}/{r.total}
                                                    </dd>
                                                </div>
                                                <div className="flex gap-1">
                                                    <dt className="text-tinta-suave">Preço</dt>
                                                    <dd className="font-semibold text-grafite">
                                                        {formatarMoeda(r.preco)}
                                                    </dd>
                                                </div>
                                                <div className="flex gap-1">
                                                    <dt className="text-tinta-suave">Arrecadado</dt>
                                                    <dd className="font-semibold text-grafite">
                                                        {formatarMoeda(r.arrecadado)}
                                                    </dd>
                                                </div>
                                            </dl>
                                            <BarraLivres livres={livres} total={r.total} />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => alternar(r)}
                                            className="botao-duro inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border-2 border-grafite bg-branco px-5 text-sm font-semibold text-grafite hover:bg-papel"
                                        >
                                            {r.ativa ? 'Desativar' : 'Ativar'}
                                            <span className="sr-only"> {r.titulo}</span>
                                        </button>
                                    </div>
                                </Ticket>
                            </li>
                        );
                    })}
                </ul>
            )}
        </AppLayout>
    );
}
