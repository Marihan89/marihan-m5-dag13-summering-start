// Tunn main.ts: den kopplar ihop delarna. Logiken ligger i stegfilerna.
import type { Ratt, KorgRad } from './typer'
import { hamta } from './dom'
import { laggTill, taBort, antalSt } from './steg2-korg'
import { filtrera } from './steg3-filter'
import { visaMeny, visaKorg } from './steg4-ui'
import { kopplaKlick } from './steg5-events'
import { hamtaMeny } from './steg6-api'
import { laddaKorg, sparaKorg } from './steg7-lagring'

const menyEl = hamta<HTMLElement>('#meny')
const korgEl = hamta<HTMLElement>('#korg')
const statusEl = hamta<HTMLElement>('#status')
const antalEl = hamta<HTMLElement>('#antal')
const kategoriEl = hamta<HTMLSelectElement>('#kategori')
const vegEl = hamta<HTMLInputElement>('#veg')

let meny: Ratt[] = []
let korg: KorgRad[] = laddaKorg()

function ritaMeny(): void {
    console.log('rita meny', meny, kategoriEl, vegEl, menyEl)
    visaMeny(menyEl, filtrera(meny, kategoriEl.value, vegEl.checked))
}

function ritaKorg(): void {
    visaKorg(korgEl, korg, meny)
    antalEl.textContent = String(antalSt(korg))
    sparaKorg(korg)
}

kopplaKlick(menyEl, '.lagg-till', (id) => {
    korg = laggTill(korg, id)
    ritaKorg()
    statusEl.textContent = 'Lagt i korgen'
})

kopplaKlick(korgEl, '.ta-bort', (id) => {
    korg = taBort(korg, id)
    ritaKorg()
    statusEl.textContent = 'Borttagen'
})

kategoriEl.addEventListener('change', ritaMeny)
vegEl.addEventListener('change', ritaMeny)

async function start(): Promise<void> {
    try {
        meny = await hamtaMeny()
        ritaMeny()
        ritaKorg()
    } catch (fel) {
        const text = fel instanceof Error ? fel.message : String(fel)
        statusEl.textContent = 'Kunde inte ladda menyn: ' + text
    }
}
start()
