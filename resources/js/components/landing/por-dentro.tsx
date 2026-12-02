import { ButtonLink } from '@/components/ui/button';

import { ANTES_DEPOIS_URL, TESTE_URL } from './constantes';

export default function PorDentro() {
    return (
        <section
            id="por-dentro"
            aria-labelledby="titulo-por-dentro"
            className="mx-auto w-full max-w-[1120px] scroll-mt-24 px-6 py-20"
        >
            <div className="max-w-2xl">
                <h2 id="titulo-por-dentro" className="font-display-wide mb-6 text-4xl">
                    O que eu consertei
                </h2>
                <p className="mb-4 text-lg text-landing-muted">
                    Este foi meu primeiro projeto full stack. Nele, duas pessoas podiam comprar o
                    mesmo número ao mesmo tempo, e o sistema aceitava as duas.
                </p>
                <p className="mb-8 text-lg text-landing-muted">
                    Agora a compra roda em transação, o banco trava os números disputados e uma
                    chave única barra a duplicata. Um teste dispara compras simultâneas do mesmo
                    número e exige que só uma passe.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <ButtonLink
                        href={TESTE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-11"
                    >
                        Ver o teste
                    </ButtonLink>
                    <ButtonLink
                        href={ANTES_DEPOIS_URL}
                        variant="ghost"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-11"
                    >
                        Ler o antes e depois
                    </ButtonLink>
                </div>
            </div>
        </section>
    );
}
