/**
 * ============================================================
 * CONTENT CONFIG — edit text, links, colors, and images here
 * ============================================================
 */

export const personal = {
  name: "Tanmaya Tilavalli",
  role: "Product Builder — BCA Student",
  location: "Karnataka, India",
  tagline: "Building with curiosity. Thinking in products. Exploring technology.",
  intro:
    "I'm a BCA student interested in product management, AI/ML, technology and design. I enjoy understanding problems, experimenting with ideas, collaborating with people and turning concepts into meaningful digital experiences.",
  email: "tanmayatilavalli@gmail.com",
  linkedin: "https://www.linkedin.com/in/tanmaya-tilavalli-8b79272a7/",
  github: "https://github.com/tanmayast9",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  journey:
    "I'm a BCA student specializing in Artificial Intelligence and Machine Learning, interested in understanding how technology works and how digital products are created. I enjoy exploring different areas, learning new tools and turning ideas into practical projects.",
  drives:
    "I am most curious about understanding how products solve problems, how technology works, and how people can collaborate to turn ideas into practical digital experiences.",
  labels: [
    "Product Management",
    "AI/ML",
    "Technology",
    "Design",
    "Problem Solving",
    "Collaboration",
  ],
};

export const experience = [
  {
    number: "01",
    title: "Coding Club",
    organization: "Coding Club",
    year: "2025",
    description:
      "Helped build a coding community with more than 360 registrations, encouraging peer collaboration and initiative around coding activities.",
  },
  {
    number: "02",
    title: "Placement Secretary",
    organization: "",
    year: "2025",
    description:
      "Supported placement coordination and student responsibilities, working across communication and organizational tasks.",
  },
  {
    number: "03",
    title: "Class Representative",
    organization: "",
    year: "2024",
    description:
      "Supported student communication and coordination while taking responsibility for representing my class.",
  },
  {
    number: "04",
    title: "Media Club",
    organization: "",
    year: "2024",
    description:
      "Worked with photography, poster design and visual communication for media activities.",
  },
  {
    number: "05",
    title: "I²E² / Innovation Activities",
    organization: "IIC Club",
    year: "2024",
    description:
      "Participated in innovation-focused activities involving event coordination, teamwork and the exploration of new ideas.",
  },
  {
    number: "06",
    title: "Hackathons & Competitions",
    organization: "",
    year: "",
    description:
      "Participated in collaborative problem-solving through hackathons and competitions.",
  },
];

