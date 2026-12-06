/**
 * Vocat365 Global Configuration & 100 Preloaded Jobs (5 Pages x 20 Jobs)
 */
window.VOCAT_CONFIG = {
  brandName: "Vocat365",
  tagline: "People Meet Potential",
  workerUrl: "https://vocat365-cv-writer.thinkingjenny-ac7.workers.dev/",
  ga4MeasurementId: "G-VOCAT365PWR", // Replace with your live GA4 property ID
  freeRevampLimit: 15,
  lifetimePassPriceEur: 8,
  companyMonthlyPriceEur: 49,
  jobsPerPage: 20,
  storageKeys: {
    revampsUsed: "vocat365_revamps_used",
    lifetimeUnlocked: "vocat365_lifetime_pass",
    customJobs: "vocat365_custom_jobs",
    gdprAccepted: "vocat365_gdpr_ok"
  }
};

/**
 * 100 English-Friendly Wrocław & EU Entry-Level / Graduate Roles
 * Structured for 20 items per page across 5 pages (Page 1: #1-20, Page 2: #21-40, Page 3: #41-60, Page 4: #61-80, Page 5: #81-100)
 */
window.VOCAT_PRELOADED_JOBS = (() => {
  const templates = [
    // PAGE 1 (Jobs 1–20)
    ["Junior Business Intelligence Analyst", "Electrolux Poland", "Wrocław (Hybrid)", "€1,650 – €2,050 / mo", "Full-time", ["English B2+", "Excel", "Power BI"], "Google Jobs"],
    ["Associate Consultant (Entry-Level)", "Veeva Systems", "Wrocław (Hybrid)", "€1,800 – €2,200 / mo", "Full-time", ["English C1", "SQL", "Client Delivery"], "No Fluff Jobs"],
    ["Junior Accounts Payable Accountant", "Dekra Praca", "Wrocław (On-site)", "€1,500 – €1,800 / mo", "Full-time", ["English B2+", "SAP", "Accounting"], "Indeed PL"],
    ["Internship: Record to Report (R2R)", "Volvo Group", "Wrocław (Hybrid)", "€1,450 – €1,650 / mo", "Part-time / Internship", ["English B2+", "MS Excel", "Finance"], "LinkedIn"],
    ["Customer Service Specialist (Order-to-Cash)", "Hewlett Packard Enterprise", "Wrocław (Hybrid)", "€1,550 – €1,900 / mo", "Full-time", ["English C1", "ERP", "Analytics"], "Google Jobs"],
    ["Frontend Developer Intern (React)", "Opera Software", "Wrocław (Hybrid)", "€1,500 – €1,850 / mo", "Part-time / Internship", ["JavaScript", "HTML/CSS", "English B2+"], "Just Join IT"],
    ["Junior HR Operations Analyst", "DXC Technology", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["English B2+", "HRIS", "Reporting"], "Pracuj.pl"],
    ["COD Operations Administrator", "UPS Global Business Services", "Wrocław (On-site)", "€1,500 – €1,750 / mo", "Full-time", ["English B2+", "Logistics", "MS Office"], "Indeed PL"],
    ["Associate Travel & Expenses Specialist", "Smith+Nephew", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["English B2+", "Concur", "Audit"], "Google Jobs"],
    ["HR Administration Intern (English)", "Boehringer Ingelheim", "Wrocław (Hybrid)", "€1,450 – €1,650 / mo", "Part-time / Internship", ["English B2+", "Employee Central", "Excel"], "LinkedIn"],
    ["Business Operations Intern", "Align Technology", "Wrocław (Hybrid)", "€1,500 – €1,700 / mo", "Part-time / Internship", ["English B2+", "Procurement", "Data Entry"], "Google Jobs"],
    ["Sales Operations Analyst (Graduate)", "Infor", "Remote (EU / Poland)", "€1,750 – €2,150 / mo", "Full-time", ["English C1", "CRM", "Excel"], "No Fluff Jobs"],
    ["Technical Writer (UCaaS Docs)", "Kuehne+Nagel Tech Hub", "Wrocław (Hybrid)", "€1,700 – €2,100 / mo", "Full-time", ["English C1", "Markdown", "API Docs"], "Just Join IT"],
    ["Junior Python & GenAI Developer", "Digatus Personal", "Wrocław (Hybrid)", "€1,850 – €2,300 / mo", "Full-time", ["Python", "SQL", "REST APIs"], "Just Join IT"],
    ["IT Support Specialist (L1/L2 English)", "EPAM Systems", "Wrocław (Hybrid)", "€1,650 – €2,050 / mo", "Full-time", ["English B2+", "Windows", "Active Directory"], "No Fluff Jobs"],
    ["Junior Application Security Analyst", "Toyota Digital HUB", "Wrocław (Hybrid)", "€1,900 – €2,350 / mo", "Full-time", ["English B2+", "CI/CD", "OWASP"], "No Fluff Jobs"],
    ["Intern Applications Consultant", "Capgemini Polska", "Wrocław (Hybrid)", "€1,450 – €1,700 / mo", "Part-time / Internship", ["English B2+", "MS Dynamics", "SQL"], "Pracuj.pl"],
    ["Talent Acquisition Coordinator", "MasterBorn", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["English C1", "ATS", "Sourcing"], "No Fluff Jobs"],
    ["Junior Digital Marketing Specialist", "Odra Growth Studio", "Wrocław (Hybrid)", "€1,550 – €1,900 / mo", "Full-time", ["GA4", "SEO", "Meta Ads"], "Google Jobs"],
    ["Associate Consulting Analyst", "L.E.K. Consulting", "Wrocław (On-site)", "€1,950 – €2,350 / mo", "Full-time", ["English C1", "Market Research", "Excel"], "LinkedIn"],

    // PAGE 2 (Jobs 21–40)
    ["Junior SOC Security Analyst (Tier 1)", "Stryker", "Wrocław (On-site)", "€1,850 – €2,250 / mo", "Full-time", ["SIEM", "Networking", "English B2+"], "Google Jobs"],
    ["Supply Chain Material Analyst", "UPM Business Services", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["SAP MM", "English B2+", "Forecasting"], "Indeed PL"],
    ["Junior Accounts Receivable Specialist", "BNY Wrocław", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["English C1", "Reconciliation", "Excel"], "LinkedIn"],
    ["QA Manual Tester (Graduate)", "Sii Polska", "Wrocław (Hybrid)", "€1,600 – €2,000 / mo", "Full-time", ["JIRA", "Test Cases", "English B2+"], "Just Join IT"],
    ["Junior Data Engineer (Azure)", "Deloitte CE", "Wrocław (Hybrid)", "€1,850 – €2,250 / mo", "Full-time", ["SQL", "Python", "Azure"], "No Fluff Jobs"],
    ["Customer Experience Associate", "Gates Corporation", "Wrocław (Hybrid)", "€1,500 – €1,800 / mo", "Full-time", ["English B2+", "Order Management", "CRM"], "Indeed PL"],
    ["Office & People Operations Coordinator", "RXO Logistics", "Wrocław (On-site)", "€1,500 – €1,750 / mo", "Full-time", ["English B2+", "MS Office", "Admin"], "Pracuj.pl"],
    ["Junior JavaScript / TypeScript Dev", "Univio", "Remote (EU / Poland)", "€1,750 – €2,150 / mo", "Full-time", ["TypeScript", "React", "Git"], "No Fluff Jobs"],
    ["Junior Cloud Operations Support", "Nokia Wrocław", "Wrocław (Hybrid)", "€1,700 – €2,100 / mo", "Full-time", ["Linux", "Docker", "English B2+"], "Just Join IT"],
    ["Audio QA & Testing Intern", "Dolby Laboratories", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Part-time / Internship", ["Python", "QA", "English C1"], "LinkedIn"],
    ["Junior Financial Controller", "Schaeffler Global Services", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["SAP FI", "Excel", "English B2+"], "Pracuj.pl"],
    ["E-Commerce Content & PIM Specialist", "CCC Group Digital", "Wrocław (Hybrid)", "€1,500 – €1,800 / mo", "Full-time", ["English B2+", "SEO", "Catalog"], "Google Jobs"],
    ["Junior DevOps Engineer", "Acaisoft", "Remote (EU / Poland)", "€1,800 – €2,250 / mo", "Full-time", ["Docker", "Linux", "CI/CD"], "No Fluff Jobs"],
    ["Graduate KYC / AML Analyst", "UBS Wrocław", "Wrocław (Hybrid)", "€1,700 – €2,050 / mo", "Full-time", ["English C1", "Compliance", "Research"], "LinkedIn"],
    ["Junior UX/UI Designer", "Netguru", "Remote (EU / Poland)", "€1,700 – €2,100 / mo", "Full-time", ["Figma", "Design Systems", "English B2+"], "Just Join IT"],
    ["Logistics Route Planner (Junior)", "Raben Group", "Wrocław (On-site)", "€1,500 – €1,800 / mo", "Full-time", ["TMS", "English B2+", "Excel"], "Pracuj.pl"],
    ["Junior Product Analyst", "LiveChat / Text", "Wrocław (Hybrid)", "€1,800 – €2,200 / mo", "Full-time", ["SQL", "Mixpanel", "English C1"], "No Fluff Jobs"],
    ["HR Payroll Assistant (English)", "SD Worx Poland", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["Excel", "HR Admin", "English B2+"], "Indeed PL"],
    ["Junior Customer Success Manager", "Brand24", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["English C1", "SaaS", "Onboarding"], "Google Jobs"],
    ["Graduate Mechanical CAD Trainee", "Wabtec Corporation", "Wrocław (On-site)", "€1,550 – €1,850 / mo", "Full-time", ["AutoCAD", "SolidWorks", "English B2+"], "Pracuj.pl"],

    // PAGE 3 (Jobs 41–60)
    ["Junior Salesforce Administrator", "PwC Advisory Wrocław", "Wrocław (Hybrid)", "€1,750 – €2,150 / mo", "Full-time", ["Salesforce", "CRM", "English B2+"], "No Fluff Jobs"],
    ["B2B Lead Generation Specialist", "Casbeg", "Wrocław (Hybrid)", "€1,550 – €1,950 / mo", "Full-time", ["English C1", "LinkedIn Sales Nav", "CRM"], "Google Jobs"],
    ["Junior Java Backend Developer", "GlobalLogic", "Wrocław (Hybrid)", "€1,850 – €2,300 / mo", "Full-time", ["Java 17", "Spring Boot", "SQL"], "Just Join IT"],
    ["International Recruitment Resourcer", "Hays Poland", "Wrocław (Hybrid)", "€1,500 – €1,850 / mo", "Full-time", ["English C1", "Sourcing", "Communication"], "Pracuj.pl"],
    ["Junior BI & SQL Reporting Analyst", "Santander Consumer Bank", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["SQL", "Tableau", "English B2+"], "LinkedIn"],
    ["Social Media & Community Coordinator", "Techland", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["English C1", "Content", "Analytics"], "Google Jobs"],
    ["Junior Scrum Master / PMO Support", "Capgemini Engineering", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["Agile", "JIRA", "English B2+"], "No Fluff Jobs"],
    ["Procurement & Vendor Specialist", "3M GSC Poland", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["SAP Ariba", "English B2+", "Negotiation"], "Indeed PL"],
    ["Junior .NET Developer", "Objectivity (Accenture)", "Wrocław (Hybrid)", "€1,800 – €2,250 / mo", "Full-time", ["C#", ".NET", "Azure"], "Just Join IT"],
    ["Multilingual Service Desk Analyst", "Kyndryl", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["English B2+", "ITIL", "Troubleshooting"], "Pracuj.pl"],
    ["Junior Market Research Executive", "Ipsos Poland", "Remote (EU / Poland)", "€1,500 – €1,800 / mo", "Full-time", ["SPSS", "Excel", "English C1"], "Google Jobs"],
    ["Finance Operations Intern (P2P)", "Fortum", "Wrocław (Hybrid)", "€1,450 – €1,650 / mo", "Part-time / Internship", ["English B2+", "Invoicing", "Excel"], "LinkedIn"],
    ["Junior SEO & Content Strategist", "Artefakt", "Wrocław (Hybrid)", "€1,500 – €1,800 / mo", "Full-time", ["Ahrefs", "GA4", "Copywriting"], "Google Jobs"],
    ["Junior Embedded C++ Engineer", "Continental Wrocław", "Wrocław (Hybrid)", "€1,850 – €2,300 / mo", "Full-time", ["C++", "Linux", "English B2+"], "No Fluff Jobs"],
    ["Customer Onboarding Associate", "PayEye", "Wrocław (On-site)", "€1,500 – €1,800 / mo", "Full-time", ["English B2+", "FinTech", "Support"], "Indeed PL"],
    ["Junior Data Visualization Specialist", "Kruk S.A.", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["Power BI", "SQL", "Python"], "Pracuj.pl"],
    ["Sustainability & ESG Data Intern", "Ball Corporation", "Wrocław (Hybrid)", "€1,450 – €1,700 / mo", "Part-time / Internship", ["Excel", "ESG Reporting", "English C1"], "LinkedIn"],
    ["Junior React Native Developer", "Monterail", "Wrocław (Hybrid)", "€1,800 – €2,200 / mo", "Full-time", ["React Native", "TypeScript", "REST"], "Just Join IT"],
    ["Order Management Coordinator", "AmRest", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["English B2+", "SAP", "Supply Chain"], "Pracuj.pl"],
    ["Junior Technical Recruiter", "Devire", "Wrocław (Hybrid)", "€1,550 – €1,900 / mo", "Full-time", ["English C1", "IT Sourcing", "LinkedIn"], "No Fluff Jobs"],

    // PAGE 4 (Jobs 61–80)
    ["Junior Python Backend Engineer", "STX Next", "Remote (EU / Poland)", "€1,850 – €2,300 / mo", "Full-time", ["Python", "FastAPI", "PostgreSQL"], "No Fluff Jobs"],
    ["Global Mobility & Visa Coordinator", "EY GDS Poland", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["English C1", "HR Compliance", "Excel"], "LinkedIn"],
    ["Junior Performance Marketing Specialist", "Semstorm", "Remote (EU / Poland)", "€1,550 – €1,900 / mo", "Full-time", ["Google Ads", "GA4", "Looker Studio"], "Google Jobs"],
    ["IT Asset Management Analyst", "Atos Poland", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["ServiceNow", "Excel", "English B2+"], "Indeed PL"],
    ["Junior Automation QA (Playwright)", "Boldare", "Remote (EU / Poland)", "€1,750 – €2,150 / mo", "Full-time", ["Playwright", "TypeScript", "CI"], "Just Join IT"],
    ["Treasury & Cash Operations Analyst", "Fresenius Kabi", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["SAP Treasury", "English B2+", "Finance"], "Pracuj.pl"],
    ["Junior Product Owner / BA", "Divante", "Wrocław (Hybrid)", "€1,750 – €2,150 / mo", "Full-time", ["User Stories", "E-Commerce", "English C1"], "No Fluff Jobs"],
    ["Employer Branding Intern", "Credit Agricole Bank Polska", "Wrocław (Hybrid)", "€1,450 – €1,650 / mo", "Part-time / Internship", ["Canva", "Social Media", "Events"], "Pracuj.pl"],
    ["Junior Linux System Administrator", "OVHcloud Wrocław", "Wrocław (Hybrid)", "€1,750 – €2,150 / mo", "Full-time", ["Linux", "Bash", "Networking"], "Just Join IT"],
    ["Credit Risk Modeling Trainee", "EY Quantitative Advisory", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Part-time / Internship", ["Python", "R", "Statistics"], "LinkedIn"],
    ["Junior Export Sales Coordinator", "Selena FM", "Wrocław (On-site)", "€1,550 – €1,900 / mo", "Full-time", ["English C1", "Export Docs", "CRM"], "Pracuj.pl"],
    ["Technical Support Engineer (SaaS)", "Piwik PRO", "Wrocław (Hybrid)", "€1,650 – €2,050 / mo", "Full-time", ["HTML/JS", "Analytics", "English C1"], "No Fluff Jobs"],
    ["Junior SAP ABAP / Fiori Trainee", "SNP Poland (All for One)", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["SAP", "SQL", "English B2+"], "Just Join IT"],
    ["HR Learning & Development Assistant", "Parker Hannifin", "Wrocław (Hybrid)", "€1,500 – €1,800 / mo", "Full-time", ["LMS", "English B2+", "MS Office"], "Indeed PL"],
    ["Junior Paid Social Specialist", "Whites Agency", "Remote (EU / Poland)", "€1,550 – €1,850 / mo", "Full-time", ["Meta Ads", "TikTok Ads", "GA4"], "Google Jobs"],
    ["Master Data Governance Analyst", "Cargill Poland", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["SAP MDM", "Excel", "English B2+"], "LinkedIn"],
    ["Junior Flutter Mobile Developer", "Droids On Roids", "Wrocław (Hybrid)", "€1,800 – €2,200 / mo", "Full-time", ["Flutter", "Dart", "Git"], "Just Join IT"],
    ["Aircraft Maintenance Admin Trainee", "Ryanair WAMS", "Wrocław (On-site)", "€1,500 – €1,750 / mo", "Full-time", ["English B2+", "Aviation Docs", "Excel"], "Google Jobs"],
    ["Junior Tax & VAT Compliance Analyst", "KPMG Delivery Center", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["EU VAT", "Excel", "English B2+"], "Pracuj.pl"],
    ["Customer Insights & CRM Analyst", "Kaufland e-commerce", "Wrocław (Hybrid)", "€1,700 – €2,050 / mo", "Full-time", ["SQL", "CRM", "English B2+"], "No Fluff Jobs"],

    // PAGE 5 (Jobs 81–100)
    ["Junior Go (Golang) Developer", "Spyrosoft", "Wrocław (Hybrid)", "€1,850 – €2,300 / mo", "Full-time", ["Go", "Docker", "PostgreSQL"], "No Fluff Jobs"],
    ["International Logistics Coordinator", "DSV Global Transport", "Wrocław (On-site)", "€1,550 – €1,850 / mo", "Full-time", ["English B2+", "Freight", "ERP"], "Pracuj.pl"],
    ["Junior Game QA Tester (English)", "Ten Square Games", "Wrocław (Hybrid)", "€1,500 – €1,800 / mo", "Full-time", ["Mobile QA", "JIRA", "English B2+"], "Just Join IT"],
    ["Financial Audit Associate (Graduate)", "PwC Polska", "Wrocław (Hybrid)", "€1,650 – €2,000 / mo", "Full-time", ["Accounting", "Excel", "English B2+"], "LinkedIn"],
    ["Junior AI Prompt & Data Evaluator", "Telus International AI", "Remote (EU / Poland)", "€1,450 – €1,750 / mo", "Part-time / Internship", ["English C1", "LLM Evaluation", "Research"], "Google Jobs"],
    ["Junior Cybersecurity GRC Analyst", "SoftServe Poland", "Wrocław (Hybrid)", "€1,750 – €2,150 / mo", "Full-time", ["ISO 27001", "Risk Audit", "English C1"], "No Fluff Jobs"],
    ["B2B Marketing Events Coordinator", "DataArt Wrocław", "Wrocław (Hybrid)", "€1,550 – €1,850 / mo", "Full-time", ["English C1", "Event Ops", "HubSpot"], "Google Jobs"],
    ["Junior PHP / Symfony Developer", "Droptica", "Remote (EU / Poland)", "€1,650 – €2,050 / mo", "Full-time", ["PHP", "Symfony", "MySQL"], "Just Join IT"],
    ["General Ledger Accountant (Junior)", "Daikin Europe Business", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["SAP GL", "English B2+", "Excel"], "Indeed PL"],
    ["Junior Data Scientist (NLP)", "Synerise", "Remote (EU / Poland)", "€1,900 – €2,350 / mo", "Full-time", ["Python", "PyTorch", "SQL"], "No Fluff Jobs"],
    ["Customer Care Specialist (Fintech)", "Revolut Operations", "Remote (EU / Poland)", "€1,600 – €1,950 / mo", "Full-time", ["English C1", "FinTech", "Problem Solving"], "LinkedIn"],
    ["Junior IT Project Coordinator", "Transition Technologies", "Wrocław (Hybrid)", "€1,600 – €1,950 / mo", "Full-time", ["Scrum", "Confluence", "English B2+"], "Pracuj.pl"],
    ["Digital PR & Outreach Specialist", "Elephate", "Wrocław (Hybrid)", "€1,500 – €1,850 / mo", "Full-time", ["English C1", "SEO PR", "Analytics"], "Google Jobs"],
    ["Junior Angular Frontend Developer", "Billennium", "Remote (EU / Poland)", "€1,750 – €2,150 / mo", "Full-time", ["Angular", "TypeScript", "RxJS"], "Just Join IT"],
    ["Vendor Master Data Clerk", "Alstom Wrocław", "Wrocław (On-site)", "€1,500 – €1,750 / mo", "Full-time", ["SAP", "English B2+", "Data Quality"], "Pracuj.pl"],
    ["Junior Business Analyst (Banking)", "Luxoft Poland", "Wrocław (Hybrid)", "€1,800 – €2,200 / mo", "Full-time", ["BPMN", "SQL", "English C1"], "No Fluff Jobs"],
    ["E-Learning Content Developer", "Skillsoft Poland", "Remote (EU / Poland)", "€1,550 – €1,850 / mo", "Full-time", ["Instructional Design", "English C1", "LMS"], "LinkedIn"],
    ["Junior Network Operations Engineer", "Orange Business", "Wrocław (Hybrid)", "€1,700 – €2,100 / mo", "Full-time", ["CCNA", "TCP/IP", "English B2+"], "Just Join IT"],
    ["Graduate People Analytics Intern", "Allegro Tech Hub", "Remote (EU / Poland)", "€1,550 – €1,800 / mo", "Part-time / Internship", ["SQL", "BigQuery", "English B2+"], "Google Jobs"],
    ["Junior International Account Manager", "Global4Net", "Wrocław (Hybrid)", "€1,600 – €2,000 / mo", "Full-time", ["English C1", "E-Commerce", "B2B"], "Pracuj.pl"]
  ];

  return templates.map((t, idx) => ({
    id: `preloaded-${idx + 1}`,
    title: t[0],
    company: t[1],
    location: t[2],
    salary: t[3],
    type: t[4],
    skills: t[5],
    source: t[6],
    description: `Join ${t[1]} in ${t[2]} as a ${t[0]}. Open to English-speaking graduates and early-career candidates with transparent Euro compensation (${t[3]}).`
  }));
})();
