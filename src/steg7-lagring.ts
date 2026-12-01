// Steg 7 · Dag 8 och 12: JSON, localStorage och validering av data utifrån.
import type { KorgRad } from "./typer";
const NYCKEL = "bowl-korg";

// Spara korgen som JSON. Lagring kan vara avstängd eller full: appen ska inte krascha (try/catch).
export function sparaKorg(korg: KorgRad[]): void {
  // TODO
}

// Läs korgen. Saknas data, är den trasig JSON, eller inte en lista: ge []. Rader som inte har
// heltal i id och antal (och antal > 0) ska filtreras bort. Använd unknown, inte any.
export function laddaKorg(): KorgRad[] {
  // TODO
}
