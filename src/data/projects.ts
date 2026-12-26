export interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  category: string;
  status: string;
}

export const projects: Project[] = [
  {
    title: "HumanStyle",
    description:
      "An AI-writing improvement project focused on identifying common AI-generated writing patterns and helping people produce more natural writing while preserving their original meaning and voice.",
    technologies: ["AI", "Markdown", "Documentation"],
    github: "https://github.com/DulanDhanush/HumanStyle",
    category: "AI & Writing",
    status: "Ongoing",
  },
  {
    title: "Smart Agriculture System",
    description:
      "A desktop-based agricultural management application developed to explore software-based management of agricultural operations and related data.",
    technologies: ["Java", "Java Swing", "MySQL", "Maven"],
    github: "https://github.com/DulanDhanush/Smart_Agriculture_System",
    category: "Desktop Application",
    status: "Project",
  },
  {
    title: "MarketScope",
    description:
      "A software development project focused on exploring practical application development and problem-solving.",
    technologies: ["Software Development"],
    github: "https://github.com/DulanDhanush/MarketScope",
    category: "Application",
    status: "Project",
  },
  {
    title: "AP-Tec",
    description:
      "A project developed as part of my software engineering learning journey, providing practical experience in application development.",
    technologies: ["Software Development"],
    github: "https://github.com/DulanDhanush/AP-Tec",
    category: "Application",
    status: "Project",
  },
  {
    title: "Expense Tracker",
    description:
      "A web-based expense tracking project developed to practise building applications with PHP and database integration.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
    github: "https://github.com/DulanDhanush/expense_tracker",
    category: "Web Application",
    status: "Project",
  },
];
