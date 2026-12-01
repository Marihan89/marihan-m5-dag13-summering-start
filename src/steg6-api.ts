// Steg 6 · Dag 6–8 och 10: asynkron kod, fetch och race condition.
import type { Ratt } from "./typer";

// Hämta data/meny.json. fetchFn skickas in så att vi kan testa utan nät.
// fetch kastar INTE fel för 404 eller 500: kolla svar.ok och kasta själv (Error("Servern svarade 404")).
export async function hamtaMeny(fetchFn: typeof fetch = fetch): Promise<Ratt[]> {
  // TODO
}

// Skyddar mot att ett gammalt svar skrivs över ett nyare. Ger tillbaka en ny funktion.
// Anropas den två gånger snabbt ska bara det SENASTE anropet få sitt svar. Det äldre ger null.
export function senasteVinner<T>(hamtaNagot: (indata: string) => Promise<T>): (indata: string) => Promise<T | null> {
  // TODO: räkna anrop med en variabel
}
