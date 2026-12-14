export const careerItems = [
  {
    name: "Healthcare",
    type: "Key Sector",
    code: "HC",
    detail: "Hospitals, diagnostics, nursing, public health, and telemedicine roles.",
    roles: ["Public Health Analyst", "Hospital Administrator", "Clinical Coordinator"],
    skills: ["Patient Care Operations", "Health Records", "Communication"],
    entryPath: "Relevant degree or diploma plus hospital internship or clinical certification.",
  },
  {
    name: "Education",
    type: "Key Sector",
    code: "ED",
    detail: "School and higher education, vocational training, and curriculum design.",
    roles: ["Vocational Trainer", "Instructional Designer", "Academic Counsellor"],
    skills: ["Curriculum Planning", "Digital Teaching Tools", "Assessment Design"],
    entryPath: "Bachelor's degree with teaching or vocational training credentials.",
  },
  {
    name: "Manufacturing",
    type: "Key Sector",
    code: "MF",
    detail: "Production engineering, quality assurance, automation, and supply chain.",
    roles: ["Quality Assurance Executive", "Operations Planner", "Supply Chain Coordinator"],
    skills: ["Process Control", "Inventory Tracking", "Safety Standards"],
    entryPath: "Technical diploma or degree paired with shop-floor apprenticeship.",
  },
  {
    name: "Data Science",
    type: "Emerging Trend",
    code: "DS",
    detail: "Data analysis, statistical modelling, business intelligence, and reporting.",
    roles: ["Junior Data Analyst", "BI Reporting Associate", "Research Analyst"],
    skills: ["SQL", "Python", "Data Visualisation & Statistics"],
    entryPath: "Build portfolio dashboards and analytical notebooks using public datasets.",
  },
  {
    name: "Artificial Intelligence",
    type: "Emerging Trend",
    code: "AI",
    detail: "Machine learning, automation tools, NLP, and applied AI systems.",
    roles: ["Applied AI Associate", "ML Operations Trainee", "Prompt & Workflow Designer"],
    skills: ["Python", "Model Evaluation", "API Integration"],
    entryPath: "Combine foundational ML coursework with small deployed web prototypes.",
  },
  {
    name: "Marketing",
    type: "Emerging Trend",
    code: "MK",
    detail: "Digital campaigns, content strategy, search visibility, and brand analytics.",
    roles: ["Digital Marketing Executive", "Content Strategist", "Campaign Analyst"],
    skills: ["SEO Basics", "Copywriting", "Campaign Analytics"],
    entryPath: "Run sample content and analytics projects for student clubs or local brands.",
  },
];

export const quizQuestions = [
  {
    id: "interest",
    question: "Which type of work sounds most engaging to you?",
    options: [
      { label: "Serving communities in clinics, classrooms, or factories", track: "Key Sector" },
      { label: "Working with datasets, AI tools, or digital campaigns", track: "Emerging Trend" },
    ],
  },
  {
    id: "style",
    question: "What work environment fits you better?",
    options: [
      { label: "Structured field operations and direct human interaction", track: "Key Sector" },
      { label: "Fast-changing digital workflows and experimentation", track: "Emerging Trend" },
    ],
  },
  {
    id: "skill",
    question: "Which skill would you practise first this semester?",
    options: [
      { label: "Vocational training, operations planning, or counselling", track: "Key Sector" },
      { label: "Python analytics, automation workflows, or SEO", track: "Emerging Trend" },
    ],
  },
];

export const govtSchemes = [
  {
    id: "skill-india",
    name: "Skill India",
    tag: "Skill Development",
    summary: "National initiative focused on industry-aligned vocational training and employability.",
    howToExplore: "Browse accredited courses, sector skill councils, and training centres via NSDC (nsdcindia.org).",
    url: "https://nsdcindia.org",
  },
  {
    id: "make-in-india",
    name: "Make in India",
    tag: "Jobs & Manufacturing",
    summary: "Initiative aimed at strengthening domestic manufacturing, investment, and job creation.",
    howToExplore: "Review priority industrial sectors and skill demand trends alongside WEF and NSDC reports.",
    url: "https://www3.weforum.org/docs/WEF_Future_of_Jobs_2023.pdf",
  },
];

export const pillars = [
  {
    title: "Importance of Education",
    text: "With a focus on skill development and vocational training, educational institutions prepare students for real job market demands.",
  },
  {
    title: "Role of Entrepreneurship",
    text: "Starting new ventures creates jobs, drives innovation, and opens independent career avenues across India.",
  },
  {
    title: "Government Initiatives",
    text: "Programmes such as Make in India and Skill India support job creation and practical skill building.",
  },
  {
    title: "Challenges in the Job Market",
    text: "Unemployment, skill gaps, and economic fluctuations remain key hurdles that require continuous upskilling.",
  },
  {
    title: "Future Outlook",
    text: "Continuous growth across sectors rewards adaptability and lifelong learning in a changing job landscape.",
  },
];

export const teamMembers = [
  {
    name: "Dona Ganguly",
    id: "231001102557",
    course: "BCA(H)",
    role: "Idea & Database Management System",
  },
  {
    name: "Avik Roy",
    id: "231001102603",
    course: "BCA(H)",
    role: "Research",
  },
  {
    name: "Nilanjana Ghosh",
    id: "231001102601",
    course: "BCA(H)",
    role: "PowerPoint Creation",
  },
  {
    name: "Poushali Banik",
    id: "231001102672",
    course: "BCA(H)",
    role: "Research and Data Collecting",
  },
];

export const references = [
  {
    label: "World Economic Forum — Future of Jobs Report 2023",
    url: "https://www3.weforum.org/docs/WEF_Future_of_Jobs_2023.pdf",
  },
  {
    label: "National Skill Development Corporation (NSDC)",
    url: "https://nsdcindia.org",
  },
];
