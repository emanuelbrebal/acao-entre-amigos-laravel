const passos = [
    {
        titulo: 'A instituição abre a rifa',
        texto: 'Escolhe o prêmio, o preço de cada número e a data do sorteio.',
    },
    {
        titulo: 'Você crava seus números',
        texto: 'Toca nos números em que aposta, até 20 por compra. Cada número tem um dono só.',
    },
    {
        titulo: 'Sai o sorteio',
        texto: 'Se o número sorteado for seu, você cravou certo. Aqui é demonstração: ninguém paga e ninguém leva prêmio.',
    },
];

/**
 * A folha pautada da rifa de papel: número na margem, anotação na linha.
 * O texto usa entrelinha de 32px para assentar sobre as pautas do fundo.
 */
export default function ComoFunciona() {
    return (
        <section
            id="como-funciona"
            aria-labelledby="titulo-como-funciona"
            className="mx-auto w-full max-w-6xl scroll-mt-28 px-5 py-20 sm:px-8"
        >
            <div className="fundo-caderno mx-auto max-w-3xl rounded-[4px] border-2 border-grafite pt-8 pr-6 pb-8 pl-14 shadow-dura sm:pr-10">
                <h2
                    id="titulo-como-funciona"
                    className="font-display-wide text-4xl leading-[64px] text-grafite"
                >
                    Como funciona
                </h2>
                <ol>
                    {passos.map((p, i) => (
                        <li key={p.titulo} className="relative pt-8">
                            <span
                                aria-hidden="true"
                                className="numero-display absolute top-8 -left-11 w-8 text-right text-3xl leading-8 text-erro"
                            >
                                {i + 1}
                            </span>
                            <h3 className="font-display-wide text-2xl leading-8 text-grafite">
                                {p.titulo}
                            </h3>
                            <p className="text-lg leading-8 text-tinta-suave">{p.texto}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
