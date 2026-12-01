// Testerna för steg 1–7. Ändra inte den här filen. Dina egna tester skriver du i tests-egna.ts.
// I början är många röda. Det är meningen: gör ett steg i taget tills allt är grönt.
import { test, testAsync, assertEqual, assertTrue, visaResultat } from "./testlib";
import type { Ratt, KorgRad } from "./typer";
import { formateraPris } from "./steg1-pris";
import { laggTill, taBort, totalPris, antalSt } from "./steg2-korg";
import { filtrera } from "./steg3-filter";
import { visaMeny, visaKorg } from "./steg4-ui";
import { kopplaKlick } from "./steg5-events";
import { hamtaMeny, senasteVinner } from "./steg6-api";
import { laddaKorg, sparaKorg } from "./steg7-lagring";

const meny: Ratt[] = [
  { id: 1, namn: "Edamame", pris: 35, kategori: "tillbehor", vegetarisk: true, bild: "images/skal.svg" },
  { id: 2, namn: "Kombucha", pris: 32.5, kategori: "dryck", vegetarisk: true, bild: "images/glas.svg" },
  { id: 3, namn: "Laxbowl", pris: 59, kategori: "bowls", vegetarisk: false, bild: "images/bowl-lax.svg" },
];

// ---- steg 1: pris
test("Steg 1 · heltal visas utan decimaler", () => assertEqual(formateraPris(35), "35 kr"));
test("Steg 1 · decimaler visas med komma", () => assertEqual(formateraPris(35.5), "35,50 kr"));
test("Steg 1 · noll", () => assertEqual(formateraPris(0), "0 kr"));
test("Steg 1 · ett decimaltal till", () => assertEqual(formateraPris(32.9), "32,90 kr"));

// ---- steg 2: korg
test("Steg 2 · laggTill: ny rad får antal 1", () => assertEqual(laggTill([], 1), [{ id: 1, antal: 1 }]));
test("Steg 2 · laggTill: samma id ökar antalet", () => assertEqual(laggTill([{ id: 1, antal: 1 }], 1), [{ id: 1, antal: 2 }]));
test("Steg 2 · laggTill: ändrar inte originalet", () => {
  const korg: KorgRad[] = [{ id: 1, antal: 1 }];
  laggTill(korg, 1);
  laggTill(korg, 2);
  assertEqual(korg, [{ id: 1, antal: 1 }]);
});
test("Steg 2 · taBort: tar bort rätt rad", () => {
  assertEqual(taBort([{ id: 1, antal: 1 }, { id: 2, antal: 1 }], 1), [{ id: 2, antal: 1 }]);
});
test("Steg 2 · taBort: okänt id ändrar ingenting", () => {
  assertEqual(taBort([{ id: 1, antal: 1 }, { id: 2, antal: 1 }], 99), [{ id: 1, antal: 1 }, { id: 2, antal: 1 }]);
});
test("Steg 2 · taBort: ändrar inte originalet", () => {
  const korg: KorgRad[] = [{ id: 1, antal: 1 }, { id: 2, antal: 1 }];
  taBort(korg, 1);
  assertEqual(korg.length, 2);
});
test("Steg 2 · totalPris: tar hänsyn till antal", () => assertEqual(totalPris([{ id: 1, antal: 3 }], meny), 105));
test("Steg 2 · totalPris: flera rader", () => assertEqual(totalPris([{ id: 1, antal: 2 }, { id: 3, antal: 1 }], meny), 129));
test("Steg 2 · totalPris: tom korg och okänt id är 0", () => {
  assertEqual(totalPris([], meny), 0);
  assertEqual(totalPris([{ id: 99, antal: 2 }], meny), 0);
});
test("Steg 2 · antalSt: summerar antal", () => assertEqual(antalSt([{ id: 1, antal: 2 }, { id: 2, antal: 3 }]), 5));

// ---- steg 3: filter
test("Steg 3 · alla kategorier", () => assertEqual(filtrera(meny, "alla", false).length, 3));
test("Steg 3 · en kategori", () => assertEqual(filtrera(meny, "dryck", false).map((r) => r.id), [2]));
test("Steg 3 · bara vegetariskt", () => assertEqual(filtrera(meny, "alla", true).map((r) => r.id), [1, 2]));
test("Steg 3 · kategori och vegetariskt samtidigt", () => assertEqual(filtrera(meny, "bowls", true).length, 0));

