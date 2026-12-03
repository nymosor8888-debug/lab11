// Ажиллуулах: node test.js
const assert = require("assert");
const { createCounter, toggleInSet } = require("./js/counter.js");
const { wrapIndex, tabIndexFromKey, filterByTab } = require("./js/tabs.js");
const { stepIndex, captionText } = require("./js/lightbox.js");
const { escapeHtml, debounce } = require("./js/echo.js");

// createCounter
const c = createCounter(2);
assert.strictEqual(c.inc(), 3);
assert.strictEqual(c.dec(), 2);
assert.strictEqual(createCounter().dec(), 0);          // 0-ээс доош буухгүй
const c2 = createCounter(5);
c2.inc(); c2.reset();
assert.strictEqual(c2.get(), 5);
assert.strictEqual(createCounter(1).get(), 1);
assert.notStrictEqual(createCounter(1), createCounter(1)); // тус тусдаа closure

// toggleInSet (immutable)
const s = new Set(["a"]);
const s2 = toggleInSet(s, "b");
assert.deepStrictEqual([...s], ["a"]);                 // оригинал өөрчлөгдөөгүй
assert.deepStrictEqual([...s2], ["a", "b"]);
assert.deepStrictEqual([...toggleInSet(s2, "a")], ["b"]);
assert.notStrictEqual(s, s2);

// wrapIndex
assert.strictEqual(wrapIndex(4, 4), 0);
assert.strictEqual(wrapIndex(-1, 4), 3);
assert.strictEqual(wrapIndex(2, 4), 2);
assert.strictEqual(wrapIndex(5, 0), 0);
assert.strictEqual(wrapIndex(-5, 4), 3);

// tabIndexFromKey
assert.strictEqual(tabIndexFromKey("ArrowRight", 3, 4), 0);
assert.strictEqual(tabIndexFromKey("ArrowLeft", 0, 4), 3);
assert.strictEqual(tabIndexFromKey("Home", 2, 4), 0);
assert.strictEqual(tabIndexFromKey("End", 0, 4), 3);
assert.strictEqual(tabIndexFromKey("a", 0, 4), null);

// filterByTab
const items = [{ category: "x" }, { category: "y" }, { category: "x" }];
assert.strictEqual(filterByTab(items, "x").length, 2);
assert.strictEqual(filterByTab(items, "all").length, 3);
assert.notStrictEqual(filterByTab(items, "all"), items);  // шинэ массив
assert.strictEqual(filterByTab(items, "zzz").length, 0);

// stepIndex, captionText
assert.strictEqual(stepIndex(5, 1, 6), 0);
assert.strictEqual(stepIndex(0, -1, 6), 5);
assert.strictEqual(stepIndex(2, 1, 6), 3);
assert.strictEqual(stepIndex(0, 1, 0), 0);               // хоосон жагсаалт
assert.strictEqual(captionText({ title: "Уул" }, 0, 6), "1 / 6 — Уул");

// escapeHtml
assert.strictEqual(
    escapeHtml('<img src=x onerror="alert(1)">'),
    "&lt;img src=x onerror=&quot;alert(1)&quot;&gt;"
);
assert.strictEqual(escapeHtml("a & b"), "a &amp; b");
assert.strictEqual(escapeHtml("it's"), "it&#39;s");
assert.strictEqual(escapeHtml(42), "42");
assert.strictEqual(escapeHtml("`x`"), "&#96;x&#96;");
assert.ok(!/[<>]/.test(escapeHtml("<script>alert(1)</script>")));  // < > үлдэхгүй

// debounce
let calls = 0;
const d = debounce(() => calls++, 50);
d(); d(); d();
setTimeout(() => {
    assert.strictEqual(calls, 1);
    console.log("Бүх тест амжилттай ✔");
}, 120);
