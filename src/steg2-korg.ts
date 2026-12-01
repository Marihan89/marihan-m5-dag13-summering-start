// Steg 2 · Dag 3 och 11: arrayer, objekt och rena funktioner.
// Alla funktioner ska ge tillbaka en NY lista. De får aldrig ändra listan de fick in.
import type { Ratt, KorgRad } from './typer'

// Finns id redan: öka antal med 1. Annars: lägg till en rad med antal 1.

// Lägger en rätt i korgen. Ger tillbaka en NY korg och rör aldrig den gamla.
// korg = inköpslappen (en lista med rader), id = numret på rätten vi vill lägga till.
export function laggTill(korg: KorgRad[], id: number): KorgRad[] {
    // Titta på lappen: finns rätten redan? find går igenom raderna en i taget
    // och ger tillbaka raden om numret stämmer, annars ingenting (undefined).
    const finns = korg.find((rad) => rad.id === id)

    // Om vi hittade en rad: rätten ligger redan i korgen.
    if (finns) {
        // map gör en NY lista genom att gå igenom varje rad:
        return korg.map(
            (rad) =>
                rad.id === id
                    ? { ...rad, antal: rad.antal + 1 } // Det här är raden vi söker: kopiera den och öka antalet med 1.
                    : rad // Alla andra rader: ta med som de är.
        )
    }

    // Rätten fanns inte: gör en ny lista med alla gamla rader (...korg)
    // och lägg till en ny rad sist: den här rätten, 1 stycke.
    return [...korg, { id, antal: 1 }]
}

// Ta bort raden med det id:t. Finns id inte ska listan vara oförändrad.
export function taBort(korg: KorgRad[], id: number): KorgRad[] {
    // TODO
    return korg.filter((rad) => rad.id !== id)
}

// Summan av pris gånger antal för alla rader. Rader vars id saknas i menyn räknas inte.
export function totalPris(korg: KorgRad[], meny: Ratt[]): number {
    // TODO
    /*  return korg.reduce((summa, rad) => {
        const ratt = meny.find((r) => r.id === rad.id)
        return ratt ? summa + ratt.pris * rad.antal : summa
    }, 0) */
    // Räknar ut vad hela korgen kostar.
    // Börja med en tom kassa: 0 kr.
    let sum: number = 0

    // Gå igenom korgen, rad för rad. "element" är en rad i taget,
    // till exempel { id: 3, antal: 2 } = rätt nummer 3, två stycken.
    for (const element of korg) {
        // Hitta rätten i menyn. Menyn är en lista, och listor räknar från 0:
        //   plats 0 = rätt 1, plats 1 = rätt 2, plats 2 = rätt 3 ...
        // Därför tar vi id minus 1: rätt nummer 3 ligger på plats 2.
        // if frågar: finns det en rätt på den platsen? Om inte (t.ex. id 99)
        // hoppar vi över raden och räknar den inte.
        if (meny[element.id - 1]) {
            // Pris för EN rätt gånger hur många vi har = kostnaden för raden.
            // += betyder "lägg till i kassan". 35 kr x 2 st = 70 kr.
            sum += meny[element.id - 1].pris * element.antal
        }
    }

    // Ge tillbaka hela summan.
    return sum
}
// Totalt antal artiklar i korgen.
// Räknar hur många artiklar som finns i korgen tillsammans.
export function antalSt(korg: KorgRad[]): number {
    // reduce går igenom raderna en i taget och bär med sig en summa.
    // Börjar på 0 (det sista talet i anropet).
    // För varje rad: summan hittills + antalet på raden.
    // { id: 1, antal: 2 } och { id: 3, antal: 1 }:
    //   start 0 → 0 + 2 = 2 → 2 + 1 = 3
    return korg.reduce((summa, rad) => summa + rad.antal, 0)
}

//korg.length räknar endast raderna på inköpet, antalSt ska räkna antalet artiklar tillsammans, inte samma sak
