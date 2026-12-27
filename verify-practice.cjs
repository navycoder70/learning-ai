const { chromium } = require("playwright-core"),
  fs = require("node:fs"),
  assert = require("node:assert/strict"),
  http = require("node:http");
async function check() {
  const server = http.createServer((req, res) => {
    const f =
      new URL(req.url, "http://localhost").pathname.slice(1) || "index.html";
    const type = {
      html: "text/html",
      js: "text/javascript",
      css: "text/css",
      woff2: "font/woff2",
      svg: "image/svg+xml",
      png: "image/png",
      json: "application/json",
    }[f.split(".").pop()];
    if (
      !type ||
      !/^[\w./-]+$/.test(f) ||
      f.includes("..") ||
      !fs.existsSync(f)
    ) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader("Content-Type", type);
    fs.createReadStream(f).pipe(res);
  });
  if (!process.argv[2])
    await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const url =
    process.argv[2] || "http://127.0.0.1:" + server.address().port + "/";
  let b;
  try {
    b = await chromium.launch({ channel: process.env.BROWSER || "msedge" });
    const p = await b.newPage(),
      errors = [];
    p.setDefaultTimeout(6500);
    p.on("pageerror", (e) => {
      errors.push(e.message);
      console.error(e.message);
    });
    const el = (id) =>
        p.locator(
          ["ana", "algoritma", "dil-modeli", "ajan-kur"].includes(id)
            ? "#" + id
            : "main>section:not([hidden]) #" + id,
        ),
      click = (id) => el(id).click(),
      read = (id) => el(id).innerText();
    await p.goto(url + "#algoritma", { waitUntil: "domcontentloaded" });
    await el("problem").waitFor();
    const exercises = await p.evaluate(
      async () => (await import("./practice/exercises.js")).exercises,
    );
    async function solve(code) {
      await el("code").fill(code);
      await click("run");
      await p.locator("#algoritma #run:enabled").waitFor();
      return p.locator("#algoritma #report").innerText();
    }
    assert.match(await solve("return undefined"), /0 \//);
    assert.match(await solve("while(true){}"), /Süre/);
    let tests = 0;
    for (const [i, row] of exercises.entries()) {
      await el("problem").selectOption(String(i));
      assert.match(await solve(row[7]), /Tebrikler/, row[0]);
      tests += row[6].length;
    }
    console.log(tests, "algorithm tests");
    await p.reload();
    await el("problem").waitFor();
    assert.equal(await p.locator("#algoritma #score").innerText(), "12 / 12");

    await p.goto(url + "#dil-modeli");
    await el("raw").fill("az");
    await click("prepare");
    assert.match(await read("invalid"), /500/);
    await click("reset");
    await click("prepare");
    await click("train");
    await el("infer").waitFor({ timeout: 15000 });
    await el("temp").evaluate((x) => {
      x.value = 0.5;
      x.dispatchEvent(new Event("input"));
    });
    await click("generate");
    assert.ok(await read("generated"));
    assert.equal(await p.locator("#dist progress").count(), 5);
    const [download] = await Promise.all([
      p.waitForEvent("download"),
      click("export"),
    ]);
    assert.ok(JSON.parse(fs.readFileSync(await download.path())).weights);
    console.log(await read("compare"));
    await p.goto(url + "#ajan-kur");
    await click("start");
    assert.equal(await read("points"), "0 / 3");
    await el("target").fill("10");
    await el("rule").selectOption("less");
    await click("step");
    assert.equal(await p.locator("#ajan-kur #log li").count(), 1);
    await click("start");
    await click("advance");
    for (const id of ["stock", "send"]) await click(id);
    await click("start");
    assert.match(await read("result"), /engellendi/);
    await click("ask");
    await click("start");
    await click("reject");
    assert.match(await read("result"), /reddedildi/);
    await click("start");
    await click("approve");
    await click("advance");
    await click("alert");
    await click("start");
    assert.equal(await read("points"), "3 / 3");
    for (const width of [360, 1280]) {
      await p.setViewportSize({ width, height: 800 });
      for (const id of ["algoritma", "dil-modeli", "ajan-kur", "ana"]) {
        await p.goto(url + "#" + id);
        await el(id).waitFor();
        assert.ok(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          id + " " + width,
        );
      }
    }
    console.log(await p.locator("#ana [data-practice-links]").innerText());
    assert.deepEqual(errors, []);
  } finally {
    await b?.close();
    server.close();
  }
}
check().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
