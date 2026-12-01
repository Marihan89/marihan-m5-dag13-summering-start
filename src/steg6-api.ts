// Steg 6 · Dag 6–8 och 10: asynkron kod, fetch och race condition.
import type { Ratt } from './typer'

// Hämta data/meny.json. fetchFn skickas in så att vi kan testa utan nät.
// fetch kastar INTE fel för 404 eller 500: kolla svar.ok och kasta själv (Error("Servern svarade 404")).
export async function hamtaMeny(
    fetchFn: typeof fetch = fetch
): Promise<Ratt[]> {
    // TODO
    const svar = await fetchFn('data/meny.json')
    if (!svar.ok) {
        throw new Error(`Servern svarade ${svar.statusText}`)
    }
    return (await svar.json()) as Ratt[]
}
// Skyddar mot att ett gammalt svar skrivs över ett nyare. Ger tillbaka en ny funktion.
// Anropas den två gånger snabbt ska bara det SENASTE anropet få sitt svar. Det äldre ger null.
export function senasteVinner<T>(
    hamtaNagot: (indata: string) => Promise<T>
): (indata: string) => Promise<T | null> {
    // TODO: räkna anrop med en variabel
    let anrop = 0
    return async (inData: string) => {
        const mittNummer = ++anrop
        const svar = await hamtaNagot(inData)
        return mittNummer === anrop ? svar : null
    }
}
