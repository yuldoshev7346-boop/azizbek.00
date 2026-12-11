const assert = require("node:assert/strict");
const fs = require("node:fs");
const test = require("node:test");

const html = fs.readFileSync("index.html", "utf8");

test("page includes an Instagram form", () => {
  assert.match(html, /<form id="ig-form">/);
  assert.match(html, /<input[^>]+id="ig-input"/);
  assert.match(html, /<button type="submit">Profilni ochish<\/button>/);
});

test("page includes username validation JavaScript", () => {
  assert.match(html, /function extractUsername\(raw\)/);
  assert.match(html, /form\.addEventListener\("submit"/);
});
