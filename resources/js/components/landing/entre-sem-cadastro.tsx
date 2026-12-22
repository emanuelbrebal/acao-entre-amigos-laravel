import BotaoEntrar from '@/components/botao-entrar';
import Ticket from '@/components/ui/ticket';

const contas = [
    {
        quem: 'Instituição',
        texto: 'Crie uma rifa, acompanhe as vendas e ative ou pause campanhas.',
        papel: 'organizador' as const,
        acao: 'Entrar como instituição',
        variante: 'primary' as const,
    },
    {
        quem: 'Comprador',
        texto: 'Escolha números numa grade de verdade e veja suas cotas depois.',
        papel: 'comprador' as const,
        acao: 'Entrar como comprador',
        variante: 'contorno' as const,
    },
];

export default function EntreSemCadastro({ logado }: { logado: boolean }) {
    if (logado) return null;

    return (
        <section
            id="entrar"
            aria-labelledby="titulo-entrar"
            className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8"
        >
            <h2 id="titulo-entrar" className="font-display-wide text-4xl text-grafite sm:text-5xl">
                Entre sem cadastro
            </h2>
            <p className="mt-3 mb-8 max-w-[52ch] text-lg text-tinta-suave">
                Escolha com qual papel quer testar. Tudo o que você fizer aqui é fictício.
            </p>
            <ul className="grid gap-6 md:grid-cols-2">
                {contas.map((c) => (
                    <li key={c.quem} className="flex">
                        <Ticket
                            as="div"
                            className="w-full"
                            canhoto={
                                <p className="text-sm text-tinta-suave">Conta de demonstração</p>
                            }
                        >
                            <div className="flex h-full flex-col items-start gap-4 p-6">
                                <h3 className="font-display-wide text-3xl text-grafite">
                                    {c.quem}
                                </h3>
                                <p className="text-tinta-suave">{c.texto}</p>
                                <BotaoEntrar
                                    papel={c.papel}
                                    variant={c.variante}
                                    className="mt-auto"
                                >
                                    {c.acao}
                                </BotaoEntrar>
                            </div>
                        </Ticket>
                    </li>
                ))}
            </ul>
        </section>
    );
}
