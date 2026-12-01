// Testerna för de sex hitta-felet-korten i src/kort/. Ändra inte den här filen.
// Varje kort har EN bugg. Läs testet, förklara varför det är rött, rätta en bugg i taget.
import { test, testAsync, assertEqual, assertTrue, visaResultat } from "./testlib";
import { summa } from "./kort/kort1-summa";
import { sorteraPriser } from "./kort/kort2-sortera";
import { visaText } from "./kort/kort3-rubrik";
import { kopplaKnappar } from "./kort/kort4-klick";
import { hamtaText } from "./kort/kort5-hamta";
import { oppnarTimme } from "./kort/kort6-oppnar";

test("Kort 1 · summa av en lista", () => assertEqual(summa([1, 2, 3]), 6));
test("Kort 1 · summa av tom lista", () => assertEqual(summa([]), 0));

test("Kort 2 · sorterar tal som tal", () => assertEqual(sorteraPriser([10, 9, 100]), [9, 10, 100]));
test("Kort 2 · ändrar inte originalet", () => {
  const original = [3, 1, 2];
  sorteraPriser(original);
  assertEqual(original, [3, 1, 2]);
});

test("Kort 3 · text blir text, inte HTML", () => {
  const el = document.createElement("p");
  visaText(el, "<b>hej</b>");
  assertEqual(el.textContent, "<b>hej</b>");
  assertEqual(el.children.length, 0);
});

test("Kort 4 · klick inuti knappen ger knappens id", () => {
  const div = document.createElement("div");
  div.innerHTML = '<button data-id="3"><span>Köp</span></button>';
  const fick: string[] = [];
  kopplaKnappar(div, (id) => fick.push(id));
  div.querySelector<HTMLElement>("span")?.click();
  assertEqual(fick, ["3"]);
});
test("Kort 4 · klick utanför knappar gör ingenting", () => {
  const div = document.createElement("div");
  div.innerHTML = '<button data-id="3">Köp</button><p>text</p>';
  const fick: string[] = [];
  kopplaKnappar(div, (id) => fick.push(id));
  div.querySelector<HTMLElement>("p")?.click();
  assertEqual(fick, []);
});

function svar(status: number): typeof fetch {
  return (async () => ({ ok: status === 200, status, text: async () => "innehåll" })) as unknown as typeof fetch;
}
testAsync("Kort 5 · ger texten vid 200", async () => assertEqual(await hamtaText(svar(200), "x"), "innehåll"));
testAsync("Kort 5 · kastar fel vid 404", async () => {
  let kastade = false;
  try {
    await hamtaText(svar(404), "x");
  } catch {
    kastade = true;
  }
  assertTrue(kastade, "förväntade ett fel vid 404");
});

test("Kort 6 · vardag öppnar 7", () => assertEqual(oppnarTimme(2), 7));
test("Kort 6 · lördag och söndag öppnar 9", () => {
  assertEqual(oppnarTimme(6), 9);
  assertEqual(oppnarTimme(0), 9);
});

visaResultat();
