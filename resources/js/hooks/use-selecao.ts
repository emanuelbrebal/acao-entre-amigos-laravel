import { useCallback, useState } from 'react';

/** Seleção de números com limite; usa Set (O(1) por operação). */
export function useSelecao(limite: number) {
    const [selecionados, setSelecionados] = useState<ReadonlySet<number>>(new Set());
    const [limiteAtingido, setLimiteAtingido] = useState(false);

    const alternar = useCallback(
        (numero: number) => {
            setSelecionados((atual) => {
                const proximo = new Set(atual);
                if (proximo.has(numero)) {
                    proximo.delete(numero);
                    setLimiteAtingido(false);
                } else if (proximo.size >= limite) {
                    setLimiteAtingido(true);
                } else {
                    proximo.add(numero);
                    setLimiteAtingido(false);
                }
                return proximo;
            });
        },
        [limite],
    );

    const limpar = useCallback(() => {
        setSelecionados(new Set());
        setLimiteAtingido(false);
    }, []);

    /** Mantém só os números que ainda satisfazem o predicado (ex.: continuam livres). */
    const manter = useCallback((predicado: (numero: number) => boolean) => {
        setSelecionados((atual) => {
            const proximo = new Set([...atual].filter(predicado));
            return proximo.size === atual.size ? atual : proximo;
        });
    }, []);

    return { selecionados, alternar, limpar, manter, limiteAtingido };
}
