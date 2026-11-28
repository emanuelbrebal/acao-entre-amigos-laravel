const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const formatarMoeda = (valor: number): string => moeda.format(valor);

/** Recebe "AAAA-MM-DD" e devolve "DD/MM/AAAA" sem passar por fuso horário. */
export function formatarData(data: string | null): string {
    if (!data) return 'A definir';
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
}
