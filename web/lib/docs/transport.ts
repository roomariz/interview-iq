// Lossless bounded back-references for build-produced markup, never user input.
export function packTransport(source: string) {
  const previous = new Map<string, number[]>();
  let output = "";
  for (let i = 0; i < source.length;) {
    const key = source.slice(i, i + 4);
    let length = 0, distance = 0;
    for (const match of previous.get(key) ?? []) {
      if (i - match > 65535) continue;
      let candidate = 0;
      while (candidate < 1295 && i + candidate < source.length && source[match + candidate] === source[i + candidate]) candidate++;
      if (candidate > length) { length = candidate; distance = i - match; }
    }
    const reference = `^${distance.toString(36)},${length.toString(36)};`;
    const consumed = length >= 6 && reference.length < length ? length : 1;
    output += consumed > 1 ? reference : source[i] === "^" ? "^^" : source[i];
    for (let offset = 0; offset < consumed; offset++) {
      const part = source.slice(i + offset, i + offset + 4);
      previous.set(part, [i + offset, ...(previous.get(part) ?? []).slice(0, 15)]);
    }
    i += consumed;
  }
  return output;
}

export function unpackTransport(source: string) {
  let output = "", start = 0;
  for (let i = source.indexOf("^"); i !== -1; i = source.indexOf("^", start)) {
    output += source.slice(start, i);
    if (source[i + 1] === "^") { output += "^"; start = i + 2; continue; }
    const match = /^\^([0-9a-z]{1,4}),([0-9a-z]{1,2});/.exec(source.slice(i));
    if (!match) throw new Error("Invalid markup back-reference");
    const distance = parseInt(match[1], 36), length = parseInt(match[2], 36);
    if (!distance || distance > 65535 || distance > output.length || length < 6 || length > 1295) throw new Error("Invalid markup back-reference bounds");
    const chunk = output.slice(-distance);
    output += chunk.repeat(Math.ceil(length / distance)).slice(0, length);
    start = i + match[0].length;
  }
  return output + source.slice(start);
}
