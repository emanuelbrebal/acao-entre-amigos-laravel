import type { NumeroRifa } from '@/types/rifa';

interface NumberGridProps {
    numeros: NumeroRifa[];
    selecionados: ReadonlySet<number>;
    onToggle: (numero: number) => void;
    desabilitada?: boolean;
}

const ESTILOS = {
    livre: 'border-slate-300 bg-white hover:border-indigo-600',
    selecionado: 'border-indigo-700 bg-indigo-700 text-white',
    vendido: 'cursor-not-allowed border-slate-200 bg-slate-200 text-slate-500 line-through',
    meu: 'cursor-not-allowed border-emerald-700 bg-emerald-100 text-emerald-900',
} as const;

/** A grade só reflete o estado vindo do servidor; quem decide disponibilidade é o banco. */
export default function NumberGrid({
    numeros,
    selecionados,
    onToggle,
    desabilitada = false,
}: NumberGridProps) {
    return (
        <div>
            <ul
                aria-label="Números da rifa"
                className="grid grid-cols-[repeat(auto-fill,minmax(3.25rem,1fr))] gap-2"
            >
                {numeros.map(({ numero, status }) => {
                    const escolhido = selecionados.has(numero);
                    const bloqueado = status !== 'livre';
                    const estilo = escolhido ? ESTILOS.selecionado : ESTILOS[status];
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
                                className={`h-11 w-full rounded-md border text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${estilo}`}
                            >
                                {numero}
                            </button>
                        </li>
                    );
                })}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-4 text-sm text-slate-700" aria-label="Legenda">
                <li>Livre</li>
                <li className="font-medium text-indigo-700">Selecionado</li>
                <li className="line-through">Vendido</li>
                <li className="text-emerald-800">Seu</li>
            </ul>
        </div>
    );
}
