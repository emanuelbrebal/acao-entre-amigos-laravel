import { useState } from 'react';

import NumberGrid from '@/components/number-grid';
import { ButtonLink } from '@/components/ui/button';
import Ticket, { NumeroBilhete } from '@/components/ui/ticket';
import type { NumeroRifa } from '@/types/rifa';

import { LOGIN_COMPRADOR, LOGIN_ORGANIZADOR } from './constantes';

const VENDIDOS = new Set([3, 8, 11, 14, 19, 22, 27]);
const MEUS = new Set([6, 25]);
const NUMEROS: NumeroRifa[] = Array.from({ length: 30 }, (_, i) => {
    const numero = i + 1;
    return {
        numero,
        status: VENDIDOS.has(numero) ? 'vendido' : MEUS.has(numero) ? 'meu' : 'livre',
    };
});

/** Bilhete de demonstração: tocar num número livre "crava" o número no canhoto. */
function BilheteDemo() {
    const [cravado, setCravado] = useState<number | null>(null);
    const selecionados = new Set(cravado === null ? [] : [cravado]);

    return (
        <div className="relative [filter:drop-shadow(6px_6px_0_var(--color-grafite))]">
            <Ticket
                as="div"
                lateral
                canhoto={
                    cravado === null ? (
                        <p className="text-center text-sm leading-tight text-tinta-suave">
                            Seu
                            <br className="max-sm:hidden" /> palpite
                        </p>
                    ) : (
                        <NumeroBilhete numero={cravado} />
                    )
                }
            >
                <div className="relative flex flex-col gap-4 p-4 sm:p-5">
                    <div className="flex items-baseline justify-between gap-3">
                        <p className="font-display-wide text-xl text-grafite">Bicicleta aro 29</p>
                        <p className="text-sm whitespace-nowrap text-tinta-suave">
                            Sorteio em 20/12
                        </p>
                    </div>

                    <NumberGrid
                        numeros={NUMEROS}
                        selecionados={selecionados}
                        onToggle={(n) => setCravado((atual) => (atual === n ? null : n))}
                    />

                    <p aria-live="polite" className="min-h-6 text-sm text-tinta-suave">
                        {cravado === null
                            ? 'Toque no número que você acha que vai sair.'
                            : `Cravado! Agora é torcer pelo ${cravado} no sorteio.`}
                    </p>
                </div>
            </Ticket>
            {cravado !== null && (
                <p
                    key={cravado}
                    aria-hidden="true"
                    className="carimbo pointer-events-none absolute -top-5 right-4 z-10 rotate-[-7deg] rounded-tile border-[3px] border-grafite bg-accent px-3 py-1 font-display-wide text-2xl text-grafite sm:-top-7 sm:right-24 sm:text-3xl"
                >
                    Cravei o {cravado}!
                </p>
            )}
        </div>
    );
}

export default function Hero({ logado }: { logado: boolean }) {
    return (
        <div className="fundo-bilhete">
            <section
                aria-labelledby="titulo-hero"
                className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pt-32 pb-20 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-16 lg:pt-40 lg:pb-24"
            >
                <div className="flex flex-col items-start gap-6">
                    <h1
                        id="titulo-hero"
                        className="font-display-wide text-[clamp(3.25rem,8vw,6.5rem)] leading-[0.9] text-balance text-grafite"
                    >
                        Qual número vai sair?
                    </h1>
                    <p className="max-w-[34ch] text-lg leading-relaxed text-grafite sm:text-xl">
                        Escolha os seus na grade e crave. Se o sorteado for um deles, o prêmio é
                        seu.
                    </p>
                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        {logado ? (
                            <ButtonLink href="/rifas">Ver rifas</ButtonLink>
                        ) : (
                            <>
                                <ButtonLink href={LOGIN_ORGANIZADOR}>
                                    Entrar como instituição
                                </ButtonLink>
                                <ButtonLink href={LOGIN_COMPRADOR} variant="contorno">
                                    Entrar como comprador
                                </ButtonLink>
                            </>
                        )}
                    </div>
                    <p className="text-sm text-grafite">
                        Demonstração com dados fictícios. Nenhum pagamento é real.
                    </p>
                </div>

                <BilheteDemo />
            </section>
        </div>
    );
}
