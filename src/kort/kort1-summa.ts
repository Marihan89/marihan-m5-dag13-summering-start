// Kort 1 · Dag 2 (loopar). Funktionen ska ge summan av alla tal i listan. Något är fel. Hitta det med testet.
export function summa(lista: number[]): number {
    if (lista.length === 0) {
        return 0
    }
    let total = 0
    for (let i = 0; i < lista.length; i++) {
        total += lista[i]
    }
    return total
}
