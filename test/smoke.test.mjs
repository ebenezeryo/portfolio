import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { readFile } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { resolve } from "node:path";
import { after, before, test } from "node:test";
import { setTimeout as sleep } from "node:timers/promises";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const typescript = require("typescript");
const nextCli = resolve(projectRoot, "node_modules", "next", "dist", "bin", "next");
let server;
let serverOutput = "";
let homepageUrl;

async function loadProjectRecords() {
  const source = await readFile(resolve(projectRoot, "content/projects.ts"), "utf8");
  const { outputText } = typescript.transpileModule(source, {
    compilerOptions: {
      module: typescript.ModuleKind.CommonJS,
      target: typescript.ScriptTarget.ES2022,
    },
  });
  const moduleInstance = { exports: {} };
  runInNewContext(outputText, {
    exports: moduleInstance.exports,
    module: moduleInstance,
  });
  return moduleInstance.exports.projects;
}

async function getAvailablePort() {
  const probe = createServer();
  await new Promise((resolveListen, rejectListen) => {
    probe.once("error", rejectListen);
    probe.listen(0, "127.0.0.1", resolveListen);
  });

  const address = probe.address();
  if (!address || typeof address === "string") {
    throw new Error("Could not determine an available local port.");
  }

  await new Promise((resolveClose, rejectClose) => {
    probe.close((error) => {
      if (error) {
        rejectClose(error);
      } else {
        resolveClose();
      }
    });
  });
  return address.port;
}

before(async () => {
  const port = await getAvailablePort();
  homepageUrl = `http://127.0.0.1:${port}/`;
  server = spawn(
    process.execPath,
    [nextCli, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: projectRoot,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
      windowsHide: true,
    },
  );

  server.stdout.setEncoding("utf8");
  server.stderr.setEncoding("utf8");
  server.stdout.on("data", (chunk) => {
    serverOutput = `${serverOutput}${chunk}`.slice(-8000);
  });
  server.stderr.on("data", (chunk) => {
    serverOutput = `${serverOutput}${chunk}`.slice(-8000);
  });

  const deadline = Date.now() + 90_000;
  let lastConnectionError;
  while (Date.now() < deadline) {
    if (server.exitCode !== null) {
      throw new Error(`Next.js production server exited early.\n${serverOutput}`);
    }

    try {
      const response = await fetch(homepageUrl, {
        signal: AbortSignal.timeout(1_500),
      });
      if (response.ok) {
        return;
      }
    } catch (error) {
      lastConnectionError = error;
    }

    await sleep(250);
  }

  throw new Error(
    `Next.js production server did not become ready.\n${serverOutput}`,
    { cause: lastConnectionError },
  );
});

after(async () => {
  if (server && server.exitCode === null) {
    server.kill();
    await sleep(500);
  }
});

test("homepage responds with portfolio navigation and featured projects", async () => {
  const response = await fetch(homepageUrl);
  assert.equal(response.status, 200);

  const projects = await loadProjectRecords();
  const html = await response.text();
  for (const expected of [
    'href="/projects"',
    "<main>",
    'id="projects"',
    "Featured Projects",
    "Ebenezer Oluwafemi",
    "Technical Competencies",
    "RMS Titanic Analysis",
    "Get In Touch",
    "Quick Links",
    "Technology &amp; Digital Transformation Professional",
    "Chief Administrator / Data Analyst",
    "Blooming Greens High School",
    "October 2025 – Present",
    "January 2025 – Present",
    "Manage salary disbursement for both BIZAA and Jimeto Bakery staff.",
    "Chrisland Schools Limited",
    "ICT Teacher / Data Analyst",
    "November 2014 – January 2024",
    "Promoted to Assistant Supervisor in September 2023.",
    "Financial Reporting",
    "Financial Administration",
    "Payroll Disbursement",
    "Operational Oversight",
    "DOVET Educational Technology Platform",
    "Academic Assessment and Moderation Automation",
    'aria-label="Toggle dark theme"',
  ]) {
    assert.ok(html.includes(expected), `Expected homepage HTML to include ${expected}.`);
  }
  assert.doesNotMatch(html, /\bhref=""/);
  assert.doesNotMatch(html, /href="tel:/i);
  assert.doesNotMatch(html, /<form\b/i);
  assert.doesNotMatch(html, /instagram\.com|Instagram/);

  const sectionIds = new Set(
    Array.from(html.matchAll(/\bid="([^"]+)"/g), ([, id]) => id),
  );
  const anchors = Array.from(html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g), ([, href]) => href);
  const implementedRoutes = new Set([
    "/",
    "/about",
    "/experience",
    "/projects",
    "/contact",
    "/credentials",
    "/music",
    "/resume",
  ]);
  const projectSlugs = new Set(Array.from(projects, ({ slug }) => slug));
  for (const href of anchors) {
    if (href.startsWith("#")) {
      assert.ok(sectionIds.has(href.slice(1)), `Expected anchor target ${href} to exist.`);
    } else if (href.startsWith("/#")) {
      assert.ok(sectionIds.has(href.slice(2)), `Expected anchor target ${href} to exist.`);
    } else if (implementedRoutes.has(href)) {
      continue;
    } else if (href.startsWith("/projects/") && projectSlugs.has(href.slice("/projects/".length))) {
      continue;
    } else if (href.startsWith("/") && href !== "/") {
      assert.fail(`Unexpected link to an unimplemented internal route: ${href}`);
    } else {
      assert.match(href, /^(?:https?:\/\/|mailto:)/, `Unexpected navigation destination: ${href}`);
    }
  }
});

