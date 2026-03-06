// data.ts — Portfolio data for Aiswarya R

export const personalInfo = {
  name: "Aiswarya R",
  title: "Data Scientist & Analyst",
  subtitle: "MSc Applied Data Science @ SRM University",
  email: "aiswaryar22003@gmail.com",
  phone: "6238066526",
  location: "Nemmara, Kerala, India",
  linkedin: "https://www.linkedin.com/in/aiswaryar-087147319/",
  objective:
    "Seeking an opportunity that values learning, creativity, and responsibility—where I can contribute effectively and grow as a professional.",
};

export const education = [
  {
    id: 1,
    institution: "SRM University",
    degree: "MSc Applied Data Science",
    period: "2025 – 2027",
    score: "9.3 CGPA (1st Semester)",
    type: "postgraduate",
  },
  {
    id: 2,
    institution: "Yuvakshetra Institute of Management Studies, Mundur",
    degree: "BSc Mathematics",
    period: "2022 – 2025",
    score: "6.7 CGPA",
    type: "undergraduate",
  },
  {
    id: 3,
    institution: "GBHSS Nemmara",
    degree: "12th Grade",
    period: "2020 – 2021",
    score: "92%",
    type: "school",
  },
  {
    id: 4,
    institution: "GGHS Nemmara",
    degree: "10th Grade",
    period: "2018 – 2019",
    score: "95%",
    type: "school",
  },
];

export const skills = {
  technical: [
    { name: "Python", level: 85 },
    { name: "SQL", level: 80 },
    { name: "R Programming", level: 75 },
    { name: "Power BI", level: 80 },
    { name: "Tableau", level: 75 },
    { name: "Microsoft Excel", level: 85 },
    { name: "Statistics", level: 90 },
    { name: "Mathematics", level: 92 },
  ],
  soft: ["Communication", "Multitasking", "Critical Thinking", "Problem Solving"],
};

export const certifications = [
  {
    id: 1,
    title: "Tech & Entrepreneurship Workshop 2026 — From Code to Company",
    issuer: "Workshop",
    date: "29th & 30th January, 2026",
    icon: "🚀",
  },
  {
    id: 2,
    title: "Data Analytics Process Automation Internship",
    issuer: "AICTE",
    date: "2025",
    icon: "📊",
  },
];

export const projects = [
  {
    id: 1,
    title: "Data Analytics Dashboard",
    description:
      "An interactive dashboard built with Power BI and Python to visualize trends and KPIs from large datasets. Includes automated data pipeline for real-time reporting.",
    tags: ["Python", "Power BI", "SQL", "Data Visualization"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Statistical Analysis with R",
    description:
      "Comprehensive exploratory data analysis and predictive modelling project using R, covering regression, clustering, and hypothesis testing on real-world datasets.",
    tags: ["R Programming", "Statistics", "EDA", "Machine Learning"],
    github: "#",
    demo: "#",
    featured: true,
  },
  {
    id: 3,
    title: "SQL Sales Insights",
    description:
      "End-to-end data extraction and transformation pipeline using SQL and Excel to derive business insights from raw transactional data.",
    tags: ["SQL", "Microsoft Excel", "Data Wrangling", "Business Intelligence"],
    github: "#",
    demo: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Tableau Story — Education Trends",
    description:
      "A Tableau workbook that visualises national education outcome trends with drill-down filters and narrative storytelling across multiple dashboards.",
    tags: ["Tableau", "Data Storytelling", "Analytics"],
    github: "#",
    demo: "#",
    featured: false,
  },
];

export const languages = ["English", "Malayalam", "Tamil", "Hindi"];

export const interests = ["Cooking", "Travelling", "Volunteering for Social Service"];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];