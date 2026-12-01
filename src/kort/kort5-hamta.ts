// Kort 5 · Dag 7–8 (fetch). Ska ge texten från adressen, och kasta ett fel om servern svarar med ett felkod.
export async function hamtaText(fetchFn: typeof fetch, adress: string): Promise<string> {
  const svar = await fetchFn(adress);
  return await svar.text();
}
