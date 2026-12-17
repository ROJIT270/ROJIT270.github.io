import type { PortfolioConfig } from "../types/portfolio";

export const portfolioData: PortfolioConfig = {
  profile: {
    name: "Rojit Khadgi",
    shortMark: "RK",
    roleHeadline: "Computer Science Undergraduate · AI, CV & Full-Stack Builder",
    availability: "Open to IT, Software & AI/ML Internships",
    location: "Kathmandu, Nepal",
    timezone: "Asia/Kathmandu",
    languages: ["English", "Nepali"],
    // Replace this file inside public/assets/portrait.jpg to update your wall frame & bio photo
    portraitPath: "./assets/portrait.jpg",
    resumePath: "./assets/RojitKhadgiResume.pdf",
    resumeFileName: "RojitKhadgiResume.pdf",
    bioParagraphs: [
      "I'm a Computer Science undergraduate at IIMS College in Kathmandu and a 2026 CloudMandap DAAI Fellow, graduating in January 2027.",
      "I enjoy building practical systems end-to-end—whether that means training forecasting and computer vision models in Python, wiring up IoT telemetry dashboards, crafting clean full-stack web applications, or tuning Linux environments on Arch and Hyprland.",
      "Outside of code, you'll usually find me training boxing or refining workflows until they feel effortless."
    ],
    quickFacts: [
      { label: "Expected Graduation", value: "January 2027" },
      { label: "Fellowship", value: "2026 CloudMandap DAAI Fellow" },
      { label: "Primary OS", value: "Arch Linux (CachyOS / Hyprland)" },
      { label: "Focus Areas", value: "AI/ML · CV · IoT · Full-Stack" }
    ]
  },

  // Displayed directly on the wall calendar object inside the interactive room
  calendarBadge: {
    month: "JAN",
    year: "2027",
    highlightDay: "27",
    caption: "Expected Graduation · B.Sc. (Hons) CS"
  },

  projects: [
    {
      id: "jalsanket",
      title: "JalSanket — IoT Water Quality Telemetry",
      category: "iot",
      categoryLabel: "IoT & Telemetry",
      featured: true,
      metric: "MQTT · SQL · ThingsBoard",
      summary:
        "End-to-end water quality monitoring and digital-twin telemetry system with automated ingestion, relational logging, and dashboard exports.",
      details:
        "Designed and implemented a complete IoT telemetry pipeline to collect, validate, log, and visualize live water quality readings. Includes structured SQL schemas, ThingsBoard dashboard and node exports, Python ingestion scripts, and a reproducible demo runner.",
      tags: ["Python", "IoT", "ThingsBoard", "SQL", "Telemetry"],
      // Add screenshot at public/assets/projects/jalsanket.png and uncomment below:
      // image: "./assets/projects/jalsanket.png",
      githubUrl: "https://github.com/ROJIT270"
    },
    {
      id: "womens-t20i",
      title: "Women's T20I Tactical Analytics",
      category: "data",
      categoryLabel: "Data Analytics",
      featured: true,
      metric: "1,139 Matches · 5 Views",
      summary:
        "Interactive tactical analytics suite examining 1,139 decisive international T20I matches (Jan 2024 – Oct 2026) across phases, scoring worms, and venues.",
      details:
        "Built a five-view Tableau tactical dashboard covering Phase Divergence, 20-Over Scoring Worm, Team Efficiency, Host Venue Atlas, and Dismissal Breakdown with dynamic cross-filtering by Focus Team, Host Country, and Dismissal Mode.",
      tags: ["Tableau", "Data Visualization", "Python", "Sports Analytics"],
      githubUrl: "https://github.com/ROJIT270/womens-t20i-tactical-analytics"
    },
    {
      id: "footstats",
      title: "FootStats — Computer Vision Sports Analytics",
      category: "ai",
      categoryLabel: "AI & Vision",
      featured: true,
      metric: "CV · Match Intelligence",
      summary:
        "Computer vision and analytics pipeline built to extract actionable tactical signals and player movement metrics from football footage.",
      details:
        "Combines object-detection workflows with structured statistical pipelines to quantify match dynamics, player activity, and tactical patterns from match video.",
      tags: ["Python", "Computer Vision", "AI/ML", "Analytics"],
      githubUrl: "https://github.com/ROJIT270"
    },
    {
      id: "dsanexus",
      title: "DSANexus",
      category: "systems",
      categoryLabel: "Full-Stack",
      featured: true,
      metric: "Full-Stack · Algorithms",
      summary:
        "Full-stack web platform engineered around structured Data Structures & Algorithms practice and progress tracking.",
      details:
        "Built to organize, practice, and reinforce core Data Structures and Algorithms concepts through a fast, clean full-stack web architecture.",
      tags: ["Full-Stack", "DSA", "Web App", "Backend"],
      githubUrl: "https://github.com/ROJIT270"
    },
    {
      id: "nepal-earthquake-ml",
      title: "Nepal Earthquake Analysis & Forecasting",
      category: "ai",
      categoryLabel: "AI & Vision",
      featured: false,
      metric: "Random Forest · LSTM",
      summary:
        "Seismic analysis (2015–2025) pairing a Random Forest classifier for M >= 5.0 events with an LSTM magnitude forecasting model.",
      details:
        "Processed a decade of Nepal earthquake records using Pandas and Dask for scalable EDA. Trained and evaluated a Random Forest classifier to flag major quakes (magnitude >= 5.0) alongside a TensorFlow LSTM time-series model for forecasting.",
      tags: ["Python", "TensorFlow", "scikit-learn", "Dask", "LSTM"],
      image: "./assets/projects/earthquake-ml.png",
      githubUrl: "https://github.com/ROJIT270/MLPC_IDV_Assignment"
    },
    {
      id: "nepal-str-clustering",
      title: "Nepal District Student–Teacher Ratio Clustering",
      category: "data",
      categoryLabel: "Data Analytics",
      featured: false,
      metric: "76 Districts · Silhouette 0.534",
      summary:
        "District-level education resource analysis across 76 Nepalese districts using K-Means clustering and exploratory visualization.",
      details:
        "Cleaned and normalized level-wise Student–Teacher Ratio datasets across 76 districts, produced multi-chart exploratory visuals, and segmented districts via K-Means clustering (silhouette score 0.534) to surface underserved regions.",
      tags: ["Python", "K-Means", "EDA", "Jupyter"],
      image: "./assets/projects/str-clustering.png",
      githubUrl: "https://github.com/ROJIT270/DAML_Indv_Assignment"
    },
    {
      id: "banking-gui",
      title: "Banking System Desktop Application",
      category: "systems",
      categoryLabel: "Full-Stack & Java",
      featured: false,
      metric: "Java · Swing GUI",
      summary:
        "Object-oriented Java desktop application supporting account creation, deposits, withdrawals, balance queries, and transaction logs.",
      details:
        "Engineered a modular Java desktop simulator built with Swing and clean OOP architecture to handle account lifecycle operations and transactional state.",
      tags: ["Java", "Swing", "OOP", "Desktop"],
      image: "./assets/projects/banking-gui.png",
      githubUrl: "https://github.com/ROJIT270/BankingSystem_Demo"
    },
    {
      id: "student-registration",
      title: "Student Course Registration System",
      category: "systems",
      categoryLabel: "Full-Stack & Java",
      featured: false,
      metric: "Java · CRUD Persistence",
      summary:
        "Desktop enrollment manager allowing students and admins to add, update, search, and manage course registrations.",
      details:
        "Java desktop system implementing full CRUD workflows for student records and course enrollments with persistent storage and form validation.",
      tags: ["Java", "Desktop", "CRUD", "Data Persistence"],
      image: "./assets/projects/student-reg.png",
      githubUrl: "https://github.com/ROJIT270/Student_Course_Registration_System"
    }
  ],

  education: [
    {
      id: "iims-bsc-cs",
      degree: "Bachelor of Computer Science (Honours)",
      institution: "IIMS College",
      location: "Kathmandu, Nepal",
      period: "2022 — Jan 2027 (Expected)",
      statusBadge: "Graduating Jan 2027",
      graduationDate: "January 2027",
      summary:
        "Undergraduate computer science program combining foundational algorithms and software engineering with applied AI, IoT, and data analytics coursework.",
      highlights: [
        "Core focus across Machine Learning, Data Analytics & Visualization, IoT Systems, and Software Design",
        "Built applied academic and capstone engineering systems including JalSanket IoT Telemetry and seismic ML forecasting",
        "Final-year transition toward full-time IT, Software Engineering, and AI/ML internship roles"
      ]
    },
    {
      id: "cloudmandap-daai",
      degree: "DAAI Fellowship",
      institution: "CloudMandap",
      location: "Kathmandu, Nepal",
      period: "2026",
      statusBadge: "Fellowship",
      summary:
        "Hands-on technical fellowship emphasizing modern cloud engineering, containerized workflows, and applied AI deployment.",
      highlights: [
        "Practiced production-minded cloud infrastructure, Linux tooling, and deployment automation",
        "Collaborated on real-world engineering exercises bridging backend services and AI workflows"
      ]
    }
  ],

  skillGroups: [
    {
      id: "ai-cv",
      title: "AI, Machine Learning & Vision",
      description:
        "Predictive modeling, time-series forecasting, clustering, and vision-based analytics pipelines.",
      skills: ["Python", "PyTorch", "TensorFlow", "scikit-learn", "OpenCV", "Pandas", "Dask"]
    },
    {
      id: "fullstack",
      title: "Full-Stack & Software Engineering",
      description:
        "Responsive web interfaces, REST backends, relational databases, and object-oriented desktop systems.",
      skills: ["React", "TypeScript", "JavaScript", "HTML & CSS", "Django", "Java", "SQL", "Git & GitHub"]
    },
    {
      id: "systems-iot",
      title: "Cloud, IoT & Analytics",
      description:
        "Telemetry pipelines, Linux workstation administration, container basics, and executive dashboards.",
      skills: ["Arch Linux / Hyprland", "ThingsBoard & MQTT", "AWS Fundamentals", "Docker", "Tableau"]
    }
  ],

  contact: {
    email: "rojitkhadgi96@gmail.com",
    formspreeEndpoint: "https://formspree.io/f/mpqwvbwy",
    note: "Looking for IT, Software, or AI/ML internships, interesting collaborations, or a thoughtful conversation about engineering.",
    socials: [
      { label: "GitHub", href: "https://github.com/ROJIT270", handle: "@ROJIT270" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/rojit-khadgi-1b1a41398/",
        handle: "Rojit Khadgi"
      },
      { label: "X", href: "https://x.com/Rojit96", handle: "@Rojit96" }
    ]
  }
};
