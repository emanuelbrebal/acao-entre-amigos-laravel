import { REPO_URL } from './constantes';

export default function Rodape() {
    return (
        <footer className="mx-auto flex w-full max-w-6xl flex-col gap-2 border-t-2 border-grafite px-5 py-10 text-sm text-tinta-suave sm:px-8">
            <p>
                <strong className="font-display-wide text-base text-grafite">Cravei!</strong> é uma
                ação entre amigos digital, feita por Emanuel Brebal como projeto de portfólio. O
                código está no{' '}
                <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-azul-escuro underline underline-offset-4"
                >
                    GitHub
                </a>
                .
            </p>
            <p>
                Não é uma rifa real: nada é vendido, nenhum prêmio existe e nenhum dado deve ser
                verdadeiro.
            </p>
        </footer>
    );
}
