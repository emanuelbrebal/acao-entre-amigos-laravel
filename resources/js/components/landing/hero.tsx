import { ButtonLink } from '@/components/ui/button';
import DotsBackground from '@/components/ui/dots-background';

import { LOGIN_COMPRADOR, LOGIN_ORGANIZADOR } from './constantes';

export default function Hero({ logado }: { logado: boolean }) {
    return (
        <section
            aria-labelledby="titulo-hero"
            className="relative flex min-h-screen items-center justify-center px-6 py-32"
        >
            <DotsBackground />
            <div className="relative flex w-full max-w-3xl flex-col items-center gap-8 text-center">
                <p className="rounded-full border-2 border-accent/40 px-4 py-2 text-sm text-landing-fg">
                    Demonstração · dados fictícios
                </p>
                <h1
                    id="titulo-hero"
                    className="font-display-wide text-6xl leading-none sm:text-8xl"
                >
                    Cravei<span className="text-accent">!</span>
                </h1>
                <p className="font-display-wide -mt-4 text-xl text-landing-fg sm:text-2xl">
                    Ação entre amigos, do jeito digital.
                </p>
                <p className="max-w-xl text-lg text-landing-muted">
                    Instituições criam a campanha. Compradores escolhem os números. Cada número tem
                    um dono só.
                </p>
                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                    {logado ? (
                        <ButtonLink href="/rifas" className="min-h-11">
                            Ver rifas
                        </ButtonLink>
                    ) : (
                        <>
                            <ButtonLink href={LOGIN_ORGANIZADOR} className="min-h-11">
                                Entrar como instituição
                            </ButtonLink>
                            <ButtonLink href={LOGIN_COMPRADOR} variant="ghost" className="min-h-11">
                                Entrar como comprador
                            </ButtonLink>
                        </>
                    )}
                </div>
                <p className="text-sm text-landing-muted">
                    Nenhum pagamento é real. Tudo aqui é demonstração.
                </p>
            </div>
        </section>
    );
}
