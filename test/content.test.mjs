import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { runInNewContext } from "node:vm";
import { resolve } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const projectRoot = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);
const typescript = require("typescript");
const toPlainValue = (value) => JSON.parse(JSON.stringify(value));

async function loadTypeScriptModule(relativePath, resolvedModules = {}) {
  const source = await readFile(resolve(projectRoot, relativePath), "utf8");
  const { outputText, diagnostics } = typescript.transpileModule(source, {
    compilerOptions: {
      module: typescript.ModuleKind.CommonJS,
      target: typescript.ScriptTarget.ES2022,
    },
    reportDiagnostics: true,
  });
  const errors = diagnostics.filter(
    (diagnostic) => diagnostic.category === typescript.DiagnosticCategory.Error,
  );
  assert.deepEqual(errors, [], `Expected ${relativePath} to transpile without errors.`);

  const moduleInstance = { exports: {} };
  const moduleRequire = (specifier) => resolvedModules[specifier] ?? require(specifier);
  runInNewContext(outputText, {
    exports: moduleInstance.exports,
    module: moduleInstance,
    require: moduleRequire,
    URL,
  });
  return moduleInstance.exports;
}

async function listSourceFiles(relativePath) {
  const absolutePath = resolve(projectRoot, relativePath);
  const entries = await readdir(absolutePath, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const childPath = resolve(absolutePath, entry.name);
      if (entry.isDirectory()) {
        return listSourceFiles(resolve(relativePath, entry.name));
      }
      return /\.(?:tsx?|css)$/.test(entry.name) ? [childPath] : [];
    }),
  );
  return nestedFiles.flat();
}

const expectedProjectTitles = [
  "RMS Titanic Analysis",
  "Unicorn Companies Analysis",
  "Stockholm Cholera Outbreak Analysis",
  "COVID-19 Impact on Airport Traffic",
  "Olist Brazilian e-commerce",
  "Historical Stock Price",
  "Bitcoin Historical",
  "Mexico Restaurants Rating ",
  "World Energy Consumption",
  "Airline Flight Delays and Cancellations",
  "Interactive Sales Dashboard",
  "WixSin Company Sales Dashboard",
  "Global Shark Attacks Analysis",
  "COVID-19 NCDC Report Analysis",
  "WHO COVID-19 GLOBAL REPORT ANALYSIS",
  "NYC Taxi Trips Analysis",
  "Sales Analysis for Godswill Enterprise",
  "Spotify Clone",
  "Walmart Clone",
  "Memorial Web App",
  "CBT Examination System",
];

test("all 21 original project records are retained", async () => {
  const { projects } = await loadTypeScriptModule("content/projects.ts");

  assert.equal(projects.length, 24);
  assert.deepEqual(
    Array.from(projects.slice(0, 21), ({ id }) => id),
    Array.from({ length: 21 }, (_, index) => index + 1),
  );
  assert.deepEqual(
    Array.from(projects.slice(0, 21), ({ title }) => title),
    expectedProjectTitles,
  );
  assert.equal(projects[21].title, "BIZAA Financial Reporting and Accounting System");
  assert.equal(projects[21].category, "Financial Administration");
  assert.equal(projects[22].title, "DOVET Educational Technology Platform");
  assert.equal(projects[23].title, "Academic Assessment and Moderation Automation");
  assert.equal(projects.filter(({ category }) => category === "Power BI").length, 14);
  assert.equal(projects.filter(({ category }) => category === "Excel").length, 2);
  assert.equal(projects.filter(({ category }) => category === "SQL").length, 1);
  assert.equal(projects.filter(({ category }) => category === "Frontend").length, 4);
});

test("flagship projects are ordered by the central featured-project model", async () => {
  const contentModule = await loadTypeScriptModule("content/projects.ts");
  const projectsModule = await loadTypeScriptModule("lib/projects.ts", {
    "@/content/projects": contentModule,
  });
  const { projects } = contentModule;
  const { getFeaturedProjects } = projectsModule;
  const featured = Array.from(getFeaturedProjects());

  assert.deepEqual(
    featured.slice(0, 4).map(({ id }) => id),
    [23, 22, 24, 21],
  );
  assert.equal(projects.find(({ id }) => id === 18).featured, false);
  assert.equal(projects.length, 24);
});

