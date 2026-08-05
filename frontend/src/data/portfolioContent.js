export const fallbackPortfolio = {
  profile: {
    full_name: "Dahmane Yanes",
    greeting_text: "Hello, I'm",
    role_title: "AI Engineer · Backend · NLP/LLM",
    hero_image_url: "",
    hero_video_url: "",
    about_me_text:
      "Computer Science Graduate and AI Engineer focused on production-grade NLP systems, LLM applications, and backend engineering. Experienced in building production-ready RAG systems, AI agents, multilingual conversational platforms, and scalable backend architectures — with deep hands-on use of PyTorch, React, and modern DevOps (Docker, Redis, PostgreSQL, Elasticsearch).",
    about_me_image_url: "",
    what_i_do_text:
      "I design and ship resilient backend systems, production-grade APIs, automation pipelines, and applied AI experiences with a clean delivery mindset.",
    what_i_do_image_url: "",
    cv_file_url: "/cv.pdf",
    contact_email: "yanesdahmane77@gmail.com",
    github_link: "https://github.com/D3epX",
    linkedin_link: "https://linkedin.com/in/dahmane-yanes-1743802a4",
  },
  assets: {
    heroVideoUrl: "",
    heroImageUrl: "",
    aboutImageUrl: "",
    servicesImageUrl: "",
    timelineImageUrl: "",
    projectsImageUrl: "",
    footerImageUrl: "",
  },
  experiences: [
    {
      id: 1,
      slug: "aala-software-engineer",
      company_name: "Algerian Academy of the Arabic Language (AALA)",
      role: "Software Engineer (Research Platform Project)",
      location: "Algiers, Algeria",
      start_date: "2025-01-01",
      end_date: null,
      is_current: true,
      description:
        "Building core AI and backend systems for a multilingual Arabic NLP research platform using Django and FastAPI.",
      highlights: [
        "Developed conversational AI workflows, autonomous scraping pipelines, retrieval systems, and deployment infrastructure",
        "Contributed to production deployment and maintenance using Docker, Redis, PostgreSQL, Elasticsearch, and Nginx",
      ],
      order: 1,
    },
    {
      id: 2,
      slug: "micro-club-pink-october",
      company_name: "Micro Club Pink October Datathon & Hackathon",
      role: "Team Leader",
      location: "Algiers, Algeria",
      start_date: "2025-01-01",
      end_date: "2025-12-31",
      is_current: false,
      description:
        "Led a team developing machine learning and computer vision solutions for healthcare tasks.",
      highlights: [
        "Led a team developing ML and CV solutions for healthcare tasks",
      ],
      order: 2,
    },
    {
      id: 3,
      slug: "micro-club-datathon",
      company_name: "Micro Club Datathon",
      role: "Team Leader",
      location: "Algiers, Algeria",
      start_date: "2024-01-01",
      end_date: "2024-12-31",
      is_current: false,
      description:
        "Contributed to multiple projects across NLP, computer vision, and data science tracks.",
      highlights: [
        "Contributed to projects across NLP, computer vision, and data science tracks",
      ],
      order: 3,
    },
  ],
  projects: [
    {
      id: 1,
      slug: "neural-workflow-assistant",
      title: "Neural Workflow Assistant",
      description:
        "Applied AI assistant that orchestrates tasks across datasets, notebooks, and APIs with intelligent routing.",
      summary:
        "A high-signal internal assistant for research and productivity workflows, blending structured backend logic with adaptive AI responses.",
      image_url: "",
      live_demo_url: "",
      github_repo_url: "",
      order: 1,
      gallery: ["", "", ""],
      highlights: [
        "Prompted and routed multi-step actions across systems",
        "Designed a modular API architecture",
        "Focused on speed, context retention, and reliability",
      ],
      metrics: [
        { label: "API modules", value: "12+" },
        { label: "Workflows", value: "8" },
        { label: "Latency reduction", value: "34%" },
      ],
      technologies_used: [
        { id: 1, name: "Python", category: "Backend", icon_class_or_url: "", proficiency_percentage: 92 },
        { id: 2, name: "FastAPI", category: "Backend", icon_class_or_url: "", proficiency_percentage: 88 },
        { id: 3, name: "LLMs", category: "AI", icon_class_or_url: "", proficiency_percentage: 85 },
      ],
    },
    {
      id: 2,
      slug: "portfolio-orchestrator",
      title: "Portfolio Orchestrator",
      description:
        "Full-stack portfolio platform with dynamic sections, motion, and backend-driven content updates.",
      summary:
        "A cinematic portfolio system that combines content management, motion design, and clean component architecture.",
      image_url: "",
      live_demo_url: "",
      github_repo_url: "",
      order: 2,
      gallery: ["", "", ""],
      highlights: [
        "Created a reusable content model",
        "Built motion-rich UI sections",
        "Designed for future backend content expansion",
      ],
      metrics: [
        { label: "Sections", value: "7" },
        { label: "Routes", value: "4" },
        { label: "Motion layers", value: "20+" },
      ],
      technologies_used: [
        { id: 4, name: "React", category: "Frontend", icon_class_or_url: "", proficiency_percentage: 88 },
        { id: 5, name: "Django", category: "Backend", icon_class_or_url: "", proficiency_percentage: 86 },
        { id: 6, name: "Framer Motion", category: "Frontend", icon_class_or_url: "", proficiency_percentage: 84 },
      ],
    },
    {
      id: 3,
      slug: "ops-control-panel",
      title: "Ops Control Panel",
      description:
        "DevOps dashboard for deployment visibility, service health, and release coordination.",
      summary:
        "A control surface for deployments and operations with clear status layers and actionable telemetry.",
      image_url: "",
      live_demo_url: "",
      github_repo_url: "",
      order: 3,
      gallery: ["", "", ""],
      highlights: [
        "Built around observability first UX",
        "Reduced friction in release workflows",
        "Mapped operational state into readable cards",
      ],
      metrics: [
        { label: "Services", value: "18" },
        { label: "Deployments", value: "45+" },
        { label: "Incidents", value: "-27%" },
      ],
      technologies_used: [
        { id: 7, name: "Docker", category: "DevOps", icon_class_or_url: "", proficiency_percentage: 86 },
        { id: 8, name: "Nginx", category: "DevOps", icon_class_or_url: "", proficiency_percentage: 82 },
        { id: 9, name: "PostgreSQL", category: "Backend", icon_class_or_url: "", proficiency_percentage: 84 },
      ],
    },
  ],
  skills: [
    { id: 1, name: "Python", category: "Backend", icon_class_or_url: "", proficiency_percentage: 95 },
    { id: 2, name: "Django", category: "Backend", icon_class_or_url: "", proficiency_percentage: 90 },
    { id: 3, name: "FastAPI", category: "Backend", icon_class_or_url: "", proficiency_percentage: 88 },
    { id: 4, name: "PyTorch", category: "AI", icon_class_or_url: "", proficiency_percentage: 86 },
    { id: 5, name: "React", category: "Frontend", icon_class_or_url: "", proficiency_percentage: 84 },
    { id: 6, name: "Docker", category: "DevOps", icon_class_or_url: "", proficiency_percentage: 87 },
    { id: 7, name: "RAG / LLMs", category: "AI", icon_class_or_url: "", proficiency_percentage: 88 },
    { id: 8, name: "PostgreSQL", category: "Backend", icon_class_or_url: "", proficiency_percentage: 84 },
    { id: 9, name: "Elasticsearch", category: "Backend", icon_class_or_url: "", proficiency_percentage: 82 },
    { id: 10, name: "TypeScript", category: "Frontend", icon_class_or_url: "", proficiency_percentage: 78 },
  ],
  academicYears: [
    {
      id: 1,
      slug: "usthb-bsc-computer-science",
      year: "2023 - 2026",
      title: "B.Sc. in Computer Science",
      institution: "University of Science and Technology Houari Boumediene",
      description:
        "Software and Information Systems Engineering track, building a strong foundation in algorithms, software design, databases, and applied AI.",
      highlights: [
        "Specialized in Software & Information Systems Engineering",
        "Hands-on projects in systems design",
        "Advanced coursework in AI and NLP",
      ],
      order: 1,
    },
  ],
};

export const createPortfolioSlug = (value = "") =>
  value
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const findBySlugOrId = (items = [], identifier) => {
  if (!identifier) {
    return null;
  }

  return (
    items.find((item) => String(item.id) === String(identifier)) ||
    items.find((item) => item.slug === identifier) ||
    null
  );
};
