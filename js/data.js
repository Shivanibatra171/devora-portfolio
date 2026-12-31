// =========================================================================
// DEVORA PORTFOLIO — CENTRAL DATA CONFIG
// Shivani Darshan Lal | Edit this file anytime to add live deployed URLs!
// =========================================================================

const PROFILE = {
  brand: "devora",
  shortName: "Shivani",
  fullName: "Shivani Darshan Lal",
  badge: "FULL-STACK DEVELOPER  |  AI ENTHUSIAST",
  headlineTop: "Hi, I’m",
  headlineAccent: "Shivani",
  headlineSub: "I build things for the web & AI.",
  typingRoles: [
    "web & AI solutions.",
    "full-stack MERN apps.",
    "intelligent ML tools.",
    "clean user interfaces.",
  ],
  heroIntro:
    "I’m a passionate Full-Stack Developer who enjoys turning ideas into functional, user-friendly web applications. I love exploring new technologies and building solutions that make a difference.",
  location: "Sukkur, Sindh, Pakistan",
  university: "Sukkur IBA University",
  degree: "B.S. Computer Science (Artificial Intelligence Track)",
  graduation: "Oct 2023 – 2027 (Expected)",
  scholarship: "SEEF Merit Scholarship Recipient (2025)",
  avatar: "assets/shivani-portrait.jpg",
  cvPath: "assets/Shivani_Darshan_Lal_CV.pdf",
  cvDownloadName: "Shivani_Darshan_Lal_CV.pdf",
  github: "https://github.com/Shivanibatra171",
  linkedin: "https://www.linkedin.com/in/shivani-darshan-lal-a4736432a/",
  // Used inside the Contact Me form submission (not exposed raw in the footer)
  contactEmail: "shivanibatra978@gmail.com",
  whatsappNumber: "923123269180",
  formSubmitEndpoint: "https://formsubmit.co/ajax/shivanibatra978@gmail.com",
  aboutTitle: "I’m passionate about creating digital solutions",
  aboutText:
    "Computer Science undergraduate at Sukkur IBA University specializing in Artificial Intelligence. With hands-on experience across full-stack web engineering, REST APIs, Python, and machine learning, I turn complex ideas into clean, scalable, and impactful software products.",
  aboutExtra:
    "Alongside building projects, I serve as Deputy General Secretary at the Sindh Educational Organization (SEO), Executive Member (AI & Data Science) at CS Society Sukkur IBA, and mentor aspiring university applicants.",
};

const STATS = [
  {
    value: 4,
    suffix: "+",
    label: "Internships & Roles",
    icon: "briefcase",
  },
  {
    value: 12,
    suffix: "+",
    label: "Projects Built",
    icon: "code",
  },
  {
    value: 9,
    suffix: "+",
    label: "Certifications",
    icon: "award",
  },
  {
    value: 100,
    suffix: "%",
    label: "Dedication & Focus",
    icon: "sparkles",
  },
];

// Official colorful SVG tech badges rendered via js/app.js icon helper
const HERO_TECH_ICONS = [
  { id: "html", label: "HTML5" },
  { id: "css", label: "CSS3" },
  { id: "js", label: "JavaScript" },
  { id: "ts", label: "TypeScript" },
  { id: "react", label: "React.js" },
  { id: "node", label: "Node.js" },
  { id: "python", label: "Python" },
  { id: "git", label: "Git" },
];

const SKILLS = [
  // Column 1 — Frontend & Languages
  { name: "HTML5 & CSS3", level: 92, category: "frontend", icon: "html" },
  { name: "JavaScript (ES6+)", level: 88, category: "frontend", icon: "js" },
  { name: "React.js", level: 85, category: "frontend", icon: "react" },
  { name: "TypeScript", level: 78, category: "frontend", icon: "ts" },
  { name: "Tailwind CSS", level: 86, category: "frontend", icon: "tailwind" },
  { name: "Next.js", level: 76, category: "frontend", icon: "nextjs" },

  // Column 2 — Backend & Databases
  { name: "Node.js & Express", level: 82, category: "backend", icon: "node" },
  { name: "Python & Flask", level: 86, category: "backend", icon: "python" },
  { name: "MongoDB", level: 80, category: "backend", icon: "mongodb" },
  { name: "PostgreSQL & SQL", level: 80, category: "backend", icon: "postgres" },
  { name: "REST APIs & JWT", level: 84, category: "backend", icon: "api" },
  { name: "Git & GitHub", level: 88, category: "backend", icon: "git" },

  // Column 3 — AI / ML & Data
  { name: "Machine Learning", level: 80, category: "ai", icon: "ml" },
  { name: "Scikit-learn", level: 82, category: "ai", icon: "sklearn" },
  { name: "TensorFlow / CNN", level: 72, category: "ai", icon: "tensorflow" },
  { name: "Pandas & NumPy", level: 84, category: "ai", icon: "pandas" },
  { name: "FastAPI", level: 75, category: "ai", icon: "fastapi" },
];

