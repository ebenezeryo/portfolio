import type { Project, ProjectStatus, ProjectType } from "@/types/portfolio";

interface LegacyProjectRecord {
  id: number;
  title: string;
  description: string;
  thumbnailUrl: string;
  link?: string;
  linkedin?: string;
  category: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  projectType?: ProjectType;
  status?: ProjectStatus;
  technologies?: string[];
  detailedDescription?: string;
  solution?: string;
  contribution?: string;
  architecture?: string;
  repositoryFindings?: string[];
  ownerConfirmedCapabilities?: string[];
  ownerConfirmedFutureScope?: string[];
  implementationNote?: string;
}

const featuredProjectOrder: Record<number, number> = {
  23: 1,
  22: 2,
  24: 3,
  21: 4,
  1: 5,
  3: 6,
  6: 7,
};
const disputedReportLinkIds = new Set([3, 4, 7, 10]);

const projectRecords: LegacyProjectRecord[] = [
    {
    id: 1,
    title: 'RMS Titanic Analysis',
    description: 'This report analyzes the demographics and survival rates of passengers on the RMS Titanic, with a focus on the impact of age and gender on survival rates. Recommendations are provided based on the findings to improve safety measures in maritime travel.',
    thumbnailUrl: '/Images/Titanic Survival Analysis.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiODFjN2IwNzMtZTMwMS00MzllLWE0YmQtZTI2ZWM1MWZhYTI1IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin: 'https://www.linkedin.com/posts/ebenco_project4-powerbi-titanic-activity-7182855837646786560-Bgdh?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 2,
    title: 'Unicorn Companies Analysis',
    description: 'This report analyzes the performance and trends of unicorn companies across various years and countries. We will focus on key metrics such as the count of companies and their valuation.',
    thumbnailUrl: '/Images/Unicorn Companies.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiNjgwYmYyM2MtMzg4MS00NGY2LTllMTQtYWRiZGZlZGEzYWFjIiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9&pageName=ReportSection',
    linkedin:'https://www.linkedin.com/posts/ebenco_project3-dataanalyst-dataanalysis-activity-7182849462887714816-zaSu?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  
  },
  {
    id: 3,
    title: 'Stockholm Cholera Outbreak Analysis',
    description: 'This report provides an analysis of the cholera outbreak, focusing on the distribution of cases and fatalities across different age groups and genders over a 10-month period. Key findings are highlighted, and recommendations are provided to address the outbreak more effectively.',
    thumbnailUrl: '/Images/Cholera Outbreak.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMTRlOTc4MDEtOTZlMC00ZmNiLWI3MGYtZmU3MDQyODNiZTY3IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project5-dataanalyst-excel-activity-7193412450082340864-oJQz?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 4,
    title: 'COVID-19 Impact on Airport Traffic',
    description: 'This report examines the impact of COVID-19 on airport traffic, focusing on variations in traffic volumes across different days of the week and months of the year. Key findings are presented along with recommendations for managing and optimizing airport operations in the context of ongoing fluctuations in passenger traffic.',
    thumbnailUrl: '/Images/COVID19 Impact on Airport Traffic.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMTRlOTc4MDEtOTZlMC00ZmNiLWI3MGYtZmU3MDQyODNiZTY3IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project6-dataanalyst-excel-activity-7198599238451138561-_C2O?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 5,
    title: 'Olist Brazilian e-commerce',
    description: 'The Olist Brazilian e-commerce platform has experienced significant growth over the past few years. In this analysis, we explore key trends related to order counts, language preferences, and customer distribution. Based on these findings, we provide actionable recommendations to enhance Olist’s performance.',
    thumbnailUrl: '/Images/Olist.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiYzZmZmE0MTUtYzZmOC00MTI4LTg0MmItNWNmNmZjZjkwMGQ0IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project7-dataanalyst-excel-activity-7198624045561499648-hVDv?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 6,
    title: 'Historical Stock Price',
    description: 'This report analyzes the historical stock prices and trading volumes of major companies over a specified period. The focus is on comparing trading volumes, examining trends in adjusted closing prices, and providing recommendations for investors based on these insights.',
    thumbnailUrl: '/Images/Historical Stock.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiNzQxYTc0NWEtODA4Ny00ZWZlLThmODYtNWMzN2JiOTIxN2ZhIiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project8-dataanalyst-excel-activity-7198665533334917120-Q-2o?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 7,
    title: 'Bitcoin Historical',
    description: 'This analysis explores the historical trends of Bitcoins market data from 2011 to 2021. Key metrics include the Sum of Weighted Price, Sum of Volume (Currency), and Sum of Volume (BTC). The analysis highlights significant trends and fluctuations within this period, providing insights into Bitcoins market behaviour.',
    thumbnailUrl: '/Images/BItcoin Historical.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMTRlOTc4MDEtOTZlMC00ZmNiLWI3MGYtZmU3MDQyODNiZTY3IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project9-dataanalyst-powerbi-activity-7198746368876670978-NAWi?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 8,
    title: 'Mexico Restaurants Rating ',
    description: 'This report analyzes the pricing and ratings of restaurants across various cities in Mexico. The focus is on understanding the distribution of restaurant prices, overall ratings, and the prevalence of smoking policies. Key findings are highlighted, and recommendations are provided for restaurant owners and stakeholders.',
    thumbnailUrl: '/Images/Mexico Restaurant.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiYTVmYzBhNjQtOGVmNy00ZDI5LThiNGMtZmU1MmYxNWVhYmQ0IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project10-dataanalyst-powerbi-activity-7199213299370995713-OZ81?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 9,
    title: 'World Energy Consumption',
    description: 'The analysis delves into global energy consumption trends, particularly focusing on electricity generation and its correlation with GDP. Notable shifts in GDP and energy consumption are observed, providing insights into economic and energy dynamics.',
    thumbnailUrl: '/Images/World Energy Comsumption.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiNDk3N2JhMDgtZTFiNC00ZGZkLWFjNDctYTA4NGY0NGYyZDBmIiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project11-powerbi-dataanalytics-activity-7199694784175702017-NsPL?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 10,
    title: 'Airline Flight Delays and Cancellations',
    description: 'This report provides an analysis of airline flight delays and cancellations for the year 2015. The analysis uses data from various airlines and states, cleans and transforms the data for accuracy, and presents insights and recommendations to improve flight operations.',
    thumbnailUrl: '/Images/Airlines Flight Delays.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMTRlOTc4MDEtOTZlMC00ZmNiLWI3MGYtZmU3MDQyODNiZTY3IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project12-powerbi-dataanalytics-activity-7199779615811190784-Yaiu?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 11,
    title: 'Interactive Sales Dashboard',
    description: 'The sales analysis dashboard provides a quick view of sales performance across various categories including region, customer, item, and salesperson. It highlights top performers and reveals trends in monthly and daily revenue. This information can be used by sales managers and business analysts to identify areas for improvement and make data-driven decisions.',
    thumbnailUrl: '/Images/Interactive Sales Dashboard.png',
    linkedin:'https://www.linkedin.com/posts/ebenco_project13-salesdashboard-dataanalysis-activity-7199891294796546050-UcvN?utm_source=share&utm_medium=member_desktop',
    category:'Excel'
  },
  {
    id: 12,
    title: 'WixSin Company Sales Dashboard',
    description: 'The WixSin Company sales dashboard offers a high-level view of their sales performance. It showcases the total revenue generated, along with the breakdown by category (Mix, Urban, Rural, Youth). Additionally, it highlights the top 5 best-selling products.',
    thumbnailUrl: '/Images/Sales Analysis for WixSin Company.png',
    linkedin:'https://www.linkedin.com/posts/ebenco_project2-activity-7173802811162292226-Ngkr?utm_source=share&utm_medium=member_desktop',
    category:'Excel'
  },
 
  {
    id: 13,
    title: 'Global Shark Attacks Analysis',
    description: 'This report analyzes global shark attack incidents, focusing on the distribution of attacks by shark species, the trend of attack cases over time, and monthly variations. Key findings are presented along with recommendations to enhance public safety and awareness.',
    thumbnailUrl: '/Images/Shark Attacks.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiZjY3MmUxODgtNmY5Yy00MTY5LWE4NDEtOWQwZjdiNzczYTAxIiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project14-sharkattackanalysis-tigershark-activity-7200165557311049728-at5I?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 14,
    title: 'COVID-19 NCDC Report Analysis',
    description: 'This report provides a high-level analysis of COVID-19 cases in Nigeria, based on data from the Nigeria Centre for Disease Control and Prevention (NCDC). ',
    thumbnailUrl: '/Images/COVID19 NCDC.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMjNjY2U3MTItZmIwNi00MDJmLWFlOTgtYjE1ZGQ4ZTdjOWMzIiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project15-project15-quantumanalyticsng-activity-7200581629726076931-w6Td?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 15,
    title: 'WHO COVID-19 GLOBAL REPORT ANALYSIS',
    description: 'The World Health Organization (WHO) COVID19 report presents a detailed analysis of COVID19 cases and deaths across different regions, countries, years, and months. This analysis highlights the critical areas of focus and the need for continued vigilance and strategic public health efforts to combat the COVID19 pandemic effectively.',
    thumbnailUrl: '/Images/WHO.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMThmMGVlYWQtYjA0OC00MTE2LTk0MzktMTA4YjNhNmU4MDRhIiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project16-covid19-who-activity-7200901122025259009-aN3S?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },
  {
    id: 16,
    title: 'NYC Taxi Trips Analysis',
    description: 'This analysis examines NYC taxi trips from 2017 to 2020, focusing on various trip attributes and patterns over this period. The data was processed using advanced query techniques to filter and transform the dataset, ensuring relevant and accurate insights.',
    thumbnailUrl: '/Images/NYC Taxi Trips Analysis.png',
    link: 'https://app.powerbi.com/view?r=eyJrIjoiMmM2NzljMzEtZWVmOC00ZjhlLTg2MTUtYmQ1YzM5MzhkYWM3IiwidCI6ImRmODY3OWNkLWE4MGUtNDVkOC05OWFjLWM4M2VkN2ZmOTVhMCJ9',
    linkedin:'https://www.linkedin.com/posts/ebenco_project17-finalproject-project17-activity-7201328539961327616-zNkI?utm_source=share&utm_medium=member_desktop',
    category:'Power BI'
  },{
    id: 17,
    title: 'Sales Analysis for Godswill Enterprise',
    description: 'The Godswill Enterprise sales dashboard provides a snapshot of their performance. It shows monthly sales trends with July being the highest. It also highlights Fall as the most profitable season and breaks down profits by age group (Adults highest) and gender (Males contribute more).',
    thumbnailUrl: '/Images/Sales Analysis for Godswill Enterprise.png',
    linkedin:'https://www.linkedin.com/posts/ebenco_dataanalyst-sql-postgres-activity-7177992099752001537-016X?utm_source=share&utm_medium=member_desktop',
    category:'SQL'
  },
  {
    id: 18,
    title: 'Spotify Clone',
    description: 'A frontend clone of Spotify music streaming application. Built with modern web technologies including React and Next.js with a responsive design. Features include music player interface, playlist management, and dynamic content display.',
    thumbnailUrl: '/Images/spotify.png',
    link: 'https://spotify-clone-navy-phi-15.vercel.app/',
    category: 'Frontend'
  },
  {
    id: 19,
    title: 'Walmart Clone',
    description: 'A frontend e-commerce clone of Walmart. Built with modern web technologies featuring a complete product catalog, shopping cart interface, and responsive design. Showcases best practices in frontend development with React and Next.js.',
    thumbnailUrl: '/Images/walmart.png',
    link: 'https://walmart-clone2.vercel.app/',
    category: 'Frontend'
  },
  {
    id: 20,
    title: 'Memorial Web App',
    description: 'A memorial website dedicated to celebrating the life of Snr. Apostolic Mother Florence Modupe Akintunde. Features include cherished memories gallery, event details (wake service, interment, thanksgiving), RSVP functionality, and farewell messages. Built with modern web technologies for a respectful and user-friendly experience.',
    thumbnailUrl: '/Images/memorial.png',
    link: 'https://memorial-web-app.vercel.app/',
    category: 'Frontend'
  },
  {
    id: 21,
    title: 'CBT Examination System',
    description: 'A Computer-Based Testing (CBT) examination platform for Blooming Greens High School. Features student login functionality, admin dashboard, and examination management system. Built with Next.js for a secure and efficient testing experience.',
    thumbnailUrl: '/Images/cbtapp.png',
    link: 'https://bghscbtapp.vercel.app/',
    category: 'Frontend'
  },
  {
    id: 22,
    title: 'BIZAA Financial Reporting and Accounting System',
    description: "Owner-confirmed financial reporting and administration work developed in collaboration with BIZAA's founder. The case study describes reporting workflows and related operational responsibilities without disclosing confidential information.",
    thumbnailUrl: '',
    category: 'Financial Administration',
    projectType: 'financial-administration',
    detailedDescription: "Collaborative work with the BIZAA founder on accounting templates and financial reporting. The described scope includes annual income and expenditure reporting, semi-annual financial carry-forwards, multi-currency considerations, scholarship funding and vocational operations, financial summaries, notes to accounts, supporting schedules, management reporting and reconciliation. Related Jimeto Group responsibilities include monthly review of BIZAA staff workflow reports, constructive operational feedback, and salary disbursement for BIZAA and Jimeto Bakery staff.",
    solution: "Developed accounting templates and supported recurring financial reporting and operational review workflows. No financial results or amounts are published.",
    contribution: "Collaborated with the founder on reporting templates; reviewed monthly staff workflow reports and provided constructive feedback; managed salary disbursement for BIZAA and Jimeto Bakery staff.",
    architecture: "Template-led accounting and reporting workflows covering annual statements, semi-annual carry-forwards, supporting schedules, notes to accounts, reconciliation and multi-currency considerations.",
    ownerConfirmedCapabilities: [
      "Annual income and expenditure reporting.",
      "Semi-annual financial carry-forwards.",
      "Multi-currency financial reporting considerations.",
      "Reporting that covers scholarship funding and vocational operations.",
      "Financial summaries, notes to accounts and supporting schedules.",
      "Management reporting and reconciliation.",
      "Monthly BIZAA staff workflow report reviews and constructive operational feedback.",
      "Salary disbursement for BIZAA and Jimeto Bakery staff.",
    ],
    implementationNote: "Owner-confirmed scope; no financial figures, bank details, staff records, payroll records or beneficiary identities are included."
  },
  {
    id: 23,
    title: 'DOVET Educational Technology Platform',
    description: "An owner-confirmed multi-tenant educational technology SaaS platform for primary and secondary schools. DOVET is under development; repository evidence and the public demo are distinguished from the broader intended product scope.",
    thumbnailUrl: '',
    category: 'Educational Technology',
    projectType: 'educational-technology',
    status: 'in-development',
    technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS'],
    detailedDescription: "DOVET is an original educational technology project intended to bring academic intelligence, entrance examination and computer-based assessment capabilities together for primary and secondary schools. The public application currently exposes a product landing page, school sign-up and login flows, and demo role access. The repository contains additional role-specific application routes and assessment workflows; this evidence does not establish that every advertised feature is operational in production.",
    solution: "The repository contains a school-oriented application with formative learning-pack and quiz flows, summative assessment structures, role-specific portal routes, and Supabase-backed data and server-function code.",
    contribution: "Original project confirmed by the owner. The public repository identifies the owner as a contributor; this case study does not claim sole authorship or quantify individual implementation contributions.",
    architecture: "The current application manifest specifies Next.js 16, React 19 and TypeScript, with Supabase client/server integrations, SQL migrations and Deno edge functions. The App Router loads a client-rendered application containing React Router flows.",
    repositoryFindings: [
      "The checked-in application source includes school sign-up and login screens, plus admin, teacher, student, parent, learning-pack and quiz-player route components.",
      "Assessment source includes learning-pack question flows with hints, timed practice, explanations and answer review; exam-related screens and server-function code are also present.",
      "Supabase migrations define school, student, exam and related records; edge-function source includes authentication, onboarding and assessment operations.",
      "The public login page and the intentionally exposed demo admin workspace were reachable during review. The demo showed role-specific navigation; no production data changes were made.",
    ],
    ownerConfirmedFutureScope: [
      "The owner describes the intended platform as combining academic intelligence, entrance examination and computer-based assessment capabilities for primary and secondary schools.",
    ],
    implementationNote: "Repository presence and public demo UI were inspected; production data persistence, school tenancy isolation, authentication controls and every advertised workflow were not independently tested. The repository's README also describes an older Vite/React 18 setup that does not match the current package manifest.",
    githubUrl: 'https://github.com/ebenezeryo/dovet',
    liveDemoUrl: 'https://dovetapp.vercel.app/login'
  },
  {
    id: 24,
    title: 'Academic Assessment and Moderation Automation',
    description: "Owner-confirmed Google Sheets and Google Apps Script workflows developed for school assessment administration, including assessment calculations, access controls, protected records and moderation support.",
    thumbnailUrl: '',
    category: 'Automation and Educational Technology',
    projectType: 'assessment-automation',
    technologies: ['Google Sheets', 'Google Apps Script'],
    detailedDescription: "The owner developed spreadsheet and Apps Script workflows to support school assessment administration. The confirmed capabilities cover subject-sheet preparation, student-record population, continuous-assessment and examination calculations, teacher-specific access, data validation, protected assessment records and administrative moderation. No school spreadsheets or identifiable records are published.",
    solution: "Automated recurring assessment administration steps in Google Sheets and Google Apps Script, while retaining protected records and administrative moderation workflows.",
    contribution: "Owner-confirmed development of the described assessment automation workflows.",
    architecture: "Google Sheets with Google Apps Script automation; no confidential workbook structure, real student records, staff email addresses or school data are included.",
    ownerConfirmedCapabilities: [
      "Automated subject-sheet creation.",
      "Student-record population.",
      "Assessment score calculations, including continuous assessment and examination totals.",
      "Teacher-specific access controls.",
      "Data validation and protected assessment records.",
      "Administrative moderation workflows.",
    ],
    implementationNote: "Capabilities are owner-confirmed; no school data or live workbook was accessed or published."
  },
];

function slugify(title: string) {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const projects: Project[] = projectRecords.map((project) => ({
  id: project.id,
  slug: slugify(project.title),
  title: project.title,
  summary: project.description,
  category: project.category,
  tags: [project.category, ...(project.projectType ? [project.projectType] : [])],
  featured: Object.hasOwn(featuredProjectOrder, project.id),
  ...(project.projectType ? { projectType: project.projectType } : {}),
  ...(project.status ? { status: project.status } : {}),
  ...(project.technologies ? { technologies: project.technologies } : {}),
  ...(project.detailedDescription ? { detailedDescription: project.detailedDescription } : {}),
  ...(project.solution ? { solution: project.solution } : {}),
  ...(project.contribution ? { contribution: project.contribution } : {}),
  ...(project.architecture ? { architecture: project.architecture } : {}),
  ...(project.repositoryFindings ? { repositoryFindings: project.repositoryFindings } : {}),
  ...(project.ownerConfirmedCapabilities ? { ownerConfirmedCapabilities: project.ownerConfirmedCapabilities } : {}),
  ...(project.ownerConfirmedFutureScope ? { ownerConfirmedFutureScope: project.ownerConfirmedFutureScope } : {}),
  ...(project.implementationNote ? { implementationNote: project.implementationNote } : {}),
  ...(project.githubUrl ? { githubUrl: project.githubUrl } : {}),
  ...(featuredProjectOrder[project.id]
    ? { featuredOrder: featuredProjectOrder[project.id] }
    : {}),
  media: project.thumbnailUrl
    ? [{ src: project.thumbnailUrl, alt: project.title }]
    : [],
  ...(project.link && !disputedReportLinkIds.has(project.id)
    ? { liveDemoUrl: project.link }
    : {}),
  ...(project.liveDemoUrl ? { liveDemoUrl: project.liveDemoUrl } : {}),
  ...(project.linkedin ? { externalCaseStudyUrl: project.linkedin } : {}),
}));