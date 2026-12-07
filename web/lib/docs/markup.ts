import { packTransport, unpackTransport } from "./transport";
const alphabet = Array.from({ length: 93 }, (_, i) => String.fromCharCode(33 + i)).filter(c => !'!&<>"\\'.includes(c)).join("");
export function packMarkup(html: string, tags: string[]) {
  const codes = new Map(tags.map((tag, index) => [tag, index < alphabet.length ? alphabet[index] : `!${String.fromCharCode(256 + index - alphabet.length)}`]));
  return packTransport(html.replace(/<[^>]*>|[^<]+/g, part => codes.has(part) ? `~${codes.get(part)}` : part.replaceAll("~", "~~")));
}

export function unpackMarkup(packed: string, tags: string[]) {
  return unpackTransport(packed).replace(/~(~|![\s\S]|[\s\S])/g, (_, code: string) => {
    if (code === "~") return "~";
    const tag = tags[code.startsWith("!") ? code.charCodeAt(1) - 256 + alphabet.length : alphabet.indexOf(code)];
    if (!tag) throw new Error("Invalid compiled markup token");
    return tag;
  });
}