test("every project detail route is generated and listed in the sitemap", async () => {
  const projects = await loadProjectRecords();
  const sitemapResponse = await fetch(new URL("/sitemap.xml", homepageUrl));
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();

  assert.equal(Array.from(sitemap.matchAll(/<loc>/g)).length, 8 + projects.length);
  for (const project of projects) {
    const route = `/projects/${project.slug}`;
    assert.ok(sitemap.includes(route), `Expected ${route} in the sitemap.`);
    const response = await fetch(new URL(route, homepageUrl));
    assert.equal(response.status, 200, `Expected ${route} to render successfully.`);
  }
});

test("flagship project detail pages show evidence boundaries and confirmed scope", async () => {
  const [dovetResponse, assessmentResponse, bizaaResponse] = await Promise.all([
    fetch(new URL("/projects/dovet-educational-technology-platform", homepageUrl)),
    fetch(new URL("/projects/academic-assessment-and-moderation-automation", homepageUrl)),
    fetch(new URL("/projects/bizaa-financial-reporting-and-accounting-system", homepageUrl)),
  ]);
  const [dovet, assessment, bizaa] = await Promise.all([
    dovetResponse.text(),
    assessmentResponse.text(),
    bizaaResponse.text(),
  ]);

  assert.match(dovet, /DOVET Educational Technology Platform/);
  assert.match(dovet, /Repository findings/);
  assert.match(dovet, /Owner-confirmed intended scope/);
  assert.match(dovet, /in development/);
  assert.match(assessment, /Teacher-specific access controls/);
  assert.match(assessment, /Administrative moderation workflows/);
  assert.match(bizaa, /Semi-annual financial carry-forwards/);
  assert.match(bizaa, /Salary disbursement for BIZAA and Jimeto Bakery staff/);
});

test("deferred routes are not published as empty pages", async () => {
  const response = await fetch(new URL("/credentials/not-implemented", homepageUrl));
  assert.equal(response.status, 404);
});

test("implemented public routes respond successfully", async () => {
  for (const route of [
    "/about",
    "/experience",
    "/projects",
    "/projects/rms-titanic-analysis",
    "/contact",
    "/credentials",
    "/music",
    "/resume",
  ]) {
    const response = await fetch(new URL(route, homepageUrl));
    assert.equal(response.status, 200, `Expected implemented route ${route} to be available.`);
  }
});

test("invalid project slugs return 404", async () => {
  const response = await fetch(new URL("/projects/not-a-real-project", homepageUrl));
  assert.equal(response.status, 404);
});

test("SEO endpoints are generated", async () => {
  const [sitemapResponse, robotsResponse] = await Promise.all([
    fetch(new URL("/sitemap.xml", homepageUrl)),
    fetch(new URL("/robots.txt", homepageUrl)),
  ]);

  assert.equal(sitemapResponse.status, 200);
  assert.match(sitemapResponse.headers.get("content-type") ?? "", /xml/);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /ebenezeroluwafemiportfolio\.vercel\.app\/projects\/bizaa-financial-reporting-and-accounting-system/);

  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  assert.match(robots, /Sitemap:/);
});

test("the implemented icon route is available", async () => {
  const response = await fetch(new URL("/icon", homepageUrl));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^image\//);
});
