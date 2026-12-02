import { useEffect, useRef } from 'react';

import { formatarMoeda } from '@/lib/format';

interface Props {
    numeros: number[];
    preco: number;
    processando: boolean;
    onConfirmar: () => void;
    onCancelar: () => void;
}

export default function ConfirmarCompraModal({
    numeros,
    preco,
    processando,
    onConfirmar,
    onCancelar,
}: Props) {
    const cancelar = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        cancelar.current?.focus();
        const aoTeclar = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && !processando) onCancelar();
        };
        document.addEventListener('keydown', aoTeclar);
        return () => document.removeEventListener('keydown', aoTeclar);
    }, [onCancelar, processando]);

    return (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-black/50 p-4">
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="titulo-confirmacao"
                className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl"
            >
                <h2 id="titulo-confirmacao" className="text-xl font-semibold">
                    Confirmar compra
                </h2>
                <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
                    Demonstração: nenhum pagamento é real.
                </p>
                <p className="mt-4">
                    Números: <strong>{numeros.join(', ')}</strong>
                </p>
                <p className="mt-1">
                    Total: <strong>{formatarMoeda(numeros.length * preco)}</strong>
                </p>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        ref={cancelar}
                        type="button"
                        onClick={onCancelar}
                        disabled={processando}
                        className="rounded-md border border-slate-300 px-4 py-2 disabled:opacity-50"
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={onConfirmar}
                        disabled={processando}
                        className="rounded-md bg-indigo-700 px-4 py-2 font-medium text-white disabled:opacity-60"
                    >
                        {processando ? 'Enviando...' : 'Confirmar compra'}
                    </button>
                </div>
            </div>
        </div>
    );
}
