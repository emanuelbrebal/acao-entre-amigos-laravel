import { Check, X } from 'lucide-react';

import { ButtonLink } from '@/components/ui/button';

import { ANTES_DEPOIS_URL, TESTE_URL } from './constantes';

const tentativas = [
    { quem: 'Ana', hora: '20:14:07.312', passou: true, resultado: 'comprou o 17' },
    { quem: 'Bruno', hora: '20:14:07.314', passou: false, resultado: 'barrado: o 17 já tem dono' },
];

/** Única faixa escura da página: o problema que o projeto resolve, mostrado como fato. */
export default function PorDentro() {
    return (
        <section
            id="por-dentro"
            aria-labelledby="titulo-por-dentro"
            className="superficie-escura fundo-microimpressao scroll-mt-28 bg-grafite text-papel"
        >
            <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:items-center lg:py-28">
                <div className="flex flex-col items-start gap-5">
                    <h2
                        id="titulo-por-dentro"
                        className="font-display-wide text-4xl leading-[0.95] sm:text-5xl"
                    >
                        Duas pessoas, o mesmo número, ao mesmo tempo.
                    </h2>
                    <p className="max-w-[52ch] text-lg leading-relaxed text-nevoa">
                        Este foi meu primeiro projeto full stack, e nele as duas compras passavam.
                        Agora a compra roda numa transação, o banco trava os números disputados e
                        uma chave única barra a duplicata.
                    </p>
                    <p className="max-w-[52ch] text-lg leading-relaxed text-nevoa">
                        Um teste automatizado dispara compras simultâneas do mesmo número e só
                        aceita o resultado se apenas uma passar.
                    </p>
                    <div className="mt-2 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        <ButtonLink href={TESTE_URL} target="_blank" rel="noopener noreferrer">
                            Ver o teste
                        </ButtonLink>
                        <ButtonLink
                            href={ANTES_DEPOIS_URL}
                            variant="ghost"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Ler o antes e depois
                        </ButtonLink>
                    </div>
                </div>

                <figure className="flex flex-col gap-3">
                    <ul className="flex flex-col gap-3">
                        {tentativas.map((t) => (
                            <li
                                key={t.quem}
                                className={`flex items-center gap-4 rounded-ticket border-2 p-4 ${
                                    t.passou
                                        ? 'border-papel bg-papel text-grafite'
                                        : 'border-dashed border-nevoa text-papel'
                                }`}
                            >
                                <span
                                    className={`numero-display flex size-14 shrink-0 items-center justify-center rounded-tile border-2 text-2xl ${
                                        t.passou
                                            ? 'border-grafite bg-meu text-grafite'
                                            : 'border-nevoa text-nevoa line-through decoration-2'
                                    }`}
                                >
                                    17
                                </span>
                                <div className="min-w-0 flex-1">
                                    <p className="text-lg font-semibold">{t.quem}</p>
                                    <p className={t.passou ? 'text-tinta-suave' : 'text-nevoa'}>
                                        {t.resultado}
                                    </p>
                                    <p
                                        className={`text-sm tabular-nums ${t.passou ? 'text-tinta-suave' : 'text-nevoa'}`}
                                    >
                                        às {t.hora}
                                    </p>
                                </div>
                                {t.passou ? (
                                    <Check
                                        aria-label="Aceita"
                                        className="size-7 shrink-0"
                                        strokeWidth={3}
                                    />
                                ) : (
                                    <X
                                        aria-label="Recusada"
                                        className="size-7 shrink-0"
                                        strokeWidth={3}
                                    />
                                )}
                            </li>
                        ))}
                    </ul>
                    <figcaption className="text-sm text-nevoa">
                        Duas compras do número 17 com 2 milissegundos de diferença.
                    </figcaption>
                </figure>
            </div>
        </section>
    );
}
