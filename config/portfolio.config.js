/**
 * Centralized Portfolio Configuration (Single Source of Truth)
 * Update personal details, links, experience, skills, projects, and runtime settings here.
 */
window.PORTFOLIO_CONFIG = {
  meta: {
    title: "Jomi P.J — Full Stack Developer",
    brandName: "JOMI P.J",
    favicon: "assets/images/favicon.png"
  },

  personal: {
    name: "Jomi P.J",
    role: "Full Stack Developer",
    // Structured DOB so age and formatted display stay automatically in sync
    birth: {
      day: 27,
      month: 3, // 1-12 (March)
      year: 1999
    },
    phone: {
      display: "+91 7907728132",
      href: "tel:+917907728132"
    },
    email: "jomijoseph087@gmail.com",
    location: {
      district: "Pathanamthitta",
      state: "Kerala",
      country: "India"
    },
    educationSummary: "Graduated",
    availability: {
      badge: "Open to Work",
      focusNote: "Currently focused on\nFull Stack development."
    }
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      url: "https://github.com/Jomi087"
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/jomi-p-j-10a206200/"
    },
    {
      id: "leetcode",
      label: "LeetCode",
      url: "https://leetcode.com/u/jomijoseph/"
    }
  ],

  hero: {
    eyebrow: "Hey, I'm Jomi P.J",
    title: "Full Stack\nDeveloper",
    subtitle: "Curiosity Fuels\nMy Code.",
    description:
      "Building production-oriented full-stack applications with React.js, TypeScript, Node.js, PostgreSQL, Docker, and AWS.",
    highlights: [
      { value: "2+ Years", label: "Hands-on Development Experience" },
      { value: "8+", label: "Projects" },
      { value: "15+", label: "Technologies Used" },
      { value: "11+", label: "API Integrations" }
    ]
  },

  about: {
    eyebrow: "About",
    title: "Cruise Lines\nto Code Lines",
    paragraphs: [
      {
        className: "about-lead",
        text: "My journey into technology began with curiosity. In 2008, I was fascinated by how devices like the Nokia 1600 worked, but without the knowledge to understand them, my questions remained unanswered. Years later, while working in the hospitality industry, I realized my true passion was learning & building technology rather than simply using it."
      },
      {
        className: "about-body",
        text: "In 2024, I made the bold decision to transition into software development. Since then, I've built and deployed multiple production-oriented full-stack applications using React.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, Docker, AWS, and CI/CD. Along the way, I've implemented secure authentication, REST APIs, real-time communication with WebSockets, payment gateway integrations, Clean Architecture, and performance optimization techniques while continuously strengthening my problem-solving and software engineering skills."
      },
      {
        className: "about-closing",
        text: "Curiosity brought me here, and determination keeps me moving forward."
      }
    ],
    interests: [
      "Innovation and Research",
      "Geopolitics",
      "Business News",
      "Singing & Listening to Music",
      "Networking"
    ]
  },

  services: [
    {
      title: "Web Application Development",
      description:
        "Build scalable and secure web applications, covering frontend, backend, database design, API integration, authentication, deployment, and performance optimization."
    },
    {
      title: "Frontend Development",
      description:
        "Build responsive, modern, and user-friendly web interfaces using React.js, TypeScript, JavaScript, Tailwind CSS, Bootstrap, and shadcn/ui."
    },
    {
      title: "Backend Services",
      description: "Develop APIs for communication between the frontend and backend."
    }
  ],

  resume: {
    filePath: "assets/resume/resume_v6.2.pdf",
    fileName: "resume_v6.2.pdf",
    experience: [
      {
        role: "Junior Developer",
        period: "Sept 2026 – Oct 2026",
        organization: "Backend Developer",
        bullets: [
          "Developed and maintained backend applications primarily using NestJS and TypeScript.",
          "Built REST APIs, implemented business logic, and worked within a microservices architecture.",
          "Collaborated with frontend developers to resolve integration issues and ensure seamless functionality."
        ]
      },
      {
        role: "Full Stack Developer",
        period: "May 2024 – May 2026",
        organization: "Brototype Institute, Kochi",
        bullets: [
          "Completed an intensive project-oriented Full Stack Development program focused on industry-standard software engineering practices.",
          "Built and deployed multiple production-oriented web applications using React.js, Node.js, Express.js, TypeScript, MongoDB, PostgreSQL, Docker, and AWS.",
          "Developed secure REST APIs, real-time applications using Socket.IO, authentication systems, and payment gateway integrations.",
          "Applied Clean Architecture, SOLID principles, Git workflows, CI/CD pipelines, and deployment best practices throughout development."
        ]
      },
      {
        role: "Senior Steward",
        period: "2019 – 2024",
        organization: "Marriott Hotels • Novotel Hotels • Carnival Cruise Line",
        bullets: [
          "Delivered exceptional customer service in fast-paced hospitality environments.",
          "Developed strong communication, teamwork, leadership, and problem-solving skills.",
          "Managed guest interactions while maintaining high-quality service standards."
        ]
      }
    ],
    education: [
      {
        degree: "Web Development Using MERN Stack",
        period: "May 2024 – May 2026",
        institution: "Brototype Institute, Kochi",
        description:
          "Intensive project-based training focused on Full Stack Development, software engineering principles, and production-ready application development."
      },
      {
        degree: "B.Sc. Hotel Management & Culinary Science",
        period: "July 2016 – April 2019",
        institution: "St. Alphonsa College, Calicut University"
      }
    ]
  },

  skills: [
    {
      id: "frontend",
      name: "Frontend",
      stepperLabel: "Frontend",
      shortDesc: "Responsive interfaces, state management, and modern UI systems.",
      description:
        "Building responsive, accessible, and interactive user interfaces with modern component architectures.",
      icon: "frontend",
      tags: [
        { name: "React.js", primary: true },
        { name: "TypeScript", primary: true },
        { name: "JavaScript (ES6+)", primary: true },
        { name: "Redux Toolkit" },
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "Tailwind CSS" },
        { name: "Bootstrap" },
        { name: "shadcn/ui" }
      ]
    },
    {
      id: "backend",
      name: "Backend",
      stepperLabel: "Backend",
      shortDesc: "Scalable APIs, real-time sockets, and secure server logic.",
      description:
        "Designing reliable REST APIs, real-time WebSocket communication, and secure authentication flows.",
      icon: "backend",
      tags: [
        { name: "Node.js", primary: true },
        { name: "Express.js", primary: true },
        { name: "NestJS", primary: true },
        { name: "REST APIs", primary: true },
        { name: "Socket.IO" },
        { name: "JWT Authentication" },
        { name: "Session Management" },
        { name: "EJS" }
      ]
    },
    {
      id: "database",
      name: "Database",
      stepperLabel: "Database",
      shortDesc: "Relational and NoSQL modeling, indexing, and vector search.",
      description:
        "Structuring performant relational and document databases with aggregation pipelines and vector storage.",
      icon: "database",
      tags: [
        { name: "MongoDB", primary: true },
        { name: "PostgreSQL", primary: true },
        { name: "TypeORM" },
        { name: "pgvector" },
        { name: "Aggregation Pipeline" }
      ]
    },
    {
      id: "cloud-devops",
      name: "Cloud & DevOps",
      stepperLabel: "Cloud & DevOps",
      shortDesc: "Containerization, CI/CD pipelines, and cloud deployments.",
      description:
        "Containerization, CI/CD pipelines, and cloud deployments with a focus on reliability, scalability, and automation.",
      icon: "cloud",
      tags: [
        { name: "Docker", primary: true },
        { name: "CI/CD", primary: true },
        { name: "AWS EC2" },
        { name: "Nginx" },
        { name: "Vercel" },
        { name: "Render" }
      ]
    },
    {
      id: "architecture",
      name: "Architecture & Design",
      stepperLabel: "Architecture & Design",
      shortDesc: "Clean boundaries, SOLID principles, and modular services.",
      description:
        "Applying maintainable software patterns, decoupled layers, and scalable system architecture.",
      icon: "architecture",
      tags: [
        { name: "Clean Architecture", primary: true },
        { name: "SOLID Principles", primary: true },
        { name: "Microservices", primary: true },
        { name: "MVC Pattern" },
        { name: "Repository Pattern" },
        { name: "Dependency Injection" }
      ]
    },
    {
      id: "ai-llm",
      name: "AI & LLM Engineering",
      stepperLabel: "AI & LLM",
      shortDesc: "RAG pipelines, semantic search, and agentic tool calling.",
      description:
        "Building intelligent assistants with retrieval-augmented generation, vector embeddings, and MCP tool execution.",
      icon: "ai",
      tags: [
        { name: "RAG", primary: true },
        { name: "MCP", primary: true },
        { name: "OpenRouter", primary: true },
        { name: "OpenAI API" },
        { name: "Gemini API" },
        { name: "Vector Embeddings" },
        { name: "Semantic Search" },
        { name: "LLM Tool Calling" }
      ]
    },
    {
      id: "tools-testing",
      name: "Tools & Testing",
      stepperLabel: "Tools & Testing",
      shortDesc: "Version control, API verification, and automated test suites.",
      description:
        "Maintaining code quality through Git workflows, automated CI checks, and unit/integration testing.",
      icon: "tools",
      tags: [
        { name: "Git", primary: true },
        { name: "GitHub", primary: true },
        { name: "Postman" },
        { name: "GitHub Actions" },
        { name: "Jest" },
        { name: "Supertest" },
        { name: "Vitest" }
      ]
    },
    {
      id: "integrations",
      name: "Third-Party Integrations",
      stepperLabel: "Integrations",
      shortDesc: "Payments, auth, media storage, and geolocation APIs.",
      description:
        "Connecting production applications with payment gateways, OAuth providers, cloud media, and maps.",
      icon: "integrations",
      tags: [
        { name: "Stripe", primary: true },
        { name: "Razorpay", primary: true },
        { name: "Firebase" },
        { name: "Cloudinary" },
        { name: "Ola Maps API" },
        { name: "OAuth 2.0" }
      ]
    }
  ],

  projects: [
    {
      title: "FixOra",
      tagline: "Service Booking Platform",
      category: "major",
      badge: "Major",
      image: "assets/images/projects/fixora.png",
      imageAlt: "FixOra — Service Booking Platform",
      liveUrl: "https://fxora.shop/",
      repoUrl: "https://github.com/jomi087/FixOra",
      description:
        "A full-stack service booking platform that connects users with verified service providers, offering secure bookings, real-time chat, online payments, and role-based dashboards.",
      tags: ["React", "Express.js", "MongoDB"]
    },
    {
      title: "Fashion Feet",
      tagline: "E-Commerce Platform",
      category: "major",
      badge: "Major",
      image: "assets/images/projects/fashionfeet.png",
      imageAlt: "Fashion Feet — E-Commerce Platform",
      liveUrl: "https://fashionfeet.store/",
      repoUrl: "https://github.com/jomi087/E-commerce-Shoes-1st",
      description:
        "A full-stack e-commerce platform for online footwear shopping, featuring secure authentication, product management, cart, wishlist, orders, Razorpay payments, and an admin dashboard.",
      tags: ["EJS", "Express.js", "MongoDB"]
    },
    {
      title: "Nexora",
      tagline: "AI Personal Assistant",
      category: "major",
      badge: "Major",
      image: "assets/images/projects/nexora.png",
      imageAlt: "Nexora — AI Personal Assistant",
      liveUrl: "https://nexora-ashen-zeta-74.vercel.app/",
      repoUrl: "https://github.com/jomi087/nexora",
      description:
        "A full-stack AI personal assistant featuring conversational AI, document-based question answering, semantic search, and dynamic tool execution through multiple external integrations.",
      tags: ["React", "NestJS", "TypeScript", "PostgreSQL"]
    },
    {
      title: "AI-Integrated OTT Platform",
      tagline: "AI-Powered Movie Discovery",
      category: "labs",
      badge: "Labs",
      image: "assets/images/projects/ott-platform.png",
      imageAlt: "AI-Integrated OTT Platform",
      liveUrl: "https://ott-platform-ai.vercel.app/",
      repoUrl: "https://github.com/jomi087/Netflix-Gpt-with-React",
      description:
        "An AI-powered movie discovery platform that combines TMDB data with OpenAI and Gemini APIs to deliver personalized movie recommendations through a modern Netflix-inspired interface.",
      tags: ["React", "Firebase", "OpenAI"]
    }
  ],

  contact: {
    eyebrow: "Get in Touch",
    title: "Open to Full Stack\nOpportunities &\nCollaborations.",
    subtitle:
      "Open to Full Stack Developer opportunities, freelance work, or just connecting — reach out directly."
  },

  canvas: {
    frameCount: 97,
    frameDir: "character_video_enhanced_1080p-jpg-frames",
    framePrefix: "ezgif-frame-",
    frameExt: "jpg",
    smoothingSpeed: 12
  }
};