export const projects = [
  {
    number: "01",
    title: "Tiger & Goat — Aadu Puli Aattam",
    year: "2026",
    type: "Independent project with AI assistance",
    overview:
      "A digital recreation of the traditional Indian strategy game where goats work together to trap tigers while tigers attempt to capture goats.",
    problem:
      "Traditional board games are not always easily accessible in a simple digital format.",
    solution:
      "A responsive browser-based implementation that recreates the board, pieces and two-side strategy experience.",
    features: [
      "Interactive traditional board-game implementation",
      "Tigers hunt and capture goats",
      "Goats use coordinated movement to restrict tigers",
      "Digital recreation for logical thinking and planning",
    ],
    contribution:
      "Independently conceptualized and developed the project with AI assistance using Google AI Studio.",
    learned:
      "Practiced translating board-game rules into interactive logic and building a complete frontend experience.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Vite"],
    description:
      "A digital recreation of the traditional Indian strategy game where goats work together to trap tigers and tigers hunt to capture goats. Independently conceptualized and developed with AI assistance using Google AI Studio.",
    thumbnail: "/images/tiger-goat-preview.jpg",
    thumbnailAlt:
      "Traditional Aadu Puli Aattam board with tiger and goat game pieces",
    github: "https://github.com/tanmayast9/goat-tiger",
    live: "https://goat-tiger.vercel.app/",
  },
  {
    number: "02",
    title: "MPLAD-S — AI-Powered Public Project Monitoring & Risk Assessment System",
    year: "2026",
    type: "Collaborative project",
    overview:
      "A collaborative platform for monitoring public infrastructure projects funded under the MPLAD Scheme. It provides centralized project tracking, financial and data-risk signals, role-based access and integrated audit workflows.",
    problem:
      "MPLAD project information, risk review and audit follow-up can be difficult to manage across disconnected reports and workflows.",
    solution:
      "A centralized dashboard that organizes project information, highlights risk signals and provides role-specific monitoring and audit workflows.",
    features: [
      "Centralized project monitoring dashboard",
      "AI-assisted risk and anomaly signals",
      "Duplicate and data-inconsistency identification",
      "Integrated audit notes and follow-up workflows",
      "Role-based Ministry, State, District and MP access",
      "CSV and Excel data analysis",
    ],
    contribution:
      "Collaborated on the development and presentation of a public project monitoring system; individual ownership of the complete implementation is not claimed.",
    learned:
      "Explored dashboards for public infrastructure monitoring, role-based access and data-driven risk review workflows.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite",
      "Node.js",
      "Express",
    ],
    description:
      "A collaborative monitoring platform for MPLAD-funded infrastructure projects. Its centralized dashboard surfaces progress, financial-risk and data-quality signals, while role-based access and integrated audit workflows support review of CSV and Excel data and follow-up actions.",
    thumbnail: "/images/mplads-dashboard-preview.svg",
    thumbnailAlt:
      "MPLAD-S dashboard preview showing public project metrics and risk indicators",
    github: "https://github.com/yashsejuro-pixel/MPLAD-S",
    live: "http://13.48.137.1:3000/",
  },
  {
    number: "03",
    title: "RoamWise — Explore Bengaluru, Not Just Navigate It",
    type: "Travel Tech / Product Development",
    overview:
      "A walking-discovery platform that helps people explore Bengaluru beyond point-to-point navigation by planning personalized walking journeys, discovering places along the way and creating flexible itineraries.",
    problem:
      "Point-to-point navigation can get people to a destination without helping them discover places or shape a walk around their interests and available time.",
    solution:
      "RoamWise combines personalized walking routes, nearby-place discovery and flexible itinerary planning so users can explore Bengaluru at their own pace.",
    features: [
      "Personalized walking route planning",
      "Interactive map with route visualization",
      "Discovery of nearby places along a walking route",
      "Itineraries customizable by interests, pace and time budget",
      "Walking route comparison",
      "Saved trips, favourite places and completed walks",
      "Personal walking passport to track explored places",
    ],
    learned:
      "Explored how map-based route visualization, place discovery and itinerary customization can come together in a walking-focused travel experience.",
    technologies: ["React", "JavaScript", "Vite", "Leaflet", "React Leaflet"],
    description:
      "A walking-discovery platform for planning personalized journeys around Bengaluru, finding interesting places along the way and building flexible itineraries.",
    thumbnail: "/images/roamwise-preview.jpg",
    thumbnailAlt: "RoamWise walking discovery platform preview",
    github: "https://github.com/tanmayast9/RoamWise",
    live: "https://roam-wise-kappa.vercel.app/",
  },
];

export const uiuxDesigns = [
  {
    title: "RIVA — UI/UX Exploration",
    tool: "Figma",
    description:
      "A jewellery storefront interface concept designed in Figma.",
    preview: "/images/riva-uiux-preview.png",
    figma:
      "https://www.figma.com/design/n6imVPRJen6TgeC2SEV5jd/Untitled?node-id=13-48&t=6STkYyqZ3dUSIZT8-1",
  },
];

