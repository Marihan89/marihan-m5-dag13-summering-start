// Steg 5 · Dag 5: händelser och event delegation.

// Lägg EN klicklyssnare på containern. Klickar användaren på (eller inuti) ett element som matchar
// väljaren ska vidKlick anropas med elementets data-id som tal. Klick utanför ska inte göra något.
// Tips: handelse.target kan vara en <span> inuti knappen. Använd closest.
export function kopplaKlick(container: HTMLElement, valjare: string, vidKlick: (id: number) => void): void {
  // TODO
}
