import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html", host: "localhost" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

const domains = [
  "hotel-elbrivera.de",
  "hotelmetropolis.in",
  "hotel-golden-pearl.vercel.app",
  "ratswaage-hotel-magdeburg.vercel.app",
  "langbar-berlin-concept.vercel.app",
  "langbar-berlin-concept-2.vercel.app",
  "ambur.co.in",
  "synterra-technologies.vercel.app",
  "crickroo.com",
  "hormonenutritionclinic.com",
  "tripundtechnologies.in",
  "afsnationalaihackathon.vercel.app",
  "veer-pratap-singh-portfolio.vercel.app",
];

for (const [pathname, lang, headline, other] of [
  ["/", "de", "Wir schaffen digitale Erlebnisse, mit denen Unternehmen wachsen.", "/en"],
  ["/en", "en", "We build digital experiences that grow businesses.", "/"],
]) {
  test(`server-renders ${pathname} in ${lang}`, async () => {
    const response = await render(pathname);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

    const html = await response.text();
    assert.ok(html.includes(`<html lang="${lang}"`));
    assert.ok(html.includes(headline));
    assert.ok(html.includes(`href="${other}" hrefLang=`));
    assert.match(html, /Veer Pratap Singh/);
    assert.match(html, /Inderpreet Singh/);
    assert.match(html, /mailto:sivave\.studio@gmail\.com/);
    assert.equal(html.match(/<article class="project-card/g)?.length, 13);
    for (const domain of domains) assert.ok(html.includes(domain), domain);

    // Removed sections, the old name and the old contact stay gone.
    assert.doesNotMatch(html, /RAAS Hotels|\/research|across India|V\+I|offic@gmail|<iframe/);
    assert.doesNotMatch(html, /www2\.hotel-elbrivera|Das Elb|daselb\.com|Singh Laly|Intellia|Munich|Cologne/);
  });
}

test("removes starter-only assets", async () => {
  const packageJson = await readFile(new URL("../package.json", import.meta.url), "utf8");
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  await assert.rejects(
    access(new URL("../app/_sites-preview/SkeletonPreview.tsx", import.meta.url)),
  );
});
