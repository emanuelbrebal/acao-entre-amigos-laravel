import { CircleAlert, CircleCheck, Info, Ticket as TicketIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type Tom = 'erro' | 'sucesso' | 'info';

const TONS: Record<Tom, { classe: string; Icone: typeof Info }> = {
    erro: { classe: 'border-erro bg-erro-fundo text-erro', Icone: CircleAlert },
    sucesso: { classe: 'border-grafite bg-sucesso-fundo text-grafite', Icone: CircleCheck },
    info: { classe: 'border-grafite bg-branco text-grafite', Icone: Info },
};

/** Mensagem curta com ícone + borda: o tom nunca depende só da cor. */
export function Aviso({
    tom,
    children,
    role,
    className = '',
}: {
    tom: Tom;
    children: ReactNode;
    role?: 'alert' | 'status';
    className?: string;
}) {
    const { classe, Icone } = TONS[tom];
    return (
        <p
            role={role}
            className={`flex items-start gap-2 rounded-tile border-2 px-3 py-2 text-sm font-medium ${classe} ${className}`}
        >
            <Icone aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>{children}</span>
        </p>
    );
}

/** Estado vazio: bilhete tracejado com instrução clara e uma ação. */
export function EstadoVazio({
    titulo,
    instrucao,
    acao,
}: {
    titulo: string;
    instrucao: ReactNode;
    acao?: ReactNode;
}) {
    return (
        <div className="flex flex-col items-center gap-3 rounded-ticket border-2 border-dashed border-grafite/50 bg-branco px-6 py-12 text-center">
            <TicketIcon aria-hidden="true" className="size-10 text-tinta-suave" strokeWidth={1.5} />
            <h2 className="font-display-wide text-2xl text-grafite">{titulo}</h2>
            <p className="max-w-md text-tinta-suave">{instrucao}</p>
            {acao && <div className="mt-2">{acao}</div>}
        </div>
    );
}