test("flagship case studies distinguish repository evidence from owner-confirmed scope", async () => {
  const { projects } = await loadTypeScriptModule("content/projects.ts");
  const dovet = projects.find(({ id }) => id === 23);
  const bizaa = projects.find(({ id }) => id === 22);
  const assessment = projects.find(({ id }) => id === 24);

  assert.equal(dovet.status, "in-development");
  assert.equal(dovet.githubUrl, "https://github.com/ebenezeryo/dovet");
  assert.equal(dovet.liveDemoUrl, "https://dovetapp.vercel.app/login");
  assert.ok(dovet.repositoryFindings.some((item) => /Supabase migrations/.test(item)));
  assert.ok(dovet.ownerConfirmedFutureScope.some((item) => /entrance examination/.test(item)));
  assert.match(dovet.implementationNote, /not independently tested/);

  assert.ok(bizaa.ownerConfirmedCapabilities.some((item) => /annual income and expenditure/i.test(item)));
  assert.ok(bizaa.ownerConfirmedCapabilities.some((item) => /salary disbursement/i.test(item)));
  assert.match(bizaa.implementationNote, /financial figures.*bank details.*staff records/i);

  assert.deepEqual(
    Array.from(assessment.ownerConfirmedCapabilities),
    [
      "Automated subject-sheet creation.",
      "Student-record population.",
      "Assessment score calculations, including continuous assessment and examination totals.",
      "Teacher-specific access controls.",
      "Data validation and protected assessment records.",
      "Administrative moderation workflows.",
    ],
  );
  assert.match(assessment.implementationNote, /no school data/i);
});

test("project identifiers and slugs are unique and URL-safe", async () => {
  const { projects } = await loadTypeScriptModule("content/projects.ts");
  const ids = Array.from(projects, ({ id }) => id);
  const slugs = Array.from(projects, ({ slug }) => slug);

  assert.equal(new Set(ids).size, projects.length);
  assert.equal(new Set(slugs).size, projects.length);
  assert.ok(slugs.every((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)));
  for (const project of projects) {
    for (const media of project.media) {
      await access(resolve(projectRoot, "public", media.src.slice(1)));
    }
  }
});

test("optional project actions omit missing URLs and reject invalid destinations", async () => {
  const { getProjectActions } = await loadTypeScriptModule("lib/project-actions.ts");
  const project = {
    id: 1,
    slug: "example",
    title: "Example",
    summary: "Example project",
    category: "Data",
    tags: [],
    featured: false,
    media: [],
  };

  assert.deepEqual(toPlainValue(getProjectActions(project)), []);
  assert.deepEqual(
    toPlainValue(getProjectActions({ ...project, githubUrl: "https://github.com/example/project" })),
    [{ label: "GitHub", href: "https://github.com/example/project" }],
  );
  assert.throws(
    () => getProjectActions({ ...project, liveDemoUrl: "not-a-url" }),
    /invalid Live Demo URL/,
  );
  assert.throws(
    () => getProjectActions({ ...project, liveDemoUrl: "javascript:alert(1)" }),
    /unsupported Live Demo URL/,
  );
});

test("all populated project destinations are valid web URLs", async () => {
  const [{ projects }, { getProjectActions }] = await Promise.all([
    loadTypeScriptModule("content/projects.ts"),
    loadTypeScriptModule("lib/project-actions.ts"),
  ]);

  for (const project of projects) {
    assert.doesNotThrow(
      () => getProjectActions(project),
      `Expected project "${project.slug}" to have only valid web destinations.`,
    );
  }
});

test("profile exposes only the approved public email and social destinations", async () => {
  const { profile } = await loadTypeScriptModule("content/profile.ts");

  assert.equal(Object.hasOwn(profile.contact, "phone"), false);
  assert.equal(profile.contact.email, "ebenezery.oluwafemi@gmail.com");
  assert.deepEqual(
    toPlainValue(profile.socialLinks),
    [
      { platform: "github", label: "GitHub", href: "https://github.com/ebenezeryo" },
      {
        platform: "linkedin",
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/ebeneezeroluwafemi/",
      },
    ],
  );
});

