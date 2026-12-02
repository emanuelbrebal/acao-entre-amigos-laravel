import { FlaskConical, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';

import { NumeroBilhete } from '@/components/ui/ticket';
import { formatarMoeda } from '@/lib/format';

interface Props {
    numeros: number[];
    preco: number;
    processando: boolean;
    onConfirmar: () => void;
    onCancelar: () => void;
    /** Título da rifa, mostrado no resumo. */
    titulo?: string;
    /** Número do bilhete (id da rifa), mostrado no canhoto. */
    bilhete?: number;
}

export default function ConfirmarCompraModal({
    numeros,
    preco,
    processando,
    onConfirmar,
    onCancelar,
    titulo,
    bilhete,
}: Props) {
    const cancelar = useRef<HTMLButtonElement>(null);
    const dialogo = useRef<HTMLDivElement>(null);
    const reduzir = useReducedMotion();

    useEffect(() => {
        const anterior = document.activeElement as HTMLElement | null;
        cancelar.current?.focus();
        const aoTeclar = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && !processando) onCancelar();
            // Mantém o foco preso dentro do diálogo.
            if (e.key === 'Tab' && dialogo.current) {
                const focaveis = dialogo.current.querySelectorAll<HTMLElement>(
                    'button:not(:disabled), a[href]',
                );
                if (focaveis.length === 0) return;
                const primeiro = focaveis[0];
                const ultimo = focaveis[focaveis.length - 1];
                if (e.shiftKey && document.activeElement === primeiro) {
                    e.preventDefault();
                    ultimo.focus();
                } else if (!e.shiftKey && document.activeElement === ultimo) {
                    e.preventDefault();
                    primeiro.focus();
                }
            }
        };
        document.addEventListener('keydown', aoTeclar);
        return () => {
            document.removeEventListener('keydown', aoTeclar);
            anterior?.focus?.();
        };
    }, [onCancelar, processando]);

    const qtd = numeros.length;

    return (
        <div className="fixed inset-0 z-30 flex items-end justify-center sm:items-center sm:p-4">
            <motion.div
                aria-hidden="true"
                className="absolute inset-0 bg-grafite/70"
                initial={reduzir ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                onClick={() => !processando && onCancelar()}
            />
            <motion.div
                ref={dialogo}
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-confirmacao"
                className="relative max-h-[90vh] w-full overflow-y-auto rounded-t-ticket border-2 border-b-0 border-grafite bg-branco sm:max-w-md sm:rounded-ticket sm:border-b-2 sm:shadow-dura"
                initial={reduzir ? false : { y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 520, damping: 38 }}
            >
                <div className="flex items-start justify-between gap-3 border-b-2 border-dashed border-grafite/40 p-5">
                    <div className="min-w-0">
                        <h2
                            id="titulo-confirmacao"
                            className="font-display-wide text-2xl leading-none text-grafite"
                        >
                            Confirmar compra
                        </h2>
                        {titulo && <p className="mt-1 truncate text-tinta-suave">{titulo}</p>}
                    </div>
                    {bilhete !== undefined ? (
                        <NumeroBilhete numero={bilhete} />
                    ) : (
                        <X aria-hidden="true" className="size-5 text-tinta-suave" />
                    )}
                </div>

                <div className="flex flex-col gap-4 p-5">
                    <p className="flex items-center gap-2 self-start rounded-pill border-2 border-dashed border-grafite px-3 py-1 text-xs font-semibold text-grafite uppercase">
                        <FlaskConical aria-hidden="true" className="size-4" />
                        <span>Demonstração: nenhum pagamento é real.</span>
                    </p>

                    <div>
                        <p className="mb-2 text-xs font-semibold tracking-wide text-tinta-suave uppercase">
                            {qtd === 1 ? 'Seu número' : `Seus ${qtd} números`}
                        </p>
                        <ul aria-hidden="true" className="flex flex-wrap gap-2">
                            {numeros.map((n) => (
                                <li
                                    key={n}
                                    className="numero-display inline-flex h-10 min-w-10 items-center justify-center rounded-tile border-2 border-grafite bg-accent px-2 text-lg text-grafite"
                                >
                                    {n}
                                </li>
                            ))}
                        </ul>
                        <p className="sr-only">{numeros.join(', ')}</p>
                    </div>

                    <div className="rounded-tile border-2 border-grafite bg-papel p-3 text-sm">
                        <p className="text-tinta-suave">
                            {qtd} × {formatarMoeda(preco)}
                        </p>
                        <p className="mt-1 flex items-baseline justify-between gap-3 border-t-2 border-dashed border-grafite/30 pt-2">
                            <span className="font-semibold text-grafite">Total</span>
                            <strong className="numero-display text-2xl font-extrabold text-grafite">
                                {formatarMoeda(qtd * preco)}
                            </strong>
                        </p>
                    </div>
                </div>

                <div
                    className="flex flex-col-reverse gap-3 border-t-2 border-grafite p-5 sm:flex-row sm:justify-end"
                    style={{ paddingBottom: 'max(1.25rem, env(safe-area-inset-bottom))' }}
                >
                    <button
                        ref={cancelar}
                        type="button"
                        onClick={onCancelar}
                        disabled={processando}
                        className="botao-duro min-h-11 rounded-pill border-2 border-grafite bg-branco px-5 font-semibold text-grafite hover:bg-papel disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirmar}
                        disabled={processando}
                        className="botao-duro min-h-11 rounded-pill border-2 border-grafite bg-azul px-6 font-semibold text-branco hover:bg-azul-escuro disabled:cursor-wait disabled:opacity-70"
                    >
                        {processando ? 'Enviando...' : 'Confirmar compra'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