// ---- steg 4: DOM
test("Steg 4 · visaMeny: en article per rätt", () => {
  const div = document.createElement("div");
  visaMeny(div, meny);
  assertEqual(div.querySelectorAll("article").length, 3);
});
test("Steg 4 · visaMeny: namn, pris och knapp med data-id", () => {
  const div = document.createElement("div");
  visaMeny(div, [meny[0]]);
  assertEqual(div.querySelector("h3")?.textContent, "Edamame");
  assertEqual(div.querySelector("p")?.textContent, "35 kr");
  const knapp = div.querySelector<HTMLButtonElement>("button.lagg-till");
  assertEqual(knapp?.dataset.id, "1");
  assertEqual(knapp?.type, "button");
});
test("Steg 4 · visaMeny: bilden har alt-text", () => {
  const div = document.createElement("div");
  visaMeny(div, [meny[0]]);
  assertTrue((div.querySelector("img")?.alt ?? "").length > 0, "img saknar alt");
});
test("Steg 4 · visaMeny: töms före ny ritning", () => {
  const div = document.createElement("div");
  visaMeny(div, meny);
  visaMeny(div, [meny[0]]);
  assertEqual(div.querySelectorAll("article").length, 1);
});
test("Steg 4 · visaMeny: text blir text, inte HTML", () => {
  const div = document.createElement("div");
  visaMeny(div, [{ ...meny[0], namn: "<b>Fet</b>" }]);
  assertEqual(div.querySelector("h3")?.textContent, "<b>Fet</b>");
  assertEqual(div.querySelector("h3 b"), null);
});
test("Steg 4 · visaKorg: rad, knapp med aria-label och summa", () => {
  const div = document.createElement("div");
  visaKorg(div, [{ id: 1, antal: 2 }, { id: 3, antal: 1 }], meny);
  assertEqual(div.querySelectorAll("li").length, 2);
  assertEqual(div.querySelector("li")?.firstChild?.textContent, "2 × Edamame ");
  assertEqual(div.querySelector<HTMLElement>("button.ta-bort")?.getAttribute("aria-label"), "Ta bort Edamame");
  assertEqual(div.querySelector(".summa")?.textContent, "Summa: 129 kr");
});
test("Steg 4 · visaKorg: tom korg", () => {
  const div = document.createElement("div");
  visaKorg(div, [], meny);
  assertEqual(div.querySelectorAll("li").length, 0);
  assertEqual(div.querySelector(".summa")?.textContent, "Summa: 0 kr");
});

// ---- steg 5: händelser
function klickDemo(): { div: HTMLElement; anrop: number[]; span: HTMLElement } {
  const div = document.createElement("div");
  div.innerHTML = '<button class="x" data-id="7"><span>Klicka</span></button><p>Utanför</p>';
  const anrop: number[] = [];
  kopplaKlick(div, ".x", (id) => anrop.push(id));
  return { div, anrop, span: div.querySelector("span") as HTMLElement };
}
test("Steg 5 · klick på knappen ger id som tal", () => {
  const { div, anrop } = klickDemo();
  div.querySelector<HTMLElement>("button")?.click();
  assertEqual(anrop, [7]);
});
test("Steg 5 · klick på span inuti knappen fungerar (closest)", () => {
  const { span, anrop } = klickDemo();
  span.click();
  assertEqual(anrop, [7]);
});
test("Steg 5 · klick utanför knappen gör ingenting", () => {
  const { div, anrop } = klickDemo();
  div.querySelector<HTMLElement>("p")?.click();
  assertEqual(anrop, []);
});

// ---- steg 6: asynkront
function falskFetch(status: number, data: unknown): typeof fetch {
  return (async () => ({ ok: status >= 200 && status < 300, status, json: async () => data })) as unknown as typeof fetch;
}
testAsync("Steg 6 · hamtaMeny: ger menyn vid 200", async () => {
  assertEqual(await hamtaMeny(falskFetch(200, meny)), meny);
});
testAsync("Steg 6 · hamtaMeny: kastar fel vid 404", async () => {
  let fel = "";
  try {
    await hamtaMeny(falskFetch(404, null));
  } catch (e) {
    fel = e instanceof Error ? e.message : String(e);
  }
  assertEqual(fel, "Servern svarade 404");
});
testAsync("Steg 6 · senasteVinner: bara det senaste svaret används", async () => {
  const slappUt: Array<(v: string) => void> = [];
  const hamta = (): Promise<string> => new Promise((klar) => slappUt.push(klar));
  const skyddad = senasteVinner(hamta);
  const forsta = skyddad("a");
  const andra = skyddad("b");
  slappUt[1]("svar b");
  slappUt[0]("svar a");
  assertEqual(await andra, "svar b");
  assertEqual(await forsta, null);
});

// ---- steg 7: lagring
test("Steg 7 · spara och läs ger samma korg", () => {
  localStorage.clear();
  sparaKorg([{ id: 1, antal: 2 }]);
  assertEqual(laddaKorg(), [{ id: 1, antal: 2 }]);
});
test("Steg 7 · tom lagring ger tom korg", () => {
  localStorage.clear();
  assertEqual(laddaKorg(), []);
});
test("Steg 7 · trasig JSON ger tom korg", () => {
  localStorage.setItem("bowl-korg", "{trasig");
  assertEqual(laddaKorg(), []);
});
test("Steg 7 · data som inte är en lista ger tom korg", () => {
  localStorage.setItem("bowl-korg", '{"id":1}');
  assertEqual(laddaKorg(), []);
});
test("Steg 7 · ogiltiga rader filtreras bort", () => {
  localStorage.setItem("bowl-korg", JSON.stringify([{ id: 1, antal: 2 }, { id: "x", antal: 1 }, { id: 2, antal: 0 }, null]));
  assertEqual(laddaKorg(), [{ id: 1, antal: 2 }]);
  localStorage.clear();
});

visaResultat();