test("professional identity is consistent across the shared shell and metadata", async () => {
  const { profile } = await loadTypeScriptModule("content/profile.ts");
  const [header, footer, layout, icon] = await Promise.all(
    ["components/layout/Header.tsx", "components/layout/Footer.tsx", "app/layout.tsx", "app/icon.tsx"]
      .map((path) => readFile(resolve(projectRoot, path), "utf8")),
  );

  assert.equal(profile.name, "Ebenezer Oluwafemi");
  assert.equal(profile.headline, "Technology & Digital Transformation Professional");
  assert.match(header, /profile\.name/);
  assert.match(header, />EO</);
  assert.doesNotMatch(header, /FaCode|<\/>/);
  assert.match(footer, /profile\.headline/);
  assert.match(layout, /applicationName: profile\.name/);
  assert.match(icon, /\bEO\b/);
  assert.doesNotMatch(icon, /linear-gradient/i);
});

test("Chrisland role and promotion use the owner-confirmed history", async () => {
  const { employmentHistory } = await loadTypeScriptModule("content/experience.ts");
  const chrisland = employmentHistory.find(({ company }) => company === "Chrisland Schools Limited");

  assert.deepEqual(toPlainValue(chrisland), {
    id: 4,
    title: "ICT Teacher / Data Analyst",
    company: "Chrisland Schools Limited",
    period: "November 2014 – January 2024",
    description: ["Promoted to Assistant Supervisor in September 2023."],
  });
  assert.ok(
    employmentHistory.every(({ title }) => title !== "Junior Data Analyst"),
  );
});

test("competencies contain no arbitrary proficiency ratings", async () => {
  const { skillCategories, technologies } = await loadTypeScriptModule("content/technical-skills.ts");
  const expectedCategories = [
    "Software Engineering",
    "Data Analytics and Business Intelligence",
    "Artificial Intelligence and Machine Learning",
    "Databases and Backend Development",
    "Automation and Educational Technology",
    "Digital Transformation and Leadership",
  ];

  assert.deepEqual(
    Array.from(skillCategories, ({ title }) => title),
    expectedCategories,
  );
  assert.ok(technologies.every(({ name }) => skillCategories.some(({ skills }) => skills.includes(name))));
  assert.ok(skillCategories.every(({ skills }) => Array.isArray(skills)));
  assert.doesNotMatch(
    await readFile(resolve(projectRoot, "components/sections/Skills.tsx"), "utf8"),
    /\d+(?:\.\d+)?%|progressbar|\.level\b/i,
  );

  const dataAndBi = skillCategories.find(
    ({ title }) => title === "Data Analytics and Business Intelligence",
  );
  const leadership = skillCategories.find(
    ({ title }) => title === "Digital Transformation and Leadership",
  );
  const automation = skillCategories.find(
    ({ title }) => title === "Automation and Educational Technology",
  );
  assert.ok(dataAndBi.skills.includes("Financial Reporting"));
  assert.ok(dataAndBi.skills.includes("Financial Reconciliation"));
  assert.ok(leadership.skills.includes("Financial Administration"));
  assert.ok(leadership.skills.includes("Payroll Disbursement"));
  assert.ok(leadership.skills.includes("Operational Oversight"));
  assert.ok(automation.skills.includes("Google Sheets"));
  assert.ok(automation.skills.includes("Google Apps Script"));
});

test("public application source contains no decorative gradient implementations", async () => {
  const sourcePaths = [
    ...(await listSourceFiles("app")),
    ...(await listSourceFiles("components")),
    ...(await listSourceFiles("content")),
    resolve(projectRoot, "tailwind.config.ts"),
  ];
  const sources = await Promise.all(sourcePaths.map((path) => readFile(path, "utf8")));

  for (const [index, source] of sources.entries()) {
    assert.doesNotMatch(
      source,
      /linear-gradient|bg-gradient|gradient__text|--gradient-/i,
      `Unexpected gradient styling in ${sourcePaths[index]}.`,
    );
  }
});

