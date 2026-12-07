import type { SkillCategory, Technology } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    title: "Software Engineering",
    skills: ["Python", "Node.js", "React", "Tailwind CSS", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Data Analytics and Business Intelligence",
    skills: [
      "Power BI",
      "Excel",
      "Tableau",
      "Financial Reporting",
      "Financial Reconciliation",
    ],
  },
  {
    title: "Artificial Intelligence and Machine Learning",
    skills: [],
  },
  {
    title: "Databases and Backend Development",
    skills: ["PostgreSQL", "SQL"],
  },
  {
    title: "Automation and Educational Technology",
    skills: [
      "Google Sheets",
      "Google Apps Script",
      "Assessment Administration Automation",
      "Data Validation",
      "Protected Assessment Records",
      "Assessment Moderation",
    ],
  },
  {
    title: "Digital Transformation and Leadership",
    skills: [
      "Financial Administration",
      "Payroll Disbursement",
      "Operational Oversight",
    ],
  },
];

export const technologies: Technology[] = [
  { name: "Power BI", category: "Data Analytics and Business Intelligence" },
  { name: "Excel", category: "Data Analytics and Business Intelligence" },
  { name: "PostgreSQL", category: "Databases and Backend Development" },
  { name: "Tableau", category: "Data Analytics and Business Intelligence" },
  { name: "Python", category: "Software Engineering" },
  { name: "Node.js", category: "Software Engineering" },
  { name: "React", category: "Software Engineering" },
  { name: "Tailwind CSS", category: "Software Engineering" },
  { name: "TypeScript", category: "Software Engineering" },
  { name: "HTML5", category: "Software Engineering" },
  { name: "CSS3", category: "Software Engineering" },
  { name: "SQL", category: "Databases and Backend Development" },
  { name: "Google Sheets", category: "Automation and Educational Technology" },
  { name: "Google Apps Script", category: "Automation and Educational Technology" },
];
