// Steg 2 · Dag 3 och 11: arrayer, objekt och rena funktioner.
// Alla funktioner ska ge tillbaka en NY lista. De får aldrig ändra listan de fick in.
import type { Ratt, KorgRad } from "./typer";

// Finns id redan: öka antal med 1. Annars: lägg till en rad med antal 1.
export function laggTill(korg: KorgRad[], id: number): KorgRad[] {
  // TODO
}

// Ta bort raden med det id:t. Finns id inte ska listan vara oförändrad.
export function taBort(korg: KorgRad[], id: number): KorgRad[] {
  // TODO
}

// Summan av pris gånger antal för alla rader. Rader vars id saknas i menyn räknas inte.
export function totalPris(korg: KorgRad[], meny: Ratt[]): number {
  // TODO
}

// Totalt antal artiklar i korgen.
export function antalSt(korg: KorgRad[]): number {
  // TODO
}
