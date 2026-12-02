const passos = [
    {
        titulo: 'Crie a campanha.',
        texto: 'A instituição define o prêmio, o preço e quantos números a rifa terá, de 1 a 1.000.',
    },
    {
        titulo: 'Escolha os números.',
        texto: 'O comprador vê a grade e seleciona até 20 números por compra.',
    },
    {
        titulo: 'Confirme.',
        texto: 'A compra reserva os números na hora. Na demonstração, ninguém paga.',
    },
];

export default function ComoFunciona() {
    return (
        <section
            id="como-funciona"
            aria-labelledby="titulo-como-funciona"
            className="mx-auto w-full max-w-[1120px] scroll-mt-24 px-6 py-20"
        >
            <h2 id="titulo-como-funciona" className="font-display-wide mb-10 text-4xl">
                Como funciona
            </h2>
            <ol className="grid gap-6 md:grid-cols-3">
                {passos.map((p, i) => (
                    <li key={p.titulo} className="rounded-3xl border-2 border-landing-fg/15 p-6">
                        <span className="font-display-wide text-3xl text-accent" aria-hidden="true">
                            {i + 1}
                        </span>
                        <p className="mt-3 text-lg">
                            <strong className="font-semibold">{p.titulo}</strong>{' '}
                            <span className="text-landing-muted">{p.texto}</span>
                        </p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
