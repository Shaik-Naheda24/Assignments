import project1 from "../assets/projects/project-1.jpg";
import project2 from "../assets/projects/project-2.jpg";
import project3 from "../assets/projects/project-3.jpg";
import project4 from "../assets/projects/project-4.jpg";

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const HERO = {
  availability: "Available for opportunities | 2026",
  nameFirst: "Shaik",
  nameLast: "Naheda.",
  title: "Full Stack Software Engineer",
  summary:
    "who ships production systems - e-commerce, CMS, and interactive dashboards. I've led teams, handled client delivery, and kept things running live.",
  location: {
    city: "Guntur",
    state: "Andhra Pradesh",
    country: "India",
  },
  stats: [
    { value: "1+", label: "Year full-time" },
    { value: "3", label: "Live products" },
    { value: "4", label: "Developers mentored" },
    { value: "10+", label: "Admin modules built" },
  ],
};

export const MARQUEE_ITEMS = [
  "React.js",
  "Node.js",
  "MongoDB",
  "AWS S3",
  "Razorpay",
  "Firestore",
  "DigitalOcean",
  "Python",
  "MySQL",
  "Vercel",
  "RBAC",
  "OTP Auth",
];

export const ABOUT_PARAGRAPHS = [
  "I'm a Full Stack Software Engineer with real production experience. At Srinishtha Technologies LLP I worked as a developer, project owner, and team lead, managing delivery from the first client discussion through deployment and post-launch support.",
  "I've built authentication systems with OTP rate limiting, integrated AWS S3 and Razorpay, shipped a custom Firestore CMS, and led a team of 4 developers on a live e-commerce platform. These were real products with real users, not demo builds.",
  "What drives me is how systems behave after launch. Security, performance, scalability, and maintainability matter from day one, not after problems show up.",
];

