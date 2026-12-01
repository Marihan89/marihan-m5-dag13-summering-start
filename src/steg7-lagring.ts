// Steg 7 · Dag 8 och 12: JSON, localStorage och validering av data utifrån.
import type { KorgRad } from './typer'
const NYCKEL = 'bowl-korg'

// Spara korgen som JSON. Lagring kan vara avstängd eller full: appen ska inte krascha (try/catch).
export function sparaKorg(korg: KorgRad[]): void {
    // TODO
    const json: string = JSON.stringify(korg)
    try {
        localStorage.setItem(NYCKEL, json)
    } catch (e) {
        throw new Error(
            'Kunde inte spara korg i localStorage:' + (e as Error).message
        )
    }
}

// Läs korgen. Saknas data, är den trasig JSON, eller inte en lista: ge []. Rader som inte har
// heltal i id och antal (och antal > 0) ska filtreras bort. Använd unknown, inte any.
export function laddaKorg(): KorgRad[] {
    // TODO
    const json = localStorage.getItem(NYCKEL)
    if (!json) {
        return []
    } else {
        try {
            const data: unknown = JSON.parse(json)
            if (!Array.isArray(data)) {
                return []
            } else {
                const Basket = data,
                    filteredBasket: KorgRad[] = []
                for (const item of Basket) {
                    if (
                        typeof item === 'object' &&
                        item !== null &&
                        'id' in item &&
                        'antal' in item
                    ) {
                        const id = (item as { id: unknown }).id,
                            antal = (item as { antal: unknown }).antal
                        if (
                            Number.isInteger(id) &&
                            Number.isInteger(antal) &&
                            (antal as number) > 0
                        ) {
                            filteredBasket.push({
                                id: id as number,
                                antal: antal as number
                            })
                        }
                    }
                }
                return filteredBasket
            }
        } catch (e) {
            return []
        }
    }
}
