import { REPO_URL } from './constantes';

export default function Rodape() {
    return (
        <footer className="mx-auto w-full max-w-[1120px] border-t-2 border-landing-fg/15 px-6 py-10 text-sm text-landing-muted">
            <p className="mb-2">
                Cravei! · ação entre amigos digital · projeto de portfólio de Emanuel Brebal ·{' '}
                <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-landing-fg underline underline-offset-4 hover:text-accent"
                >
                    GitHub
                </a>
            </p>
            <p>
                Não é uma rifa real: nada é vendido, nenhum prêmio existe e nenhum dado deve ser
                verdadeiro.
            </p>
        </footer>
    );
}
