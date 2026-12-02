import { Head, Link, router, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    CalendarDays,
    Eraser,
    Gift,
    ImageOff,
    LogIn,
    Ticket as TicketIcon,
    Users,
} from 'lucide-react';
import { type ReactNode, useEffect, useRef, useState } from 'react';

import ConfirmarCompraModal from '@/components/confirmar-compra-modal';
import { LOGIN_COMPRADOR } from '@/components/landing/constantes';
import NumberGrid from '@/components/number-grid';
import { BarraLivres } from '@/components/rifa-card';
import { Aviso } from '@/components/ui/aviso';
import { Button, ButtonLink } from '@/components/ui/button';
import Ticket, { NumeroBilhete } from '@/components/ui/ticket';
import { useSelecao } from '@/hooks/use-selecao';
import AppLayout from '@/layouts/app-layout';
import { formatarData, formatarMoeda } from '@/lib/format';
import type { SharedData } from '@/types';
import type { NumeroRifa, RifaDetalhe } from '@/types/rifa';

interface ShowProps {
    rifa: RifaDetalhe;
    numeros: NumeroRifa[];
    limite: number;
    pode_comprar: boolean;
}

export default function RifaShow({ rifa, numeros, limite, pode_comprar }: ShowProps) {
    const { flash, errors } = usePage<SharedData & { errors: Record<string, string> }>().props;
    const { selecionados, alternar, limpar, manter, limiteAtingido } = useSelecao(limite);
    const [confirmando, setConfirmando] = useState(false);
    const [processando, setProcessando] = useState(false);
    const enviando = useRef(false); // trava duplo clique antes do re-render

    // Após um conflito o servidor devolve a grade atualizada: preserva só o que ainda está livre.
    useEffect(() => {
        const livres = new Set(numeros.filter((n) => n.status === 'livre').map((n) => n.numero));
        manter((n) => livres.has(n));
    }, [numeros, manter]);

    const confirmar = () => {
        if (enviando.current) return;
        enviando.current = true;
        setProcessando(true);
        router.post(
            `/rifas/${rifa.id}/comprar`,
            { numeros: [...selecionados].sort((a, b) => a - b) },
            {
                preserveScroll: true,
                onSuccess: () => limpar(),
                onFinish: () => {
                    enviando.current = false;
                    setProcessando(false);
                    setConfirmando(false);
                },
            },
        );
    };
    const total = selecionados.size * rifa.preco;
    const livres = numeros.filter((n) => n.status === 'livre').length;
    const qtd = selecionados.size;

    const barra = (
        <div className="superficie-escura fixed inset-x-0 bottom-0 z-20 border-t-2 border-grafite bg-grafite text-papel shadow-[0_-2px_0_var(--color-grafite)]">
            <div
                className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-3 sm:px-6"
                style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
            >
                <div aria-live="polite" aria-atomic="true" className="flex flex-col gap-2">
                    {limiteAtingido && (
                        <p role="alert" className="text-sm font-semibold text-accent">
                            Limite de {limite} números por compra atingido.
                        </p>
                    )}
                    {errors.compra && (
                        <Aviso tom="erro" role="alert">
                            {errors.compra}
                            {flash.numeros_indisponiveis.length > 0 &&
                                ` (vendidas: ${flash.numeros_indisponiveis.join(', ')})`}
                        </Aviso>
                    )}
                    {flash.success && (
                        <Aviso tom="sucesso" role="status">
                            {flash.success}{' '}
                            <Link href="/minhas-cotas" className="underline underline-offset-2">
                                Ver minhas cotas
                            </Link>
                        </Aviso>
                    )}
                    <div className="flex items-center justify-between gap-3">
                        <p className="flex items-baseline gap-1.5 leading-tight whitespace-nowrap">
                            <span className="numero-display text-2xl text-accent">{qtd}</span>
                            <span className="sr-only text-sm text-landing-muted sm:not-sr-only">
                                {qtd === 1 ? 'número' : 'números'} ·
                            </span>
                            <span aria-hidden="true" className="text-landing-muted sm:hidden">
                                ·
                            </span>
                            <strong className="numero-display text-xl">
                                {formatarMoeda(total)}
                            </strong>
                        </p>
                        {pode_comprar ? (
                            <div className="flex items-center gap-2">
                                {qtd > 0 && (
                                    <Button
                                        variant="ghost"
                                        onClick={limpar}
                                        aria-label="Limpar seleção"
                                        className="px-3 text-sm sm:px-4"
                                    >
                                        <Eraser aria-hidden="true" className="size-4" />
                                        <span className="hidden sm:inline">Limpar</span>
                                    </Button>
                                )}
                                <Button
                                    disabled={qtd === 0}
                                    onClick={() => setConfirmando(true)}
                                    className="px-4 sm:px-6"
                                >
                                    <TicketIcon aria-hidden="true" className="size-5" />
                                    Comprar
                                </Button>
                            </div>
                        ) : (
                            <ButtonLink href={LOGIN_COMPRADOR} className="px-5 text-sm">
                                <LogIn aria-hidden="true" className="size-4" />
                                Entrar para comprar
                            </ButtonLink>
                        )}
                    </div>
                    {!pode_comprar && (
                        <p className="text-sm text-landing-muted">
                            Para comprar, entre como comprador.
                        </p>
                    )}
                </div>
            </div>
        </div>
    );

    return (
        <AppLayout largura="media" rodapeFixo={barra}>
            <Head title={rifa.titulo} />
            <Link
                href="/rifas"
                className="botao-duro mb-4 inline-flex min-h-11 items-center gap-2 rounded-pill border-2 border-grafite bg-branco px-4 text-sm font-semibold text-grafite"
            >
                <ArrowLeft aria-hidden="true" className="size-4" />
                Todas as rifas
            </Link>

            <Ticket
                as="section"
                lateral
                aria-labelledby="titulo-rifa"
                canhoto={<NumeroBilhete numero={rifa.id} />}
            >
                <div className="grid gap-5 p-3 md:grid-cols-[minmax(0,22rem)_1fr] md:p-4">
                    <div className="aspect-[4/3] overflow-hidden rounded-tile border-2 border-grafite bg-papel">
                        {rifa.imagem ? (
                            <img
                                src={rifa.imagem}
                                alt={`Prêmio: ${rifa.premiacao}`}
                                className="size-full object-cover"
                            />
                        ) : (
                            <div className="flex size-full flex-col items-center justify-center gap-1 text-tinta-suave">
                                <ImageOff aria-hidden="true" className="size-8" />
                                <span className="text-sm">Sem foto do prêmio</span>
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col gap-4 px-1 pb-2">
                        <h1
                            id="titulo-rifa"
                            className="font-display-wide text-3xl leading-none text-grafite sm:text-4xl"
                        >
                            {rifa.titulo}
                        </h1>
                        {!rifa.ativado && (
                            <Aviso tom="info" role="status">
                                Esta rifa está desativada e só você, organizador, a vê.
                            </Aviso>
                        )}
                        <p className="self-start rounded-pill border-2 border-grafite bg-accent px-3 py-1 font-bold text-grafite">
                            {formatarMoeda(rifa.preco)}
                            <span className="font-medium"> por número</span>
                        </p>
                        <dl className="grid gap-3 text-sm sm:grid-cols-2">
                            <Dado icone={<Gift className="size-4" />} termo="Prêmio">
                                {rifa.premiacao}
                            </Dado>
                            <Dado icone={<CalendarDays className="size-4" />} termo="Sorteio">
                                {formatarData(rifa.data_sorteio)}
                                {rifa.hora_sorteio ? ` às ${rifa.hora_sorteio}` : ''}
                            </Dado>
                            <Dado icone={<Users className="size-4" />} termo="Organizador">
                                {rifa.organizador}
                            </Dado>
                        </dl>
                        <BarraLivres livres={livres} total={rifa.total} />
                    </div>
                </div>
            </Ticket>

            <section aria-labelledby="escolha" className="mt-10">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h2 id="escolha" className="font-display-wide text-2xl text-grafite">
                        Escolha seus números
                    </h2>
                    <p className="text-sm text-tinta-suave">Até {limite} números por compra.</p>
                </div>
                {livres === 0 && (
                    <Aviso tom="info" className="mb-4">
                        Todos os números já foram vendidos. Veja outras rifas na lista.
                    </Aviso>
                )}
                <NumberGrid numeros={numeros} selecionados={selecionados} onToggle={alternar} />
            </section>

            {confirmando && (
                <ConfirmarCompraModal
                    numeros={[...selecionados].sort((a, b) => a - b)}
                    preco={rifa.preco}
                    titulo={rifa.titulo}
                    bilhete={rifa.id}
                    processando={processando}
                    onConfirmar={confirmar}
                    onCancelar={() => setConfirmando(false)}
                />
            )}
        </AppLayout>
    );
}

function Dado({
    icone,
    termo,
    children,
}: {
    icone: ReactNode;
    termo: string;
    children: ReactNode;
}) {
    return (
        <div className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-0.5 text-tinta-suave">
                {icone}
            </span>
            <div>
                <dt className="text-xs font-semibold tracking-wide text-tinta-suave uppercase">
                    {termo}
                </dt>
                <dd className="font-medium text-grafite">{children}</dd>
            </div>
        </div>
    );
}
