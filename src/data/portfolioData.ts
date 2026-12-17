import type { PortfolioConfig } from "../types/portfolio";

export const portfolioData: PortfolioConfig = {
  profile: {
    name: "Rojit Khadgi",
    shortMark: "RK",
    role: "Computer Science Undergraduate · Full-Stack, AI & Data Analytics",
    location: "Kathmandu, Nepal",
    timezone: "Asia/Kathmandu",
    githubHandle: "ROJIT270",
    portraitPath: "./assets/portrait.jpg",
    resumePath: "./assets/RojitKhadgiResume.pdf",
    resumeFileName: "RojitKhadgi_CV_Resume.pdf",
    summary:
      "A motivated student of Bachelor in Computer Science currently studying at IIMS College seeking an internship in Software Development, Full-Stack Engineering, AI/Data Analytics, or any IT-related field. Experienced in end-to-end system design, interactive dashboarding, data annotation, and model training, with a strong foundation in Python and Java alongside modern AI pipelines, collaborative agile sprints, and web frameworks.",
    bioParagraphs: [
      "I'm a Bachelor in Computer Science undergraduate at IIMS College in Kathmandu (graduating January 2027) and a 2026 CloudMandap DAAI Fellowship graduate.",
      "I enjoy building end-to-end systems—from textbook-grounded RAG platforms and custom YOLOv8 computer vision pipelines to Salesforce LWC portals, interactive Tableau dashboards, and solar-powered IoT digital twins."
    ],
    values: [
      "Ship practical systems that solve real problems instead of toy demos",
      "Keep interfaces crisp, fast, and backed by clean engineering architecture",
      "Collaborate openly in agile sprints and improve with every iteration"
    ],
    quickFacts: [
      { label: "Expected Graduation", value: "January 2027 (IIMS College)" },
      { label: "Fellowship", value: "DAAI Fellow · CloudMandap (2026)" },
      { label: "Academics", value: "+2 CS: 3.67 GPA · SEE: 3.85 GPA" },
      { label: "Languages", value: "English & Nepali" }
    ]
  },

  polaroids: [
    {
      id: "portrait-card",
      variant: "portrait",
      caption: "Rojit Khadgi · Kathmandu",
      dateLabel: "2026",
      backTitle: "Hello from Kathmandu",
      backText:
        "Computer Science undergraduate seeking an internship in Software Development, Full-Stack Engineering, AI/Data Analytics, or IT. Strong foundation in Python and Java with hands-on work across RAG, YOLOv8, Salesforce LWC, Tableau, and IoT.",
      tags: ["IIMS College", "Jan 2027", "Open to Internships"]
    },
    {
      id: "hackathon-card",
      variant: "hackathon",
      caption: "48-Hour Hackathon Sprint",
      dateLabel: "3rd Place",
      backTitle: "IIMS Hackathon 3.0",
      backText:
        "Built FootStats in 48 hours—creating the dataset and annotations, training YOLOv8 + ByteTrack for futsal detection and tracking, and serving heatmaps, possession stats, and pass networks through FastAPI.",
      tags: ["YOLOv8", "ByteTrack", "FastAPI", "Boxing"]
    },
    {
      id: "linux-card",
      variant: "linux",
      caption: "Daily Driver Setup",
      dateLabel: "Arch + Hyprland",
      backTitle: "Lean, Fast Tooling",
      backText:
        "I work on Arch Linux with Hyprland and Zed, keeping hardware responsive and workflows keyboard-driven while building full-stack, AI, and IoT projects.",
      tags: ["Arch Linux", "Hyprland", "Zed", "Git"]
    }
  ],

  projects: [
    // ---- 5 Flagship Projects from CV ----
    {
      id: "dsanexus",
      title: "DSANexus: AI-Powered DSA Learning Platform",
      subtitle: "Textbook-Grounded RAG Learning Platform",
      category: "fullstack",
      categoryLabel: "Full-Stack & AI",
      metric: "RAG · Pinecone · Llama 3.2 · React",
      highlightBadge: "Capstone",
      summary:
        "Full-stack Retrieval-Augmented Generation (RAG) platform that answers Data Structures and Algorithms queries using verified academic textbooks.",
      bullets: [
        "Integrated semantic search with Pinecone and Sentence Transformers, cross-encoder reranking, local Llama 3.2 generation via Unsloth, and Groq-based response validation.",
        "Implemented source citations, streaming chat, user authentication, and automated Mermaid diagram generation using React, TypeScript, FastAPI, Python, and SQLAlchemy."
      ],
      tags: ["React", "TypeScript", "FastAPI", "Python", "SQLAlchemy", "RAG", "Pinecone", "Git"],
      githubUrl: "https://github.com/ROJIT270/DSANexus_Capstone",
      linkedinUrl: "https://lnkd.in/p/gSTMgYWW"
    },
    {
      id: "footstats",
      title: "FootStats: AI-Based Futsal Match Analytics Platform",
      subtitle: "YOLOv8 & ByteTrack Tactical Match Intelligence",
      category: "ai",
      categoryLabel: "AI & Computer Vision",
      metric: "YOLOv8 · ByteTrack · OpenCV · FastAPI",
      highlightBadge: "3rd Place · IIMS Hackathon 3.0",
      summary:
        "Built during a 48-hour hackathon sprint to convert futsal match footage into tactical dashboards featuring possession analysis, player heatmaps, pass networks, ratings, and annotated video.",
      bullets: [
        "Built the computer vision pipeline using a custom-trained YOLOv8 model and ByteTrack for player detection and tracking, creating the training dataset and generating data annotations.",
        "Implemented team assignment, possession estimation, pass analysis, and player statistics with Python and OpenCV, paired with a FastAPI backend and responsive HTML/CSS/JavaScript dashboard."
      ],
      tags: ["Python", "YOLOv8", "OpenCV", "Data Annotation", "FastAPI", "HTML", "CSS", "Git"],
      githubUrl: "https://github.com/NishanMaharjan5/Futstats",
      secondaryRepoUrl: "https://github.com/ROJIT270/HACKATHON_FUTSTATSUI",
      secondaryRepoLabel: "Dashboard UI Repo",
      linkedinUrl: "https://lnkd.in/p/gf6S-g3P"
    },
    {
      id: "salesforce-portal",
      title: "Salesforce Student Management Portal",
      subtitle: "Student Lifecycle & Academic Dashboard",
      category: "cloud",
      categoryLabel: "Cloud & CRM",
      metric: "Salesforce · LWC · Apex · SOQL",
      highlightBadge: "DAAI Fellowship",
      summary:
        "Salesforce-based student management portal using Lightning Web Components (LWC) and Apex to manage the full student lifecycle from Prospect and Applicant to Enrolled and Alumnus.",
      bullets: [
        "Created role-specific dashboards tracking application progress, GPA, tuition paid and outstanding, notifications, task activity, pipeline filtering, and email composition.",
        "Implemented email-based six-digit verification and an Apex controller using with sharing and typed wrapper classes to securely deliver structured data via SOQL, JavaScript, HTML, and CSS."
      ],
      tags: ["Salesforce", "LWC", "Apex", "SOQL", "JavaScript", "HTML", "CSS"],
      linkedinUrl: "https://lnkd.in/p/gehCWrc4"
    },
    {
      id: "womens-t20i",
      title: "Women's T20I Tactical Phase Analytics Dashboard",
      subtitle: "267,156 Deliveries Across 1,139 International Matches",
      category: "data",
      categoryLabel: "Data Analytics",
      metric: "267,156 Deliveries · 88 Teams · 62 Countries",
      highlightBadge: "Tableau BI",
      summary:
        "Interactive Tableau dashboard analyzing 267,156 deliveries across 1,139 Women's T20 International matches spanning 88 teams and 62 countries.",
      bullets: [
        "Applied FIXED LOD expressions, calculated fields, and accessible visualization design to uncover batting phase trends and deliver actionable tactical insights.",
        "Built interactive multi-view filtering across match phases, scoring worms, team efficiency, host venues, and dismissals."
      ],
      tags: ["Tableau", "FIXED LOD", "Data Visualization", "Analytics"],
      githubUrl: "https://github.com/ROJIT270/womens-t20i-tactical-analytics"
    },
    {
      id: "jalsanket",
      title: "JalSanket: IoT Water Quality Monitoring & Digital Twin",
      subtitle: "Solar-Powered ESP32-S3 Telemetry Simulation",
      category: "iot",
      categoryLabel: "IoT & Telemetry",
      metric: "ESP32-S3 · MQTT/TLS · ThingsBoard · SQLite",
      highlightBadge: "Digital Twin",
      summary:
        "Solar-powered IoT water-quality monitoring simulation for ESP32-S3 nodes tracking pH, turbidity, TDS, temperature, and flow using Python, ThingsBoard, MQTT, and SQLite.",
      bullets: [
        "Implemented MQTT/TLS telemetry with QoS 1 delivery, real-time dashboards, alarm rules, and offline SQLite buffering with recovery backfill.",
        "Validated system resilience via fault-scenario testing covering contamination events, network outages, and authentication failures."
      ],
      tags: ["Python", "ThingsBoard", "MQTT", "SQLite", "SQL", "IoT"],
      githubUrl: "https://github.com/ROJIT270/jalsanket-iot-telemetry"
    },

    // ---- 4 Additional Academic & GitHub Builds ----
    {
      id: "nepal-earthquake-ml",
      title: "Nepal Earthquake Analysis & Forecasting",
      subtitle: "Random Forest & LSTM Seismic Modeling",
      category: "ai",
      categoryLabel: "AI & Data",
      metric: "Random Forest · LSTM · Dask",
      summary:
        "Ten-year Nepal seismic dataset exploration (2015–2025) pairing a Random Forest classifier for M >= 5.0 quakes with an LSTM magnitude forecasting model.",
      bullets: [
        "Used Pandas and Dask for scalable preprocessing and exploratory visualizations of hourly quake counts, magnitude distributions, and depth-magnitude relationships.",
        "Trained and evaluated a Random Forest classifier and TensorFlow LSTM sequence model in Google Colab with scikit-learn."
      ],
      tags: ["Python", "TensorFlow", "scikit-learn", "Dask", "LSTM"],
      image: "./assets/projects/earthquake-ml.png",
      githubUrl: "https://github.com/ROJIT270/MLPC_IDV_Assignment"
    },
    {
      id: "nepal-str-clustering",
      title: "Nepal District Student–Teacher Ratio Clustering",
      subtitle: "76-District K-Means Educational EDA",
      category: "data",
      categoryLabel: "Data Analytics",
      metric: "76 Districts · Silhouette 0.534",
      summary:
        "District-level analysis of Student–Teacher Ratios (STR) across 76 Nepalese districts using exploratory visualizations and K-Means clustering.",
      bullets: [
        "Cleaned and transformed level-wise STR data across 76 districts, producing histograms, boxplots, heatmaps, and provincial comparison charts.",
        "Applied K-Means clustering (silhouette score = 0.534) to group districts by educational resource profile and identify underserved regions."
      ],
      tags: ["Python", "K-Means", "Data Visualization", "EDA", "Jupyter"],
      image: "./assets/projects/str-clustering.png",
      githubUrl: "https://github.com/ROJIT270/DAML_Indv_Assignment"
    },
    {
      id: "banking-gui",
      title: "Banking System Desktop Application",
      subtitle: "Object-Oriented Java & Swing Application",
      category: "fullstack",
      categoryLabel: "Java & OOP",
      metric: "Java · Swing · OOP",
      summary:
        "Object-oriented Java desktop application simulating core banking operations including account creation, deposits, withdrawals, balance checks, and transactions.",
      bullets: [
        "Architected modular Java OOP classes encapsulating account workflows, balance validation, and transaction records.",
        "Built an interactive desktop graphical interface using Java Swing."
      ],
      tags: ["Java", "Swing", "OOP", "Desktop"],
      image: "./assets/projects/banking-gui.png",
      githubUrl: "https://github.com/ROJIT270/BankingSystem_Demo"
    },
    {
      id: "student-registration",
      title: "Student Course Registration System",
      subtitle: "Java Desktop Enrollment Manager",
      category: "fullstack",
      categoryLabel: "Java & OOP",
      metric: "Java · CRUD Persistence",
      summary:
        "Java desktop application enabling students and administrators to enroll, update, inspect, and manage course registrations with persistent storage.",
      bullets: [
        "Implemented full CRUD management for student profiles and enrolled courses with input validation.",
        "Built a structured desktop UI with local record persistence in Java."
      ],
      tags: ["Java", "OOP", "CRUD", "Desktop"],
      image: "./assets/projects/student-reg.png",
      githubUrl: "https://github.com/ROJIT270/Student_Course_Registration_System"
    }
  ],

  education: [
    {
      id: "iims-bsc",
      yearLabel: "2027",
      monthLabel: "JAN",
      circledDay: "27",
      degree: "Bachelor of Computer Science",
      institution: "IIMS College",
      level: "Undergraduate Degree",
      period: "Current · Expected Graduation: January 2027",
      statusBadge: "Expected Jan 2027",
      summary:
        "Pursuing a Bachelor in Computer Science with hands-on focus in end-to-end software design, full-stack engineering, AI pipelines, IoT telemetry, and interactive data analytics.",
      coursework: [
        "AI & Machine Learning",
        "Data Analytics & Visualization",
        "Software Engineering & Agile",
        "IoT Systems & Telemetry"
      ]
    },
    {
      id: "lympia-plus2",
      yearLabel: "11–12",
      monthLabel: "+2 CS",
      circledDay: "3.67",
      degree: "+2 in Computer Science",
      institution: "Lympia National College",
      level: "Grades 11–12",
      gpa: "3.67",
      period: "Grades 11–12",
      statusBadge: "GPA: 3.67",
      summary:
        "Higher secondary specialization in Computer Science, building strong fundamentals in programming logic, database concepts, and mathematics.",
      coursework: ["Computer Science", "Programming Fundamentals", "Mathematics", "Physics"]
    },
    {
      id: "alchemist-see",
      yearLabel: "N–10",
      monthLabel: "SEE",
      circledDay: "3.85",
      degree: "Secondary Education Examination (SEE)",
      institution: "Alchemist Academy",
      level: "Grades N–10",
      gpa: "3.85",
      period: "Grades N–10",
      statusBadge: "GPA: 3.85",
      summary:
        "Completed secondary schooling with distinction, developing strong analytical foundations and early interest in computing.",
      coursework: ["Optional Mathematics", "Computer Science", "Science", "English"]
    }
  ],

  achievements: [
    {
      id: "hackathon-3rd",
      title: "3rd Place · IIMS Hackathon 3.0",
      tag: "48-Hour Sprint",
      detail:
        "Built FootStats, an AI-based futsal match analytics platform with custom YOLOv8 detection, ByteTrack tracking, heatmaps, and pass networks.",
      color: "amber"
    },
    {
      id: "daai-grad",
      title: "DAAI Fellowship Graduate (2026)",
      tag: "Commencement Recognition",
      detail:
        "Recognized at the DAAI Fellowship Commencement Ceremony by IIMS College and CloudMandap Pvt. Ltd. for enterprise Salesforce CRM delivery.",
      color: "sage"
    }
  ],

  experience: [
    {
      id: "cloudmandap-daai",
      role: "DAAI Fellow (3-Month Fellowship)",
      company: "CloudMandap Pvt. Ltd.",
      period: "2026",
      summary:
        "Completed a 3-month industry-focused fellowship centered on Salesforce development, enterprise workflows, and professional workplace collaboration.",
      bullets: [
        "Built practical CRM solutions using Lightning Web Components (LWC), Apex, and SOQL while collaborating with fellow trainees and industry mentors.",
        "Gained hands-on experience delivering business value, managing project milestones, and operating effectively inside a modern software team environment."
      ],
      tech: ["Salesforce", "LWC", "Apex", "SOQL", "Agile Collaboration"],
      linkedinUrl: "https://lnkd.in/p/gSTMgYWW"
    }
  ],

  bookshelf: [
    {
      id: "languages",
      spineTitle: "LANGUAGES",
      category: "Core Languages",
      spineColor: "#B85D3B",
      accentColor: "#F5C29B",
      description:
        "Strong foundation in Python and Java alongside relational and Salesforce query languages and web fundamentals.",
      skills: [
        { name: "Python", level: "Core", filterKeyword: "Python" },
        { name: "Java", level: "Core", filterKeyword: "Java" },
        { name: "TypeScript", level: "Proficient", filterKeyword: "TypeScript" },
        { name: "SQL", level: "Proficient", filterKeyword: "SQL" },
        { name: "SOQL", level: "Salesforce", filterKeyword: "SOQL" },
        { name: "HTML", level: "Proficient", filterKeyword: "HTML" },
        { name: "CSS", level: "Proficient", filterKeyword: "CSS" }
      ]
    },
    {
      id: "ai-data",
      spineTitle: "AI & DATA",
      category: "AI, Vision & Analytics",
      spineColor: "#3D6B59",
      accentColor: "#A6DFC5",
      description:
        "Hands-on experience across dataset annotation, YOLOv8 model training, RAG pipelines, and interactive Tableau dashboards.",
      skills: [
        { name: "RAG Architecture", level: "Applied", filterKeyword: "RAG" },
        { name: "YOLOv8 Model Training", level: "Computer Vision", filterKeyword: "YOLOv8" },
        { name: "OpenCV", level: "Computer Vision", filterKeyword: "OpenCV" },
        { name: "Data Annotation & Datasets", level: "ML Ops", filterKeyword: "Annotation" },
        { name: "Pinecone", level: "Vector DB", filterKeyword: "Pinecone" },
        { name: "Tableau", level: "BI & LOD", filterKeyword: "Tableau" }
      ]
    },
    {
      id: "web-cloud",
      spineTitle: "WEB & CLOUD",
      category: "Web, CRM & IoT",
      spineColor: "#3B5278",
      accentColor: "#A5C4F2",
      description:
        "Full-stack web apps, Salesforce enterprise CRM components, and resilient MQTT/ThingsBoard telemetry systems.",
      skills: [
        { name: "React", level: "Frontend", filterKeyword: "React" },
        { name: "FastAPI", level: "Backend API", filterKeyword: "FastAPI" },
        { name: "SQLAlchemy", level: "ORM", filterKeyword: "SQLAlchemy" },
        { name: "Salesforce (LWC, Apex)", level: "Enterprise CRM", filterKeyword: "Salesforce" },
        { name: "ThingsBoard", level: "IoT Platform", filterKeyword: "ThingsBoard" },
        { name: "MQTT", level: "Telemetry", filterKeyword: "MQTT" },
        { name: "SQLite", level: "Embedded DB", filterKeyword: "SQLite" }
      ]
    },
    {
      id: "tools-craft",
      spineTitle: "WORKFLOW",
      category: "Tools & Soft Skills",
      spineColor: "#7A5670",
      accentColor: "#E4B8D8",
      description:
        "Collaborative engineering habits honed through agile sprints, hackathons, and enterprise fellowship delivery.",
      skills: [
        { name: "Git & GitHub", level: "Version Control", filterKeyword: "Git" },
        { name: "Agile Collaboration", level: "Teamwork", filterKeyword: "Full-Stack" },
        { name: "Problem Solving", level: "Systems", filterKeyword: "Python" },
        { name: "Communication (EN / NE)", level: "Bilingual", filterKeyword: "Tableau" }
      ]
    }
  ],

  contact: {
    email: "rojitkhadgi96@gmail.com",
    phone: "+977 9808451964",
    location: "Kathmandu, Nepal",
    formspreeEndpoint: "https://formspree.io/f/mpqwvbwy",
    note: "Seeking internships in Software Development, Full-Stack Engineering, AI/Data Analytics, or IT. Drop a postcard below or reach out directly.",
    socials: [
      { label: "GitHub", href: "https://github.com/ROJIT270", handle: "ROJIT270" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/rojit-khadgi-1b1a41398/",
        handle: "Rojit Khadgi"
      },
      { label: "X", href: "https://x.com/Rojit96", handle: "@Rojit96" }
    ]
  }
};
