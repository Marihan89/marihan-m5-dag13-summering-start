// Kort 4 · Dag 5 (events). Ska anropa vidKlick med data-id från knappen som klickades, även om man klickar på något inuti knappen.
export function kopplaKnappar(
    container: HTMLElement,
    vidKlick: (id: string) => void
): void {
    container.addEventListener('click', (handelse) => {
        const element = handelse.target as HTMLElement
        if (!element.closest('button')) return
        vidKlick(element.closest('button')?.dataset.id ?? '')
    })
}
