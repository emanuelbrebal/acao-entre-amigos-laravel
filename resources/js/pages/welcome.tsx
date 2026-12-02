import { Head, usePage } from '@inertiajs/react';

import ComoFunciona from '@/components/landing/como-funciona';
import EntreSemCadastro from '@/components/landing/entre-sem-cadastro';
import Hero from '@/components/landing/hero';
import PorDentro from '@/components/landing/por-dentro';
import Rodape from '@/components/landing/rodape';
import Nav from '@/components/ui/nav';
import type { SharedData } from '@/types';

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const logado = auth.user !== null;

    return (
        <div className="min-h-screen overflow-x-clip bg-papel text-tinta">
            <Head title="Início" />
            <a
                href="#conteudo"
                className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-30 focus:rounded-full focus:border-2 focus:border-grafite focus:bg-accent focus:px-4 focus:py-2 focus:text-grafite"
            >
                Pular para o conteúdo
            </a>
            <Nav user={auth.user} />
            <main id="conteudo">
                <Hero logado={logado} />
                <ComoFunciona />
                <PorDentro />
                <EntreSemCadastro logado={logado} />
            </main>
            <Rodape />
        </div>
    );
}
