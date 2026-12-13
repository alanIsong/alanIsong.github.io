const PORTFOLIO_DATA = {
  modules: [
    // Year 4 (2026-27)
    { year: 4, code: "—", name: "Data Visualisation", credits: 5, mark: null, grade: "Pending", status: "pending" },
    { year: 4, code: "—", name: "Private Cloud Architecture", credits: 5, mark: null, grade: "Pending", status: "pending" },
    { year: 4, code: "—", name: "System Operations Cloud", credits: 5, mark: null, grade: "Pending", status: "pending" },
    { year: 4, code: "—", name: "Ethics and IT/Data Governance", credits: 5, mark: null, grade: "Pending", status: "pending" },
    { year: 4, code: "—", name: "Final Year Project", credits: 10, mark: null, grade: "Pending", status: "pending" },

    // Year 3 (2025-26)
    { year: 3, code: "OPSY H3003", name: "Operating Systems", credits: 5, mark: 52, grade: "C1", status: "official" },
    { year: 3, code: "DBAS H3001", name: "Big Data Technologies", credits: 5, mark: 50, grade: "C1", status: "official" },
    { year: 3, code: "WEBD H3001", name: "Server-side Web Development", credits: 5, mark: 58, grade: "C3", status: "official" },
    { year: 3, code: "DATA H3013", name: "Sustainable Data Structures & Algorithms", credits: 10, mark: 51, grade: "C3", status: "official" },
    { year: 3, code: "CRDD H1200", name: "Digital Transformation", credits: 5, mark: 69, grade: "B1", status: "official" },
    { year: 3, code: "EXLE H3035", name: "Experiential Learning", credits: 30, mark: null, grade: "PS (Pass)", status: "official" },

    // Year 2 (2024-25)
    { year: 2, code: "—", name: "Cloud Computing", credits: 5, mark: null, grade: "Passed", status: "passed" },
    { year: 2, code: "—", name: "Artificial Intelligence", credits: 5, mark: null, grade: "Passed", status: "passed" },
    { year: 2, code: "—", name: "Web Development & Technologies", credits: 10, mark: null, grade: "Passed", status: "passed" },
    { year: 2, code: "—", name: "Databases", credits: 5, mark: null, grade: "Passed", status: "passed" },
    { year: 2, code: "—", name: "Object Oriented Software Development", credits: 5, mark: null, grade: "Passed", status: "passed" },
    { year: 2, code: "—", name: "Cyber Security", credits: 5, mark: null, grade: "Passed", status: "passed" },
    { year: 2, code: "—", name: "Project", credits: 10, mark: null, grade: "Passed", status: "passed" },

    // Year 1 (2023-24)
    { year: 1, code: "—", name: "Software Development", credits: 10, mark: null, grade: "Passed", status: "passed" },
    { year: 1, code: "—", name: "Web User Experience & Database Design", credits: 10, mark: null, grade: "Passed", status: "passed" },
    { year: 1, code: "—", name: "Infrastructure (Architecture, OS & Networks)", credits: 10, mark: null, grade: "Passed", status: "passed" },
    { year: 1, code: "—", name: "Discrete Mathematics, Statistics & Probability", credits: 10, mark: null, grade: "Passed", status: "passed" },
    { year: 1, code: "—", name: "The Nature of Enterprise Computing", credits: 10, mark: null, grade: "Passed", status: "passed" },
    { year: 1, code: "—", name: "Critical Skills Development", credits: 5, mark: null, grade: "Passed", status: "passed" },
    { year: 1, code: "—", name: "Social Media Communications", credits: 5, mark: null, grade: "Passed", status: "passed" }
  ],

  yearSummaries: [
    { label: "Year 1", avg: 0, display: "Passed", note: "Year passed" },
    { label: "Year 2", avg: 0, display: "Passed", note: "Year passed" },
    { label: "Year 3", avg: 55.1, note: "Official TU Dublin results" },
    { label: "Year 4", avg: 0, note: "Results pending" }
  ],

  projects: [
    {
      id: "fyp-recovery",
      title: "Cloud Storage Crash Recovery",
      period: "Year 4 Final Year Project",
      status: "In Progress",
      category: "cloud",
      summary: "My final year project: a cloud storage setup that can get data and memory state back after a crash or error.",
      tech: ["Cloud Storage", "Virtualisation", "Linux", "Fault Tolerance"],
      problem: "If a server or VM crashes, anything held in memory or half-written to disk can be lost or corrupted.",
      architecture: "I'm testing replication, snapshots, checkpoints and write-ahead logging on virtual Linux machines.",
      outcome: "Still in progress. I'm crashing the system on purpose and measuring how much data it gets back and how fast."
    },
    {
      id: "portfolio-ca2",
      title: "Professional Portfolio Website",
      period: "Year 4 · Data Visualisation CA2",
      status: "Complete",
      category: "web",
      summary: "This site. A one-page portfolio built with Bootstrap for my Data Visualisation CA.",
      tech: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "SVG"],
      problem: "I wanted one place to show my grades, projects and certs that works well on a phone.",
      architecture: "Bootstrap grid and Scrollspy, with JavaScript that builds the grades table, chart, projects and skills from a data file.",
      outcome: "Hosted on GitHub Pages, with a separate page listing the components and features I used."
    },
    {
      id: "music-store",
      title: "Online Music Store",
      period: "Year 3 · Server-side Web Development",
      status: "Complete",
      category: "web",
      summary: "An online music shop, a bit like iTunes, where you can search for and buy songs or full albums.",
      tech: ["Server-side Web", "SQL", "HTML", "CSS", "JavaScript"],
      problem: "Users needed to find music by artist or album and buy single tracks or whole albums.",
      architecture: "Server-side web app with a SQL database for the songs, albums and orders, plus search, a basket and checkout.",
      outcome: "Finished for my Server-side Web Development module."
    },
    {
      id: "tennis-shop",
      title: "Tennis Equipment E-commerce Site",
      period: "Year 2 Project",
      status: "Complete",
      category: "web",
      summary: "An online shop selling tennis rackets, balls and accessories.",
      tech: ["HTML", "CSS", "JavaScript", "SQL"],
      problem: "Customers needed to browse products by category and add them to a basket on any device.",
      architecture: "Product pages and categories built with HTML, CSS and JavaScript, with the products stored in a SQL database.",
      outcome: "My 2nd year project."
    }
  ],

  skills: [
    {
      category: "Programming & Web",
      icon: "bi-code-slash",
      items: [
        "Python", "Java", "C++", "JavaScript", "HTML", "CSS",
        "Bootstrap", "Object-Oriented Programming", "Back-End Web Development",
        "Unit Testing", "Git"
      ]
    },
    {
      category: "Cloud & Infrastructure",
      icon: "bi-hdd-network",
      items: [
        "Microsoft Azure", "AWS", "Azure DevOps Server", "Virtualisation",
        "Private Cloud", "Red Hat Linux", "Cisco Networking"
      ]
    },
    {
      category: "Data",
      icon: "bi-database",
      items: [
        "SQL", "NoSQL", "pandas", "Data Analysis", "Microsoft Excel"
      ]
    },
    {
      category: "Business & Professional",
      icon: "bi-people",
      items: [
        "Digital Transformation", "Robotic Process Automation", "UX Design",
        "Problem Solving", "Human Skills", "Presentation", "Teamwork", "Agile Working"
      ]
    }
  ]
};