export const PROFILE_TRAITS = [
  {
    icon: "++",
    name: "End-to-end ownership",
    description: "Requirements to delivery to support without handoff gaps.",
  },
  {
    icon: "[]",
    name: "Security-first",
    description: "OTP throttling, route protection, RBAC, and session controls.",
  },
  {
    icon: "TL",
    name: "Team leadership",
    description: "Led 4 developers, handled reviews, and maintained Git discipline.",
  },
  {
    icon: "<>",
    name: "Integration focus",
    description: "AWS S3, Razorpay, Firestore, Email/SMS, and deployment workflows.",
  },
  {
    icon: "::",
    name: "Complex UI systems",
    description: "Built an interactive map with dynamic stats and drill-down navigation.",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: [
      { label: "JavaScript", featured: true },
      { label: "Python", featured: true },
      { label: "SQL" },
      { label: "Ruby" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { label: "React.js", featured: true },
      { label: "HTML5", featured: true },
      { label: "CSS3" },
      { label: "Responsive UI" },
    ],
  },
  {
    title: "Backend",
    items: [
      { label: "Node.js", featured: true },
      { label: "REST APIs" },
      { label: "Authentication" },
      { label: "CRUD Systems" },
    ],
  },
  {
    title: "Databases",
    items: [
      { label: "MongoDB", featured: true },
      { label: "Firestore", featured: true },
      { label: "MySQL" },
      { label: "DigitalOcean DB" },
      { label: "NeonDB" },
    ],
  },
  {
    title: "Cloud & Deploy",
    items: [
      { label: "AWS S3", featured: true },
      { label: "Vercel" },
      { label: "Netlify" },
      { label: "DigitalOcean" },
      { label: "Heroku" },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Git", featured: true },
      { label: "GitHub" },
      { label: "VS Code" },
      { label: "Framer Motion" },
    ],
  },
];

export const EXPERIENCE = [
  {
    date: "Mar 2025\n- Mar 2026",
    badge: "Full-time",
    title: "Software Engineer",
    company: "Srinishtha Technologies LLP",
    location: "India",
    description: [
      "Worked as a Full Stack Developer, Project Owner, and Team Lead across three live production systems. Led full delivery from client briefing to development, deployment, and support.",
      "Soham Academy Platform: Built the internal organisation management platform for a robotics and AI education NGO. Led UI development, module delivery, reusable frontend architecture, and a custom interactive map with state navigation, district drill-down, dynamic stats, and bookmarked regions.",
      "Kalaguragampa E-Commerce: Led a team of 4 developers and coordinated with the client. Implemented login, registration, OTP verification, forgot password, OTP rate limiting with 30s/45s/60s locks, RBAC, session management, route protection, AWS S3 media handling, Razorpay support, Email/SMS flows, and 10+ admin modules including dashboard, orders, catalog, and user management.",
      "Dr. Laxminadh Neurocare: Independently designed and built the complete UI and frontend architecture, then created a Firestore-backed CMS admin flow so content could be updated without code changes. Managed production deployment and handover.",
      "Also mentored 4 junior developers and maintained delivery quality with structured Git workflows and production support.",
    ],
    links: [
      { label: "kalaguragampa.com", href: "https://kalaguragampa.com/" },
      { label: "sohamrobotics.org/app", href: "https://sohamrobotics.org/app" },
      {
        label: "drlaxminadhneurocare.in",
        href: "https://drlaxminadhneurocare.in/",
      },
    ],
  },
  {
    date: "Sep 2023\n- Dec 2023",
    badge: "Internship",
    title: "Web Developer Intern",
    company: "DC Info Tech Private Limited",
    description: [
      "Developed full-stack web applications using React.js, Node.js, Express, and MongoDB.",
      "Implemented authentication systems, REST APIs, CRUD operations, and deployment workflows across Heroku and Netlify.",
    ],
  },
  {
    date: "Jul 2022\n- Sep 2022",
    badge: "Virtual",
    badgeVariant: "v",
    title: "Salesforce Developer",
    company: "SmartInternz",
    description: [
      "Worked with Apex and Lightning Web Components.",
      "Completed Superbadges in Apex Specialist and Process Automation Specialist.",
    ],
  },
  {
    date: "Mar 2022\n- May 2022",
    badge: "Virtual",
    badgeVariant: "v",
    title: "Cybersecurity Intern",
    company: "Palo Alto Networks",
    description: [
      "Gained hands-on knowledge in network security, cloud security, and SOC operations through structured training.",
    ],
  },
];

export const PROJECTS = [
  {
    slug: "kalaguragampa",
    number: "01",
    featured: true,
    status: "Live",
    href: "https://kalaguragampa.com/",
    title: "Kalaguragampa - E-Commerce Platform",
    image: project1,
    description: [
      "Led a team of 4 on a live production e-commerce system with login, registration, OTP verification, forgot password flows, and route protection.",
      "Built OTP rate limiting with 30s, 45s, and 60s locks, supported RBAC and session management, and contributed to AWS S3, Razorpay, and Email/SMS integrations.",
      "Handled 10+ admin modules including dashboard, orders, catalog, and user management, then supported deployment across Vercel, Netlify, and DigitalOcean.",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "AWS S3", "Razorpay", "RBAC"],
  },
  {
    slug: "soham",
    number: "02",
    status: "Live",
    href: "https://sohamrobotics.org/app",
    title: "Soham Academy - Organisation Platform",
    image: project2,
    description: [
      "Worked as Project Owner leading UI development and module delivery for an internal platform supporting robotics and AI education programs.",
      "Built reusable components and a custom interactive map with state-level navigation, dynamic stats, highlighting, and bookmarked regions.",
    ],
    tags: ["React.js", "Custom Maps", "Firestore", "Node.js", "Dynamic Stats"],
  },
  {
    slug: "neurocare",
    number: "03",
    status: "Live",
    href: "https://drlaxminadhneurocare.in/",
    title: "Dr. Laxminadh Neurocare - Doctor Portfolio",
    image: project3,
    description: [
      "Independently designed and developed the full UI and frontend architecture.",
      "Built a Firestore-backed CMS admin flow so content can be updated without code changes.",
    ],
    tags: ["React.js", "Firestore CMS", "Netlify"],
  },
  {
    slug: "stroke-detection",
    number: "04",
    status: "Academic",
    statusVariant: "academic",
    title: "Brain Stroke Detection - ML Model",
    image: project4,
    description: [
      "Built an ML model using Python and scikit-learn to predict stroke likelihood.",
      "Developed a Django-based interface for model training and real-time prediction workflows.",
    ],
    tags: ["Python", "scikit-learn", "Django", "Machine Learning"],
  },
  {
    slug: "library",
    number: "05",
    status: "Academic",
    statusVariant: "academic",
    title: "E-Library Management System",
    image: project2,
    description: [
      "Built a role-based library automation system with separate staff and student access.",
      "Handled book cataloging, borrowing, return tracking, and user management using PHP and MySQL.",
    ],
    tags: ["PHP", "MySQL", "RBAC", "HTML/CSS"],
  },
];

export const EDUCATION = [
  {
    monogram: "B",
    year: "2020 - 2023",
    degree: "B.Tech - Computer Science and Engineering",
    institution: "Vasireddy Venkatadri Institute of Technology",
  },
  {
    monogram: "D",
    year: "2016 - 2019",
    degree: "Diploma - Computer Engineering",
    institution: "M.B.T.S Government Polytechnic College",
  },
];

export const CONTACT = {
  email: "shaiknaheda24@gmail.com",
  phone: "+91-97058 33669",
  pitch:
    "Actively looking for full-time roles in frontend, full stack, and software engineering. If you're hiring or want to discuss a project, reach out.",
  links: [
    {
      icon: "email",
      label: "shaiknaheda24@gmail.com",
      href: "mailto:shaiknaheda24@gmail.com",
    },
    {
      icon: "linkedin",
      label: "linkedin.com/in/shaik-naheda",
      href: "https://linkedin.com/in/shaik-naheda",
      external: true,
    },
    {
      icon: "github",
      label: "github.com/Naheda6",
      href: "https://github.com/Naheda6",
      external: true,
    },
    {
      icon: "phone",
      label: "+91-97058 33669",
      href: "tel:+919705833669",
    },
  ],
};

export const SECTION_HEADERS = {
  about: { tag: "// About me" },
  skills: { tag: "// 03 - Skills", title: "Stack" },
  experience: { tag: "// 04 - Experience", title: "Where I've worked" },
  projects: { tag: "// 05 - Projects", title: "What I've built" },
  education: { tag: "// 06 - Education", title: "Background" },
  contact: { tag: "// 07 - Contact" },
};

export const FOOTER = {
  left: "(c) 2026 - Shaik Naheda",
  right: "Designed & coded by Naheda | Guntur, India",
};
