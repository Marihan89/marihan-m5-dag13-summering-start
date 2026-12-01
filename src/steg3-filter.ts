// Steg 3 · Dag 3: filter på data.
import type { Ratt } from './typer'

// Ger tillbaka en NY lista med bara de rätter som klarar båda frågorna.
// "meny" är hela listan. "kategori" och "baraVeg" är vad användaren valt på sidan.
export function filtrera(
    meny: Ratt[],
    kategori: string,
    baraVeg: boolean
): Ratt[] {
    // filter går igenom menyn, en rätt i taget, och frågar: "Ska den här vara kvar?"
    // Svarar frågan ja (true) behåller vi rätten. Svarar den nej (false) lämnar vi bort den.
    // "ratt" är den rätt som just nu granskas.
    return meny.filter(
        (ratt) =>
            // FRÅGA 1: passar kategorin?
            // Antingen har användaren valt "alla" (då passar varenda rätt),
            // eller så är rättens kategori samma som den användaren valde.
            // || betyder ELLER: det räcker att en av dem stämmer.
            (kategori === 'alla' || ratt.kategori === kategori) &&
            // && betyder OCH: båda frågorna måste ge ja.

            // FRÅGA 2: passar vegetarisk-valet?
            // Antingen är rutan "Bara vegetariskt" inte ikryssad (!baraVeg, utropstecknet
            // betyder "inte"), då spelar det ingen roll vad rätten är,
            // eller så är rätten vegetarisk.
            (!baraVeg || ratt.vegetarisk)
    )
}
