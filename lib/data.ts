export const personal = {
  name: "Habib Kadi",
  profileImage: "/profile.jpg",
  tagline:
    "Computer Science Engineer (Master 2 — Computer Networks & Distributed Systems). Full-stack web developer, beginner in AI.",
  fields: [
    "Web Development",
    "Networking",
    "Cybersecurity",
    "IoT",
    "Artificial Intelligence",
  ],
  email: "habib.kadi@example.com",
  location: "Available worldwide",
};

export const aboutCards = [
  {
    title: "Full‑Stack Web Development",
    description:
      "Building end‑to‑end web applications with a focus on clean architecture, maintainable code, and polished UI.",
    icon: "cpu",
  },
  {
    title: "Networks & Distributed Systems",
    description:
      "Master 2 specialization in Computer Networks and Distributed Systems — protocols, reliability, and practical system design.",
    icon: "shield",
  },
  {
    title: "Artificial Intelligence (Beginner)",
    description:
      "Learning AI fundamentals through small projects and experiments — focusing on steady progress and solid understanding.",
    icon: "brain",
  },
];

export const timeline = [
  {
    year: "2020",
    title: "Computer Science Foundation",
    institution: "University Studies",
    description:
      "Core fundamentals in algorithms, systems, and mathematics — the bedrock for everything that followed.",
  },
  {
    year: "2023",
    title: "Master 2 — Networks & Distributed Systems",
    institution: "Specialization",
    description:
      "Focused on networking and distributed systems — from fundamentals to real-world trade-offs.",
  },
  {
    year: "2024",
    title: "Full‑Stack Web Development",
    institution: "Projects & Practice",
    description:
      "Building complete web apps — frontend, backend, databases, and deployment workflows.",
  },
  {
    year: "2025",
    title: "Cybersecurity, IoT & Networking Interests",
    institution: "Ongoing Learning",
    description:
      "Growing breadth through hands‑on exploration and small projects across security, IoT, and networks.",
  },
  {
    year: "Present",
    title: "Beginner in AI",
    institution: "Ongoing",
    description:
      "Learning step‑by‑step and integrating AI concepts into practical projects where it makes sense.",
  },
];

export const projects = [
  {
    index: "01",
    title: "IoT Intrusion Detection System (IDS)",
    category: "IoT · Cybersecurity · Machine Learning",
    summary:
      "Intrusion detection system for IoT networks, from simulation to a trained classifier.",
    description:
      "Developed an intrusion detection system for IoT networks.",
    highlights: [
      "Used Cooja simulation to generate network traces",
      "Built a custom dataset from simulation logs",
      "Applied machine learning with Random Forest for attack detection",
    ],
    tags: ["Cooja", "Python", "Random Forest", "IoT", "ML"],
    gradient: "from-cyan-500/20 to-blue-600/20",
  },
  {
    index: "02",
    title: "Real Estate Rental Platform",
    category: "Full-Stack Web Development",
    summary:
      "End-to-end platform for property rental and listings with authentication and search.",
    description:
      "Developed a full-stack web platform for property rental and property listing.",
    highlights: [
      "User authentication and account management",
      "Property listing and management workflows",
      "Search and filtering for listings",
      "Responsive design across devices",
    ],
    tags: ["Full-Stack", "Authentication", "REST API", "Responsive UI"],
    gradient: "from-violet-500/20 to-purple-600/20",
  },
  {
    index: "03",
    title: "Portfolio Website",
    category: "Web Development · UI/UX",
    summary:
      "Personal portfolio presenting my academic journey, skills, and projects.",
    description:
      "Personal interactive portfolio showcasing academic journey, skills, and projects.",
    highlights: [
      "Cinematic hero with profile and scroll-driven motion",
      "Structured sections for about, journey, skills, and contact",
      "Responsive layout with a dark, modern visual system",
    ],
    tags: ["Next.js", "TypeScript", "Framer Motion", "Tailwind CSS"],
    gradient: "from-emerald-500/20 to-teal-600/20",
  },
];

export const skills = [
  { name: "Networking", level: 78, category: "Systems & Networking" },
  { name: "Distributed Systems", level: 74, category: "Systems & Networking" },
  { name: "Linux", level: 72, category: "Systems & Networking" },
  { name: "Python", level: 76, category: "Languages" },
  { name: "JavaScript", level: 78, category: "Languages" },
  { name: "TypeScript", level: 76, category: "Languages" },
  { name: "React", level: 80, category: "Web Development" },
  { name: "Next.js", level: 78, category: "Web Development" },
  { name: "Web Development", level: 80, category: "Web Development" },
  {
    name: "Cybersecurity Fundamentals",
    level: 68,
    category: "Fundamentals",
  },
  { name: "IoT Fundamentals", level: 70, category: "Fundamentals" },
  {
    name: "Machine Learning Fundamentals",
    level: 52,
    category: "Fundamentals",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];
