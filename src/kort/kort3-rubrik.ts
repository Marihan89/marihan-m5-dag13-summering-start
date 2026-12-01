// Kort 3 · Dag 4 och 12 (DOM och säkerhet). Ska visa text i elementet. Texten kommer från en användare.
export function visaText(element: HTMLElement, text: string): void {
    element.textContent = text
}
