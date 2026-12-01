// Steg 4 · Dag 4: DOM. Bygg element med createElement och sätt text med textContent (aldrig innerHTML).
import type { Ratt, KorgRad } from "./typer";
import { formateraPris } from "./steg1-pris";
import { totalPris } from "./steg2-korg";

// Ett <article> per rätt med: <img> (alt-text!), <h3> namn, <p> pris och en knapp
// med klassen "lagg-till", type="button", data-id och texten "Lägg i korgen".
// Töm containern först (replaceChildren).
export function visaMeny(container: HTMLElement, meny: Ratt[]): void {
  // TODO
}

// En <ul> med en <li> per rad: "2 × Edamame " följt av en knapp med klassen "ta-bort", data-id,
// texten "Ta bort" och aria-label "Ta bort Edamame". Sist ett <p class="summa"> med "Summa: 129 kr".
export function visaKorg(container: HTMLElement, korg: KorgRad[], meny: Ratt[]): void {
  // TODO
}
