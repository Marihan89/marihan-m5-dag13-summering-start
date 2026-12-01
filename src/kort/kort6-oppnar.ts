// Kort 6 · Dag 12 (felsökning). Baren öppnar 07 på vardagar och 09 på helger (lördag 6 och söndag 0).
export function oppnarTimme(dag: number): number {
    const helg = dag === 0 || dag === 6
    return helg ? 9 : 7
}
