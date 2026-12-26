export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  category: string;
  status: string;
  liveDemo?: string;
}

export const projects: Project[] = [
  {
    title: "HumanStyle",
    description:
      "A platform-independent AI writing skill designed to improve naturalness, clarity, and authenticity in AI-generated content while preserving the original meaning and voice.",
    technologies: ["JavaScript", "AI", "Markdown"],
    github: "https://github.com/DulanDhanush/HumanStyle",
    category: "AI & Emerging Tech",
    status: "Ongoing",
  },
  {
    title: "MarketScope",
    description:
      "A multi-market analysis dashboard providing information about cryptocurrencies, stocks, forex, and financial news through public APIs.",
    technologies: ["HTML", "CSS", "JavaScript", "Public APIs"],
    github: "https://github.com/DulanDhanush/MarketScope",
    category: "Web Development",
    status: "Project",
  },
  {
    title: "MERN Tech Blog",
    description:
      "A full-stack blog platform featuring JWT authentication, CRUD operations, and a modern user interface.",
    technologies: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "JWT",
      "Tailwind CSS",
      "Framer Motion",
    ],
    github: "https://github.com/DulanDhanush/mern-tech-blog",
    category: "Full-Stack Development",
    status: "Project",
    liveDemo: "https://dulanblogs.vercel.app",
  },
  {
    title: "Lecture Reminder Bot",
    description:
      "An automated lecture reminder bot that uses Google Sheets and Telegram to deliver daily and weekly notifications, with additional on-demand commands.",
    technologies: ["JavaScript", "Google Sheets", "Telegram"],
    github: "https://github.com/DulanDhanush/my_schedule_notifier_bot",
    category: "Automation",
    status: "Project",
    liveDemo: "https://t.me/lecture_reminder_26_bot",
  },
  {
    title: "YouTube MP3 Desktop",
    description:
      "A desktop application for downloading YouTube audio as MP3, combining a Flet-based frontend with a Dockerized FastAPI backend.",
    technologies: ["Python", "Flet", "FastAPI", "Docker"],
    github: "https://github.com/DulanDhanush/yt-mp3-desktop",
    category: "Desktop & Backend",
    status: "Project",
  },
  {
    title: "Smart Agriculture System",
    description:
      "A desktop-based agricultural management application developed using Java, with database integration and reporting functionality.",
    technologies: ["Java", "Java Swing", "MySQL", "Maven", "JasperReports"],
    github: "https://github.com/DulanDhanush/Smart_Agriculture_System",
    category: "Desktop Development",
    status: "Project",
  },
];
