# Dag 13 · Summering av modul 5

*Modul 5, UI/UX & Frontendutveckling (TypeScript), Lexicon IT-Proffs*

## Vad du ska göra idag

Idag redovisar vi inte. I stället bygger du **Nordbowl** en gång till, steg för steg, och varje steg är en dag i modulen. Du ser vad du lärt dig, var du är trygg och var du behöver öva mer. Du jobbar i par (mentorparen från tidigare), med VS Code som arbetsplats.

## Så arbetar du (samma som alltid)

1. **Forka** repot på GitHub (*Fork → Create fork*).
2. **Klona din fork:** `git clone <adressen>`. Öppna mappen i VS Code.
3. **Installera:** `npm install` (en gång).
4. **Starta:** `npm run dev`. Testsidan är `http://localhost:5173/tests.html`, appen `http://localhost:5173/`.
5. **Gör ett steg i taget.** Spara, titta på testsidan, gör en commit: `git add .` och `git commit -m "Steg 2: korgen"`.
6. **Kontrollera typerna:** `npm run typecheck`. Tyst betyder att typerna stämmer.
7. **Skicka upp:** `git push`. **Lämna in i Microsoft Forms.**

> I början är många tester röda och typecheck klagar på funktioner utan `return`. Det är meningen. Det är din att-göra-lista.

## Del 1 · Bygg om Nordbowl (steg 1–7)

| Steg | Fil | Från dag | Du övar |
|---|---|---|---|
| 1 | `src/steg1-pris.ts` | 1–2 | villkor, funktioner, template strings |
| 2 | `src/steg2-korg.ts` | 3, 11 | arrayer, objekt, rena funktioner (inga ändringar av indata) |
| 3 | `src/steg3-filter.ts` | 3 | `filter` på data |
| 4 | `src/steg4-ui.ts` | 4 | DOM: `createElement`, `textContent`, `replaceChildren` |
| 5 | `src/steg5-events.ts` | 5 | `addEventListener`, event delegation, `closest` |
| 6 | `src/steg6-api.ts` | 6–8, 10 | `async`/`await`, `fetch` och `ok`, race condition |
| 7 | `src/steg7-lagring.ts` | 8, 12 | JSON, `localStorage`, `unknown`, validering |

`main.ts` är redan färdig och kopplar ihop allt. När stegen är klara fungerar appen på `localhost:5173`.

Arbetssätt för varje steg: **läs testerna först** (vad ska funktionen göra?), gissa vilka som blir röda, skriv funktionen, kör igen. Den som sitter vid tangentbordet byter efter varje steg.

## Del 2 · Hitta felet (kort 1–6)

Mappen `src/kort/` innehåller sex små funktioner med varsin bugg, en per tema i modulen. Tester finns i `src/tests-kort.ts`. Gör så här för varje kort:

1. Läs testet och funktionen. **Förklara högt** för din partner varför testet är rött.
2. Rätta *en* sak. Kör testerna.
3. Skriv i `docs/KUNSKAPSLOOP.md` vilken sorts bugg det var och hur du hittade den.

## Del 3 · Karta och självbedömning

Fyll i `docs/KARTA.md` (din egen karta över modulen) och `docs/SJALVBEDOMNING.md`.

## Så lämnar du in

Länk till din fork i Microsoft Forms, plus en reflektion. Deadline: se kanalen.

## Vad är vad

- `src/typer.ts` och `src/dom.ts`: ändras inte.
- `src/tests.ts` och `src/tests-kort.ts`: ändras inte. Dina egna tester skriver du i `src/tests-egna.ts`.
- `facit/` finns inte här. Fastnar du: förklara problemet för din partner först (gummiandsmetoden), sedan frågar du mig.
