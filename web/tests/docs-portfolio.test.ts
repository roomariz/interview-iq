import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { packMarkup, unpackMarkup } from "../lib/docs/markup";
import { packTransport, unpackTransport } from "../lib/docs/transport";

test("bounded markup transport round-trips overlaps, Unicode, escapes and varied content", () => {
  for (const source of ["", "^", "literal ^1,c; ^^ ~!Ā <script>", "x".repeat(9000),
    "😀 Ā multilingual ^ ~ & < >".repeat(100),
    Array.from({ length: 1200 }, (_, i) => `paragraph-${i % 41}: <a href='/docs/example'>repeat</a>`).join("")]) {
    assert.equal(unpackTransport(packTransport(source)), source);
  }
  assert.ok(packTransport("repeated paragraph ".repeat(100)).length < 500);
  for (const invalid of ["^", "^0,c;", "^1,c;", "x^1,5;", "x^1,zzz;", "x^zzzz,c;"]) assert.throws(() => unpackTransport(invalid));
});

test("shared markup dictionary preserves repeated text, escaping and token-like literals", () => {
  const text = "Repeated source review &amp; limitations ~!Ā";
  const source = `<p>${text}</p><p>Literal ~~ and ~!Ā remain text &lt;script&gt;</p>`;
  const dictionary = ["<p>", "</p>", text];
  const packed = packMarkup(source, dictionary);
  assert.equal(unpackMarkup(packed, dictionary), source);
  assert.ok(packed.length < source.length);
  assert.equal(unpackMarkup(packMarkup("<p>Text</p>", ["Text", "Tex"]), ["Text", "Tex"]), "<p>Text</p>");
});

test("case study historical percentages match recorded byte measurements", () => {
  const body = readFileSync("content/docs/engineering/deployment-recovery.md", "utf8");
  for (const [before, after, percentage] of [[4172440, 1858695, 55.45], [61993, 41149, 33.62]]) {
    assert.equal(Number(((before - after) / before * 100).toFixed(2)), percentage);
    assert.ok(body.includes(before.toLocaleString("en-GB")));
    assert.ok(body.includes(after.toLocaleString("en-GB")));
    assert.ok(body.includes(`${percentage}%`));
  }
});

test("all nineteen portfolio discipline rows have real implementation, symbols and tests", () => {
  const body = readFileSync("content/docs/engineering/history-and-skills.md", "utf8");
  const table = body.split("## Technical skillset matrix")[1].split("## Independent verification")[0];
  const rows = table.split("\n").filter(line => line.startsWith("| ")).slice(2);
  assert.equal(rows.length, 19);
  for (const row of rows) {
    const cells = row.split("|").slice(1, -1).map(cell => cell.trim());
    assert.equal(cells.length, 10);
    assert.equal(cells[8], "P");
    for (const reference of [...cells[4].matchAll(/`([^`]+)`/g), ...cells[5].matchAll(/`([^`]+)`/g)]) {
      const [path, symbol] = reference[1].split(":");
      const source = readFileSync(`../${path}`, "utf8");
      if (symbol) assert.match(source, new RegExp(`\\b(?:(?:def|class|function|const)\\s+${symbol}\\b|${symbol}\\s*=)`), reference[1]);
    }
  }
});
