import { Head, Link } from '@inertiajs/react';

import RifaCard from '@/components/rifa-card';
import { EstadoVazio } from '@/components/ui/aviso';
import { ButtonLink } from '@/components/ui/button';
import AppLayout, { TituloPagina } from '@/layouts/app-layout';
import type { Paginado, RifaResumo } from '@/types/rifa';

export default function RifasIndex({ rifas }: { rifas: Paginado<RifaResumo> }) {
    return (
        <AppLayout>
            <Head title="Rifas" />
            <TituloPagina>Rifas ativas</TituloPagina>

            {rifas.data.length === 0 ? (
                <EstadoVazio
                    titulo="Nenhuma rifa ativa agora"
                    instrucao="Quando uma instituição publicar uma rifa, ela aparece aqui. Volte em breve ou explore como o app funciona."
                    acao={
                        <ButtonLink href="/#como-funciona" variant="contorno">
                            Ver como funciona
                        </ButtonLink>
                    }
                />
            ) : (
                <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {rifas.data.map((rifa) => (
                        <li key={rifa.id} className="relative">
                            <RifaCard rifa={rifa} />
                        </li>
                    ))}
                </ul>
            )}

            {rifas.last_page > 1 && (
                <nav aria-label="Paginação" className="mt-10 flex flex-wrap justify-center gap-2">
                    {rifas.links.map((link, i) =>
                        link.url ? (
                            <Link
                                key={i}
                                href={link.url}
                                aria-current={link.active ? 'page' : undefined}
                                className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-tile border-2 border-grafite px-3 text-sm font-semibold ${
                                    link.active
                                        ? 'bg-grafite text-papel'
                                        : 'botao-duro bg-branco text-grafite hover:bg-papel'
                                }`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ) : (
                            <span
                                key={i}
                                aria-disabled="true"
                                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-tile border-2 border-linha px-3 text-sm text-tinta-suave"
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ),
                    )}
                </nav>
            )}
        </AppLayout>
    );
}
