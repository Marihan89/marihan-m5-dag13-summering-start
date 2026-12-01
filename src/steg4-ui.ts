// Steg 4 · Dag 4: DOM. Bygg element med createElement och sätt text med textContent (aldrig innerHTML).
import type { Ratt, KorgRad } from './typer'
import { formateraPris } from './steg1-pris'
import { totalPris } from './steg2-korg'

// Ett <article> per rätt med: <img> (alt-text!), <h3> namn, <p> pris och en knapp
// med klassen "lagg-till", type="button", data-id och texten "Lägg i korgen".
// Töm containern först (replaceChildren).
export function visaMeny(container: HTMLElement, meny: Ratt[]): void {
    // TODO
    container.replaceChildren()
    for (const ratt of meny) {
        const kort = document.createElement('article')
        const bild = document.createElement('img')
        bild.src = ratt.bild
        bild.alt = `Illustration av ${ratt.namn.toLowerCase()}`
        const rubrik = document.createElement('h3')
        rubrik.textContent = ratt.namn
        const pris = document.createElement('p')
        pris.textContent = formateraPris(ratt.pris)
        const knapp = document.createElement('button')
        knapp.type = 'button'
        knapp.className = 'lagg-till'
        knapp.dataset.id = String(ratt.id)
        knapp.textContent = 'Lägg i korgen'
        kort.append(bild, rubrik, pris, knapp)
        container.append(kort)
    }
}
// En <ul> med en <li> per rad: "2 × Edamame " följt av en knapp med klassen "ta-bort", data-id,
// texten "Ta bort" och aria-label "Ta bort Edamame". Sist ett <p class="summa"> med "Summa: 129 kr".
export function visaKorg(
    container: HTMLElement,
    korg: KorgRad[],
    meny: Ratt[]
): void {
    container.replaceChildren()
    const lista = document.createElement('ul')
    for (const rad of korg) {
        const ratt = meny.find((r) => r.id === rad.id)
        if (!ratt) {
            continue
        }
        const li = document.createElement('li')
        li.append(`${rad.antal} × ${ratt.namn} `)
        const knapp = document.createElement('button')
        knapp.type = 'button'
        knapp.className = 'ta-bort'
        knapp.dataset.id = String(rad.id)
        knapp.setAttribute('aria-label', `Ta bort ${ratt.namn}`)
        knapp.textContent = 'Ta bort'
        li.append(knapp)
        lista.append(li)
    }
    const summa = document.createElement('p')
    summa.className = 'summa'
    summa.textContent = `Summa: ${formateraPris(totalPris(korg, meny))}`
    container.append(lista, summa)
}
