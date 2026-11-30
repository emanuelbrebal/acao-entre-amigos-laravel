import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Button, classesDoBotao } from '@/components/ui/button';
import DotsBackground from '@/components/ui/dots-background';

vi.mock('@inertiajs/react', () => ({
    Link: ({ href, children, ...rest }: { href: string; children: React.ReactNode }) => (
        <a href={href} {...rest}>
            {children}
        </a>
    ),
}));

describe('componentes da landing', () => {
    it('Button é type=button por padrão e aceita as duas variantes', () => {
        render(<Button variant="ghost">Entrar</Button>);
        const botao = screen.getByRole('button', { name: 'Entrar' });
        expect(botao).toHaveAttribute('type', 'button');
        expect(botao.className).toContain('rounded-full');
        expect(classesDoBotao('primary')).toContain('bg-accent');
        expect(classesDoBotao('ghost')).not.toContain('bg-accent ');
    });

    it('DotsBackground é decorativo (aria-hidden)', () => {
        const { container } = render(<DotsBackground />);
        expect(container.firstChild).toHaveAttribute('aria-hidden', 'true');
    });
});
