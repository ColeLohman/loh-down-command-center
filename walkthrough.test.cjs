const { test } = require("node:test");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const { chromium } = require("@playwright/test");

for (const width of [390, 1366]) {
  test("Review lifecycle and handoff map at " + width + "px", async t => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width, height: 900 }, offline: true });
    page.setDefaultTimeout(5000);
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(pathToFileURL("index.html").href);
    const text = id => page.locator("#" + id).innerText();
    const click = id => page.locator("#" + id).click();
    assert.match(await text("detail"), /12 pilot installations/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await click("change");
    assert.equal(await text("label"), "Recheck required");
    assert.match(await text("copy"), /12 pilots to 8/);
    await click("next");
    assert.match(await text("label"), /reconcile source first/);
    await click("next");
    assert.match(await text("detail"), /12 pilot installations/);
    await click("revision");
    assert.match(await text("returned"), /8 installations/);
    assert.equal(await text("recipient"), "Platform Risk Sentinel");
    await click("forward");
    assert.equal(await text("role"), "Platform Risk Sentinel");
    assert.match(await text("returned"), /stale input/);
    await click("previous");
    assert.equal(await page.isDisabled("#previous"), true);
    const path = new Set();
    for (let i = 0; i < 8; i++) {
      path.add(await text("role"));
      if (i < 7) await click("forward");
    }
    assert.equal(path.size, 8);
    assert.equal(await text("recipient"), "End of example");
    await click("original");
    assert.match(await text("returned"), /12 installations/);
    assert.deepEqual(errors, []);
  });
}

for (const width of [390, 1366]) {
  test("Engineering Notes and replay at " + width + "px", async t => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({viewport: {width, height:900}, offline:true});
    page.setDefaultTimeout(5000);
    await page.goto(pathToFileURL("index.html").href);
    await page.getByRole("link", {name:"Engineering Notes"}).click();
    const index = page.url();
    assert.equal(await page.locator("a.card").count(), 3);
    for (let i=0;i<3;i++) {
      await page.locator("a.card").nth(i).click();
      assert.equal(await page.locator("article figure").count(), 1);
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth), true);
      if (i < 2) await page.goto(index);
    }
    for (const [i,time,last] of [[0,"12:00","12:00"],[1,"1:00","1:00"],[2,"2:00","1:00"]]) {
      await page.locator(".timeline button").nth(i).click();
      assert.equal(await page.innerText("#processed"), time);
      assert.equal(await page.innerText("#confirmed"), last);
    }
  });
}
