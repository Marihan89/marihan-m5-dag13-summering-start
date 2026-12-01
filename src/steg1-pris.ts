// Steg 1 · Dag 1–2: variabler, villkor och funktioner.
// Formatera ett pris. Heltal visas utan decimaler ("35 kr"), andra med två decimaler och komma ("35,50 kr").
export function formateraPris(pris: number): string {
    // TODO: skriv funktionen. Tips: Number.isInteger, toFixed(2), replace(".", ",")
    /* return `${pris} kr` */
    if (Number.isInteger(pris)) {
        return `${pris} kr`
    }
    return `${pris.toFixed(2).replace('.', ',')} kr`
}