test("disputed duplicate Power BI report links are not public project actions", async () => {
  const { projects } = await loadTypeScriptModule("content/projects.ts");

  assert.equal(projects.length, 24);
  assert.equal(projects[21].title, "BIZAA Financial Reporting and Accounting System");
  for (const id of [3, 4, 7, 10]) {
    const project = projects.find((record) => record.id === id);
    assert.ok(project, `Expected project ${id} to remain in the inventory.`);
    assert.equal(project.liveDemoUrl, undefined);
  }
});

test("both current appointments use only owner-confirmed details", async () => {
  const { employmentHistory } = await loadTypeScriptModule("content/experience.ts");
  const currentAppointments = Array.from(employmentHistory)
    .filter(({ period }) => period.includes("Present"))
    .map(({ title, company, period }) => ({ title, company, period }));

  assert.deepEqual(toPlainValue(currentAppointments), [
    {
      title: "Chief Administrator / Data Analyst",
      company: "Jimeto Group of Companies",
      period: "October 2025 – Present",
    },
    {
      title: "Key Stage 4 and Digital Learning Coordinator / HOD Technology / ICT Teacher",
      company: "Blooming Greens High School",
      period: "January 2025 – Present",
    },
  ]);
  for (const appointment of Array.from(employmentHistory).filter(({ period }) =>
    period.includes("Present"),
  )) {
    assert.equal("technologies" in appointment, false);
  }

  const jimeto = employmentHistory.find(
    ({ company }) => company === "Jimeto Group of Companies",
  );
  assert.deepEqual(toPlainValue(jimeto.description), [
    "Collaborated with the BIZAA founder to develop accounting and financial reporting templates.",
    "Reviewed monthly BIZAA staff workflow reports.",
    "Provided constructive operational feedback.",
    "Manage salary disbursement for both BIZAA and Jimeto Bakery staff.",
  ]);
  assert.doesNotMatch(
    jimeto.description.join(" "),
    /tax calculation|statutory deduction|full payroll processing/i,
  );
});

test("music data contains the approved foundation without invented works or experience", async () => {
  const educationModule = await loadTypeScriptModule("content/education.ts");
  const { musicPortfolio } = await loadTypeScriptModule("content/music.ts", {
    "@/content/education": educationModule,
  });

  assert.deepEqual(toPlainValue(musicPortfolio.instruments), [
    "Piano",
    "Guitar",
    "Trumpet",
    "Drums",
  ]);
  assert.deepEqual(toPlainValue(musicPortfolio.theoryTopics), [
    "Music theory",
    "Harmony",
    "Chord progressions",
  ]);
  assert.deepEqual(toPlainValue(musicPortfolio.software), ["MuseScore", "Sibelius"]);
  assert.equal(musicPortfolio.education[0].qualification, "Diploma in Music");
  assert.equal(musicPortfolio.education[0].period, "May 2022");
  assert.equal(musicPortfolio.leadershipExperience.length, 0);
  assert.equal(musicPortfolio.instrumentalInstruction.length, 0);
  assert.equal(musicPortfolio.works.length, 0);
  assert.equal(musicPortfolio.evidence.length, 0);
});

test("the root layout is shared shell and the home page owns section composition", async () => {
  const [layout, page] = await Promise.all([
    readFile(resolve(projectRoot, "app/layout.tsx"), "utf8"),
    readFile(resolve(projectRoot, "app/page.tsx"), "utf8"),
  ]);

  assert.match(layout, /<Header\s*\/>/);
  assert.match(layout, /\{children\}/);
  assert.match(layout, /<Footer\s*\/>/);
  for (const section of ["About", "Contact", "Experience", "Hero", "Projects", "Skills", "Technologies"]) {
    assert.doesNotMatch(layout, new RegExp(`components/(?:sections|projects)/${section}`));
  }
  assert.match(page, /<main>/);
  for (const section of ["About", "Contact", "Experience", "Hero", "Projects", "Skills", "Technologies"]) {
    assert.match(page, new RegExp(`components/(?:sections|projects)/${section}`));
  }
});
