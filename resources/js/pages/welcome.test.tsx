import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import Welcome from '@/pages/welcome';

let usuario: { id: number; name: string; email: string; role: 'comprador' } | null = null;
let demo = false;

vi.mock('@inertiajs/react', () => ({
    Head: () => null,
    router: { post: vi.fn() },
    usePage: () => ({ props: { auth: { user: usuario }, demo } }),
    Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
        <a href={href} {...rest}>
            {children}
        </a>
    ),
}));

describe('landing', () => {
    it('visitante vê os dois CTAs, o aviso de demonstração e um único h1', () => {
        usuario = null;
        render(<Welcome />);

        const instituicao = screen.getAllByRole('link', { name: 'Entrar como instituição' });
        const comprador = screen.getAllByRole('link', { name: 'Entrar como comprador' });
        expect(instituicao.length).toBeGreaterThan(0);
        expect(comprador.length).toBeGreaterThan(0);
        instituicao.forEach((a) => expect(a).toHaveAttribute('href', '/login?papel=organizador'));
        comprador.forEach((a) => expect(a).toHaveAttribute('href', '/login?papel=comprador'));

        expect(screen.getByText(/Demonstração com dados fictícios/)).toBeInTheDocument();
        expect(screen.getByText(/Nenhum pagamento é real/)).toBeInTheDocument();
        expect(screen.getByText(/Não é uma rifa real/)).toBeInTheDocument();
        expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
        expect(screen.getByRole('banner')).toBeInTheDocument();
        expect(screen.getByRole('main')).toBeInTheDocument();
        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('com a demo ligada, os botões entram direto na conta demo', () => {
        usuario = null;
        demo = true;
        render(<Welcome />);
        demo = false;

        screen
            .getAllByRole('link', { name: 'Entrar como instituição' })
            .forEach((a) => expect(a).toHaveAttribute('href', '/demo/organizador'));
        screen
            .getAllByRole('link', { name: 'Entrar como comprador' })
            .forEach((a) => expect(a).toHaveAttribute('href', '/demo/comprador'));
    });

    it('a ordem de Tab começa no skip link, depois a nav e os CTAs', async () => {
        usuario = null;
        const user = userEvent.setup();
        render(<Welcome />);

        await user.tab();
        expect(screen.getByRole('link', { name: 'Pular para o conteúdo' })).toHaveFocus();
        await user.tab();
        expect(screen.getByRole('link', { name: 'Cravei!' })).toHaveFocus();
        await user.tab();
        await user.tab();
        await user.tab();
        expect(screen.getAllByRole('link', { name: 'Entrar' })[0]).toHaveFocus();
        await user.tab();
        expect(screen.getAllByRole('link', { name: 'Entrar como instituição' })[0]).toHaveFocus();
    });

    it('usuário logado não vê os CTAs de login', () => {
        usuario = { id: 1, name: 'Ana', email: 'a@a.com', role: 'comprador' };
        render(<Welcome />);
        expect(screen.queryByRole('link', { name: 'Entrar como instituição' })).toBeNull();
        expect(screen.getAllByRole('link', { name: 'Ver rifas' }).length).toBeGreaterThan(0);
    });
});
