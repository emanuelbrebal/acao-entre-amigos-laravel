import { ButtonLink } from '@/components/ui/button';

import { LOGIN_COMPRADOR, LOGIN_ORGANIZADOR } from './constantes';

export default function EntreSemCadastro({ logado }: { logado: boolean }) {
    if (logado) return null;

    return (
        <section
            id="entrar"
            aria-labelledby="titulo-entrar"
            className="mx-auto w-full max-w-[1120px] scroll-mt-24 px-6 py-20"
        >
            <h2 id="titulo-entrar" className="font-display-wide mb-10 text-4xl">
                Entre sem cadastro
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
                <div className="flex flex-col items-start gap-4 rounded-3xl border-2 border-landing-fg/15 p-6">
                    <p className="text-lg">
                        <strong className="font-semibold">Instituição.</strong>{' '}
                        <span className="text-landing-muted">
                            Crie uma campanha e acompanhe as vendas.
                        </span>
                    </p>
                    <ButtonLink href={LOGIN_ORGANIZADOR} className="min-h-11">
                        Entrar como instituição
                    </ButtonLink>
                </div>
                <div className="flex flex-col items-start gap-4 rounded-3xl border-2 border-landing-fg/15 p-6">
                    <p className="text-lg">
                        <strong className="font-semibold">Comprador.</strong>{' '}
                        <span className="text-landing-muted">
                            Escolha números e veja suas cotas.
                        </span>
                    </p>
                    <ButtonLink href={LOGIN_COMPRADOR} variant="ghost" className="min-h-11">
                        Entrar como comprador
                    </ButtonLink>
                </div>
            </div>
        </section>
    );
}
