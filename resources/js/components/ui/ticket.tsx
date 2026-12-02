import type { ReactNode } from 'react';

interface TicketProps {
    /** Conteúdo do corpo do bilhete. */
    children: ReactNode;
    /** Conteúdo do canhoto (normalmente o número do bilhete). */
    canhoto: ReactNode;
    /** Em telas ≥ 640px o canhoto vai para a direita; abaixo disso fica embaixo. */
    lateral?: boolean;
    className?: string;
    as?: 'article' | 'div' | 'section';
    'aria-labelledby'?: string;
}

/**
 * Bilhete de rifa: borda de 2px, picote (meias-luas) recortado com máscara CSS
 * e canhoto separado por linha tracejada. Ver `.ticket` em app.css.
 */
export default function Ticket({
    children,
    canhoto,
    lateral = false,
    className = '',
    as: Tag = 'article',
    ...rest
}: TicketProps) {
    return (
        <Tag className={`ticket ${lateral ? 'ticket-lateral' : ''} ${className}`.trim()} {...rest}>
            <div
                className={`ticket-miolo flex flex-col ${lateral ? 'sm:flex-row' : ''}`.trim()}
            >
                <div className="min-w-0 flex-1">{children}</div>
                <div
                    className={`flex h-[calc(3.5rem-2px)] shrink-0 items-center justify-center gap-2 border-t-2 border-dashed border-grafite/40 px-4 ${
                        lateral
                            ? 'sm:h-auto sm:w-[calc(5.5rem-2px)] sm:flex-col sm:border-t-0 sm:border-l-2 sm:px-0'
                            : ''
                    }`}
                >
                    {canhoto}
                </div>
            </div>
        </Tag>
    );
}

/** Número do bilhete no canhoto, ex.: "Nº 007". */
export function NumeroBilhete({ numero, escuro = false }: { numero: number; escuro?: boolean }) {
    return (
        <p className={`text-center leading-none ${escuro ? 'text-papel' : 'text-grafite'}`}>
            <span className="mr-1 text-xs font-semibold tracking-widest uppercase sm:mr-0 sm:block">
                Nº
            </span>
            <span className="numero-display text-2xl">{String(numero).padStart(3, '0')}</span>
        </p>
    );
}