export const gallery = [
  {
    id: "moment-01",
    src: "/images/gallery/moment-01.png",
    category: "Leadership",
    caption: "College representatives and dignitaries at an institutional event",
    alt: "A formal group of students and faculty standing at an institutional event",
  },
  {
    id: "moment-02",
    src: "/images/gallery/moment-02.png",
    category: "Achievements",
    caption: "Team members holding certificates outside the college",
    alt: "Six team members standing together with achievement certificates",
  },
  {
    id: "moment-03",
    src: "/images/gallery/moment-03.png",
    category: "Behind the Scenes",
    caption: "Team members collaborating around a laptop",
    alt: "Students gathered around a laptop during a collaborative session",
  },
  {
    id: "moment-04",
    src: "/images/gallery/moment-04.png",
    category: "Achievements",
    caption: "TECHNOVA Beyond Imagination stage recognition",
    alt: "Three participants standing on a TECHNOVA stage under the event branding",
  },
  {
    id: "moment-05",
    src: "/images/gallery/moment-05.png",
    category: "Campus Life",
    caption: "Students gathered at a college creative event",
    alt: "A group of students posing in front of a college event banner",
  },
  {
    id: "moment-06",
    src: "/images/gallery/moment-06.png",
    category: "Leadership",
    caption: "Student group at a college innovation conference",
    alt: "Students standing together on stage at an innovation conference",
  },
  {
    id: "moment-07",
    src: "/images/gallery/moment-07.png",
    category: "Hackathons",
    caption: "Team at an Inter-College IT Festival",
    alt: "A hackathon team posing together on stage with an event sign",
  },
  {
    id: "moment-08",
    src: "/images/gallery/moment-08.png",
    category: "Campus Life",
    caption: "College team posing after an activity",
    alt: "A group of college students and faculty standing together indoors",
  },
  {
    id: "moment-09",
    src: "/images/gallery/moment-09.png",
    category: "Campus Life",
    caption: "Students at a college creative and technology event",
    alt: "Students standing together beside the Kaumudi and Bharathi Krithi event backdrop",
  },
  {
    id: "moment-10",
    src: "/images/gallery/moment-10.png",
    category: "Leadership",
    caption: "Student leadership team with faculty members",
    alt: "A group of students and faculty standing together indoors",
  },
  {
    id: "moment-11",
    src: "/images/gallery/moment-11.png",
    category: "Hackathons",
    caption: "Students collaborating during a technical session",
    alt: "Students working together around computers during a technical activity",
  },
  {
    id: "moment-12",
    src: "/images/gallery/moment-12.png",
    category: "Campus Life",
    caption: "College coding club team group photograph",
    alt: "A large group of students posing together at college",
  },
  {
    id: "moment-13",
    src: "/images/gallery/moment-13.png",
    category: "Achievements",
    caption: "UI/UX Design runner-up recognition at TECHNOVA 2026",
    alt: "Certificate and trophy recognizing runner-up placement in UI/UX Design",
  },
  {
    id: "moment-14",
    src: "/images/gallery/moment-14.png",
    category: "Campus Life",
    caption: "Students standing together outside the college",
    alt: "A group of students posing together outside a college building",
  },
];

export const exploring = [
  {
    title: "Machine Learning & Data Science",
    description:
      "Learning machine learning fundamentals, data analysis, statistics and practical applications of ML.",
    status: "Learning",
  },
  {
    title: "AI Automation",
    description:
      "Exploring workflow automation with n8n, API integrations and AI-powered workflows to automate repetitive tasks and build practical solutions.",
    status: "Learning",
  },
  {
    title: "Backend Development",
    description:
      "Exploring FastAPI, Flask, Django, APIs, databases and backend architecture.",
    status: "Learning",
  },
  {
    title: "Product Management",
    description:
      "Learning product discovery, problem identification, prioritization and the process of developing useful products.",
    status: "Exploring",
  },
];

export const skills = {
  programming: [
    "Python",
    "SQL",
    "Java",
    "HTML",
    "CSS",
  ],
  backend: [
    "Python Backend Development",
    "REST APIs",
    "API Integration",
    "SQL & Database Management",
    "Backend Architecture",
    "CRUD Operations",
    "Authentication & Authorization — Currently Learning",
  ],
  dataAndAI: [
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Machine Learning",
    "Statistics",
    "Probability",
    "Data Analysis",
  ],
  tools: [
    "Git",
    "GitHub",
    "Jupyter",
    "MySQL",
    "VS Code",
    "Excel",
    "Canva",
    "Figma",
    "Power BI",
  ],
};

export const contact = {
  heading: "Have an idea in mind? Let's build and learn together.",
  footer: "© 2026 Tanmaya Tilavalli — Built with curiosity.",
};
