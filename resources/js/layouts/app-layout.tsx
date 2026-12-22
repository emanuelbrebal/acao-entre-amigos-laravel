import { usePage } from '@inertiajs/react';
import { FlaskConical } from 'lucide-react';
import type { ReactNode } from 'react';

import Nav from '@/components/ui/nav';
import type { SharedData } from '@/types';

interface AppLayoutProps {
    children: ReactNode;
    /** Espaço extra no fim da página (ex.: barra fixa de compra). */
    rodapeFixo?: ReactNode;
    largura?: 'estreita' | 'media' | 'larga';
}

const LARGURAS = {
    estreita: 'max-w-3xl',
    media: 'max-w-5xl',
    larga: 'max-w-6xl',
} as const;

/** Casca das telas internas: nav de vidro (mesma da landing), aviso de demonstração e conteúdo em papel. */
export default function AppLayout({ children, rodapeFixo, largura = 'larga' }: AppLayoutProps) {
    const { auth } = usePage<SharedData>().props;

    return (
        <div className="min-h-screen overflow-x-clip bg-papel text-tinta">
            <a
                href="#conteudo"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-40 focus:rounded-full focus:border-2 focus:border-grafite focus:bg-accent focus:px-4 focus:py-2 focus:text-grafite"
            >
                Pular para o conteúdo
            </a>
            <div className="superficie-escura bg-grafite pb-14 sm:pb-16">
                <Nav user={auth.user} />
                <p className="flex items-center justify-center gap-2 px-4 pt-24 text-center text-xs font-medium text-nevoa sm:text-sm">
                    <FlaskConical aria-hidden="true" className="size-4 shrink-0" />
                    Demonstração · nenhum pagamento é real
                </p>
            </div>
            <main
                id="conteudo"
                className={`mx-auto -mt-10 w-full ${LARGURAS[largura]} px-4 pb-16 sm:-mt-12 sm:px-6 ${
                    rodapeFixo ? 'pb-36' : ''
                }`}
            >
                {children}
            </main>
            {rodapeFixo}
        </div>
    );
}

/** Título de página: Archivo largo, sobre a faixa escura. */
export function TituloPagina({ children, acao }: { children: ReactNode; acao?: ReactNode }) {
    return (
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h1 className="font-display-wide rounded-ticket border-2 border-grafite bg-branco px-4 py-2 text-3xl leading-none text-grafite shadow-dura sm:text-4xl">
                {children}
            </h1>
            {acao}
        </div>
    );
}
