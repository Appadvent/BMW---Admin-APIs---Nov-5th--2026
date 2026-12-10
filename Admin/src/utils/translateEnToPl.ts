export async function translateEnToPl(text: string): Promise<string> {
  const trimmed = text?.trim();
  if (!trimmed) return "";

  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=pl&dt=t&q=${encodeURIComponent(trimmed)}`;
    const res = await fetch(url);
    if (!res.ok) return "";
    const data = await res.json();
    if (Array.isArray(data?.[0])) {
      return data[0].map((chunk: any) => chunk?.[0] || "").join("");
    }
    return "";
  } catch {
    return "";
  }
}
