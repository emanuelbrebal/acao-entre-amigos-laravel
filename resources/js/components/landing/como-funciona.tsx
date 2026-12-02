const passos = [
    {
        titulo: 'A instituição cria a rifa',
        texto: 'Define o prêmio, o preço e quantos números a rifa terá, de 1 a 1.000.',
    },
    {
        titulo: 'Os amigos escolhem os números',
        texto: 'Cada pessoa vê a grade e separa até 20 números por compra.',
    },
    {
        titulo: 'A compra crava os números',
        texto: 'Os números ficam reservados na hora. Na demonstração, ninguém paga nada.',
    },
];

/** Três canhotos de um mesmo talão, separados por picote. */
export default function ComoFunciona() {
    return (
        <section
            id="como-funciona"
            aria-labelledby="titulo-como-funciona"
            className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8"
        >
            <h2
                id="titulo-como-funciona"
                className="font-display-wide mb-8 text-4xl text-grafite sm:text-5xl"
            >
                Como funciona
            </h2>
            <ol className="grid overflow-hidden rounded-ticket border-2 border-grafite bg-branco shadow-dura md:grid-cols-3">
                {passos.map((p, i) => (
                    <li
                        key={p.titulo}
                        className="flex gap-5 border-grafite/40 p-6 not-last:border-b-2 not-last:border-dashed md:flex-col md:gap-8 md:p-8 md:not-last:border-r-2 md:not-last:border-b-0"
                    >
                        <span
                            aria-hidden="true"
                            className="numero-display text-6xl leading-none text-grafite md:text-7xl"
                        >
                            {i + 1}
                        </span>
                        <div>
                            <h3 className="font-display-wide text-2xl leading-tight text-grafite">
                                {p.titulo}
                            </h3>
                            <p className="mt-2 leading-relaxed text-tinta-suave">{p.texto}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    );
}
