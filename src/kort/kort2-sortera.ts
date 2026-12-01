// Kort 2 · Dag 3 (arrayer). Ska ge priserna sorterade från lägst till högst, utan att ändra listan som kom in.
export function sorteraPriser(priser: number[]): number[] {
    return [...priser].sort((a, b) => a - b)
}