const EXTRA_TOOLS = [
  "Java & OOP",
  "C++",
  "SQLite",
  "MySQL",
  "Cloudinary",
  "Chart.js",
  "BeautifulSoup",
  "Google Gemini API",
  "Postman",
  "VS Code",
  "Jupyter Notebook",
  "Responsive UI",
];

// =========================================================================
// PROJECTS — Verified directly from GitHub (Shivanibatra171) & e:\portfolio
// To add a live link later, just fill in `liveUrl: "https://..."` below!
// =========================================================================
const PROJECTS = [
  {
    id: "campuscore",
    number: "01",
    title: "CampusCore — FYP Management",
    subtitle: "University FYP & AI Similarity Portal",
    description:
      "Full-stack Final Year Project management platform with role-based workflows (Students, Supervisors, Admins), proposal submissions, progress tracking, and semantic TF-IDF / AI similarity detection across 87+ archived FYPs.",
    category: "fullstack",
    categoryLabel: "Full-Stack • AI",
    featured: true,
    tech: ["React", "Node.js", "MongoDB", "JavaScript"],
    githubUrl: "https://github.com/Shivanibatra171/fyp-management-system",
    liveUrl: "https://fyp-management-system-swart.vercel.app",
    mockup: "campuscore",
    highlights: [
      "4-role RBAC dashboards (Student, Supervisor, Coordinator, Admin)",
      "Real-time AI proposal similarity checker against 87+ past FYPs",
      "Document submission, grading rubric & weekly progress tracking",
    ],
  },
  {
    id: "home-rescue-os",
    number: "02",
    title: "Home Rescue OS",
    subtitle: "On-Demand Home Services Platform",
    description:
      "Enterprise MERN-stack marketplace connecting homeowners with verified technicians. Features real-time slot booking, live status lifecycle, JWT role guards, Cloudinary photo uploads, and an Admin analytics control panel.",
    category: "fullstack",
    categoryLabel: "MERN Full-Stack",
    featured: true,
    tech: ["React 18", "TypeScript", "Tailwind v4", "Node.js", "MongoDB"],
    githubUrl: "https://github.com/Shivanibatra171/home-rescue-os",
    liveUrl: "", // TODO: Paste deployed link here when live
    mockup: "homerescue",
    highlights: [
      "Dedicated User, Worker & Admin portals with protected routes",
      "Cloud image hosting via Multer + Cloudinary integration",
      "Smart category, city & rating filters with booking state machine",
    ],
  },
  {
    id: "employeeplus",
    number: "03",
    title: "EmployeePlus Portal",
    subtitle: "Anonymous Feedback & Rewards Platform",
    description:
      "Workplace feedback system enforcing a strict Zero-Exposure Anonymity Guard. Employees share feedback, rate weekly pulse, earn transparent ledger points, and redeem perks moderated by HR/Admin.",
    category: "fullstack",
    categoryLabel: "Full-Stack",
    featured: true,
    tech: ["React 19", "Express 5", "PostgreSQL", "JWT", "REST API"],
    githubUrl: "https://github.com/Shivanibatra171/employeeplus",
    liveUrl: "", // TODO: Paste deployed link here when live
    mockup: "employeeplus",
    highlights: [
      "Strict zero-exposure anonymity across public feed & API responses",
      "Auditable transactional points ledger with auto-refund support",
      "HR Admin dashboard with moderation queue & reward catalog CRUD",
    ],
  },
  {
    id: "cricket-predictor",
    number: "04",
    title: "Cricket Match Predictor",
    subtitle: "Bayesian ODI Analytics Dashboard",
    description:
      "Interactive 5-tab analytics dashboard applying Bayesian inference on 2,400+ historical ODI matches to estimate real-time win probabilities, head-to-head stats, venue trends, and toss impact.",
    category: "ai",
    categoryLabel: "ML & Data Science",
    featured: true,
    tech: ["Python", "Flask", "Pandas", "Chart.js", "Bayesian ML"],
    githubUrl: "https://github.com/Shivanibatra171/cricket-match-predictor",
    liveUrl: "", // TODO: Paste deployed link here when live
    mockup: "cricket",
    highlights: [
      "Trained on 2,400+ real ODI match records with venue bias adjustments",
      "Interactive 5-tab web dashboard powered by Flask & Chart.js",
      "Live probability comparison for any two teams, venues & toss choices",
    ],
  },
  {
    id: "smart-job-portal",
    number: "05",
    title: "Smart Job Portal",
    subtitle: "Multi-Page Job Finder Web App",
    description:
      "Responsive multi-page job discovery platform with dynamic profession cards, category filtering, advanced regex form validation, and LocalStorage persistence for saved jobs and applications.",
    category: "frontend",
    categoryLabel: "Frontend Web App",
    featured: true,
    tech: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
    githubUrl: "https://github.com/Shivanibatra171/Smart-job-portal-",
    liveUrl: "https://cute-klepon-ae4302.netlify.app/",
    mockup: "jobportal",
    highlights: [
      "Live deployed on Netlify with instant profession & role discovery",
      "Dynamic job rendering with cascading search & form validation",
      "Client-side state persistence using browser LocalStorage API",
    ],
  },
  {
    id: "weather-outfit",
    number: "06",
    title: "Weather + Outfit Suggester",
    subtitle: "Smart Real-Time Weather Companion",
    description:
      "Full-stack weather application that fetches live forecasts via OpenWeatherMap API and recommends comfortable outfit combinations tailored to current temperature and sky conditions.",
    category: "fullstack",
    categoryLabel: "Full-Stack • API",
    featured: true,
    tech: ["React.js", "Python", "Flask", "OpenWeather API"],
    githubUrl: "https://github.com/Shivanibatra171/weather-outfit-suggester",
    liveUrl: "", // TODO: Paste deployed link here when live
    mockup: "weather",
    highlights: [
      "Live city search with real-time temperature, humidity & conditions",
      "Rule-based smart outfit pairing for every weather band",
      "Decoupled React frontend communicating with Python Flask backend",
    ],
  },
  {
    id: "kavo-ecommerce",
    number: "07",
    title: "Kavo E-Commerce",
    subtitle: "Multi-Currency Online Storefront",
    description:
      "Modern responsive e-commerce storefront featuring a sleek product catalog, interactive shopping cart, streamlined checkout flow, and multi-currency conversion supporting 19 countries.",
    category: "frontend",
    categoryLabel: "Frontend E-Commerce",
    featured: false,
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/Shivanibatra171/kavo-ecommerce",
    liveUrl: "", // TODO: Paste deployed link here when live
    mockup: "kavo",
    highlights: [
      "Multi-currency switcher supporting 19 international currencies",
      "Complete cart drawer, quantity controls & checkout UI flow",
      "Clean luxury product cards built with zero-dependency JS",
    ],
  },
  {
    id: "retail-sales-eda",
    number: "08",
    title: "Retail Sales EDA Analysis",
    subtitle: "Exploratory Data Analysis Notebook",
    description:
      "In-depth exploratory data analysis covering dataset cleaning, seasonal trend analysis, correlation heatmaps, bar charts, and scatter plots to uncover customer, product, and category sales insights.",
    category: "ai",
    categoryLabel: "Data Analysis",
    featured: false,
    tech: ["Python", "Jupyter", "Pandas", "Matplotlib", "Seaborn"],
    githubUrl: "https://github.com/Shivanibatra171/retail-sales-eda-analysis",
    liveUrl: "",
    mockup: "eda",
    highlights: [
      "End-to-end data cleaning, outlier checks & feature exploration",
      "Rich heatmaps, trend curves & category performance visuals",
    ],
  },
  {
    id: "stock-prediction",
    number: "09",
    title: "Stock Price Prediction",
    subtitle: "Time-Series ML Forecasting Model",
    description:
      "Machine learning regression workflow forecasting stock price trends from historical market data, moving averages, and technical indicators evaluated with Scikit-learn metrics.",
    category: "ai",
    categoryLabel: "Machine Learning",
    featured: false,
    tech: ["Python", "Scikit-learn", "Pandas", "Jupyter"],
    githubUrl: "https://github.com/Shivanibatra171/Stock-Price-Prediction",
    liveUrl: "",
    mockup: "stock",
    highlights: [
      "Historical price trend modeling with moving average features",
      "Regression comparison & visual forecast vs actual curves",
    ],
  },
  {
    id: "customer-segmentation",
    number: "10",
    title: "Customer Segmentation",
    subtitle: "K-Means Unsupervised Clustering",
    description:
      "Unsupervised machine learning notebook grouping retail customers into actionable behavioral segments using K-Means clustering, elbow method optimization, and cluster profiling.",
    category: "ai",
    categoryLabel: "Machine Learning",
    featured: false,
    tech: ["Python", "Scikit-learn", "K-Means", "Jupyter"],
    githubUrl: "https://github.com/Shivanibatra171/customer-segmentation-kmeans",
    liveUrl: "",
    mockup: "clusters",
    highlights: [
      "Optimal cluster selection using Elbow Method / WCSS analysis",
      "Visual scatter profiling across spending & income segments",
    ],
  },
  {
    id: "movie-rating-prediction",
    number: "11",
    title: "Movie Rating Prediction",
    subtitle: "Regression & Feature Engineering",
    description:
      "Predictive ML pipeline analyzing movie metadata, genres, cast, and release patterns to estimate audience ratings using data preprocessing and supervised regression models.",
    category: "ai",
    categoryLabel: "Machine Learning",
    featured: false,
    tech: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
    githubUrl: "https://github.com/Shivanibatra171/movie-rating-prediction",
    liveUrl: "",
    mockup: "movie",
    highlights: [
      "Feature encoding for genres, directors & release attributes",
      "Trained and evaluated supervised regression estimators",
    ],
  },
  {
    id: "titanic-survival",
    number: "12",
    title: "Titanic Survival Model",
    subtitle: "Classification Benchmark Project",
    description:
      "Classic supervised classification project featuring missing-value imputation, categorical feature engineering, exploratory survival charts, and model evaluation on the Titanic dataset.",
    category: "ai",
    categoryLabel: "Machine Learning",
    featured: false,
    tech: ["Python", "Pandas", "Scikit-learn", "Jupyter"],
    githubUrl: "https://github.com/Shivanibatra171/Titanic-Survival-",
    liveUrl: "",
    mockup: "titanic",
    highlights: [
      "Clean preprocessing & feature engineering pipeline",
      "Classification accuracy evaluation with confusion matrix insights",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Machine Learning Intern",
    org: "FlyRank AI",
    type: "Remote",
    period: "Jun 2026 – Present",
    points: [
      "Work on machine learning pipelines and model development tasks within an AI-focused team.",
      "Apply Python-based ML tools to solve practical problems and build AI-driven solutions.",
    ],
  },
  {
    role: "Website Development Intern",
    org: "GWS Digital Services",
    type: "Remote",
    period: "Jul 2026 – Aug 2026",
    points: [
      "Completed a 6-week internship delivering full-stack web features including the EmployeePlus portal.",
      "Built responsive interfaces, REST APIs, and database-backed workflows with real industry practices.",
    ],
  },
  {
    role: "Agentic AI Ambassador",
    org: "MindHYVE.ai",
    type: "Remote",
    period: "Nov 2025 – Present",
    points: [
      "Promote AI-powered agentic tools across developer and student communities.",
      "Create technical demos and educational content showcasing real-world AI applications.",
    ],
  },
  {
    role: "Python Developer Intern",
    org: "HexSoftwares",
    type: "Remote",
    period: "Jul 2025 – Present",
    points: [
      "Develop Python backend solutions and clean, maintainable automation scripts.",
      "Build web scraping pipelines with BeautifulSoup and Requests to automate data collection.",
    ],
  },
];

const LEADERSHIP = [
  {
    role: "Deputy General Secretary",
    org: "Sindh Educational Organization (SEO)",
    period: "2024 – Present",
    detail: "Lead educational events, career seminars, and student empowerment initiatives across teams.",
  },
  {
    role: "Executive Member — AI & Data Science",
    org: "CS Society, Sukkur IBA University",
    period: "Present",
    detail: "Organize student-led AI/ML workshops, technical engagement, and knowledge-sharing sessions.",
  },
];

const CERTIFICATIONS = [
  { name: "Google AI Professional Certificate", issuer: "Google / Coursera", year: "2026" },
  { name: "MongoDB Developer Certification", issuer: "MongoDB, Inc.", year: "2026" },
  { name: "Google Prompting Essentials", issuer: "Google / Coursera", year: "2026" },
  { name: "6-Week Website Dev Internship", issuer: "GWS Digital Services", year: "2026" },
  { name: "5th Digital Pakistan Cybersecurity Hackathon", issuer: "3-Day Workshop", year: "2025" },
  { name: "CS250: Python for Data Science", issuer: "Saylor Academy", year: "2025" },
  { name: "Crash Course on Python", issuer: "Google / Coursera", year: "2025" },
  { name: "Python (Basic) & SQL (Basic)", issuer: "HackerRank", year: "2025" },
  { name: "Web Development (HTML, CSS, JS)", issuer: "Great Learning", year: "2024" },
];
