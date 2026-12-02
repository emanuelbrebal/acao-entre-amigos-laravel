import { Check, X } from 'lucide-react';

import type { EstadoNumero, NumeroRifa } from '@/types/rifa';

interface NumberGridProps {
    numeros: NumeroRifa[];
    selecionados: ReadonlySet<number>;
    onToggle: (numero: number) => void;
    desabilitada?: boolean;
}

type EstadoVisual = EstadoNumero | 'selecionado';

/**
 * Estados não dependem só de cor:
 * livre = branco com sombra dura · selecionado = azul "apertado" (sem sombra) + borda grossa
 * vendido = grafite, riscado + ✕ · meu = lima + ✓ (texto grafite).
 */
const ESTILOS: Record<EstadoVisual, string> = {
    livre: 'tile cursor-pointer border-grafite bg-branco text-grafite hover:bg-papel',
    selecionado:
        'tile cursor-pointer border-grafite bg-azul text-branco ring-2 ring-azul ring-offset-2 ring-offset-papel',
    vendido:
        'cursor-not-allowed border-grafite bg-grafite text-landing-muted line-through decoration-2',
    meu: 'cursor-not-allowed border-grafite bg-accent text-grafite',
};

function Marca({ estado }: { estado: EstadoVisual }) {
    const classe = 'absolute top-0.5 right-0.5 size-3.5';
    if (estado === 'vendido') return <X aria-hidden="true" className={classe} strokeWidth={3} />;
    if (estado === 'meu') return <Check aria-hidden="true" className={classe} strokeWidth={3} />;
    if (estado === 'selecionado')
        return <Check aria-hidden="true" className={classe} strokeWidth={3} />;
    return null;
}

/** Amostra usada na legenda (mesmo visual do tile, sem interação). */
function Amostra({ estado }: { estado: EstadoVisual }) {
    return (
        <span
            aria-hidden="true"
            className={`relative inline-flex size-7 items-center justify-center rounded-[7px] border-2 text-xs font-bold ${ESTILOS[estado].replace('tile ', '').replace(/ring\S*/g, '')}`}
        >
            <Marca estado={estado} />
        </span>
    );
}

/** A grade só reflete o estado vindo do servidor; quem decide disponibilidade é o banco. */
export default function NumberGrid({
    numeros,
    selecionados,
    onToggle,
    desabilitada = false,
}: NumberGridProps) {
    const digitos = String(numeros.length).length;

    return (
        <div>
            <ul
                aria-label="Números da rifa"
                className="grid grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] gap-2.5 sm:grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))]"
            >
                {numeros.map(({ numero, status }) => {
                    const escolhido = selecionados.has(numero);
                    const bloqueado = status !== 'livre';
                    const estado: EstadoVisual = escolhido ? 'selecionado' : status;
                    const rotulo =
                        status === 'vendido'
                            ? `Número ${numero}, vendido`
                            : status === 'meu'
                              ? `Número ${numero}, seu`
                              : `Número ${numero}`;

                    return (
                        <li key={numero}>
                            <button
                                type="button"
                                aria-label={rotulo}
                                aria-pressed={bloqueado ? undefined : escolhido}
                                disabled={bloqueado || desabilitada}
                                onClick={() => onToggle(numero)}
                                className={`numero-display relative flex h-12 w-full items-center justify-center rounded-tile border-2 text-lg tabular-nums select-none ${ESTILOS[estado]}`}
                            >
                                <Marca estado={estado} />
                                {String(numero).padStart(digitos, '0')}
                            </button>
                        </li>
                    );
                })}
            </ul>
            <ul
                className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-grafite"
                aria-label="Legenda"
            >
                <li className="flex items-center gap-2">
                    <Amostra estado="livre" /> Livre
                </li>
                <li className="flex items-center gap-2 font-semibold">
                    <Amostra estado="selecionado" /> Selecionado
                </li>
                <li className="flex items-center gap-2">
                    <Amostra estado="vendido" /> <span className="line-through">Vendido</span>
                </li>
                <li className="flex items-center gap-2">
                    <Amostra estado="meu" /> Seu
                </li>
            </ul>
        </div>
    );
}
