// Skill data configuration file
// Used to manage data for the skill display page

export interface Skill {
  id: string;
  name: string;
  description: string;
  icon: string; // Iconify icon name
  category: "frontend" | "backend" | "database" | "tools" | "other";
  level: "beginner" | "intermediate" | "advanced" | "expert";
  experience: {
    years: number;
    months: number;
  };
  projects?: string[]; // Related project IDs
  certifications?: string[];
  color?: string; // Skill card theme color
}

export const skillsData: Skill[] = [
  // Frontend Skills
  {
    id: "python",
    name: "Python",
    description:
      "A general-purpose programming language suitable for web development, data analysis, machine learning, and more.",
    icon: "logos:python",
    category: "backend",
    level: "intermediate",
    experience: { years: 1, months: 10 },
    color: "#3776AB",
  },
  {
    id: "kotlin",
    name: "Kotlin",
    description:
      "A modern programming language developed by JetBrains, fully compatible with Java, the preferred choice for Android development.",
    icon: "logos:kotlin-icon",
    category: "backend",
    level: "beginner",
    experience: { years: 0, months: 2 },
    projects: ["android-app", "kotlin-backend"],
    color: "#7F52FF",
  },
  {
    id: "html",
    name: "HTML5",
    description:
      "The standard markup language for creating web pages, providing the structure and semantic foundation for modern websites.",
    icon: "logos:html-5",
    category: "frontend",
    level: "beginner",
    experience: { years: 0, months: 3 },
    projects: ["personal-blog", "web-project"],
    color: "#E34F26",
  },
  // Database Skills
  // Tools
  {
    id: "git",
    name: "Git",
    description:
      "A distributed version control system, an essential tool for code management and team collaboration.",
    icon: "logos:git-icon",
    category: "tools",
    level: "advanced",
    experience: { years: 2, months: 0 },
    color: "#F05032",
  },
  {
    id: "vscode",
    name: "VS Code",
    description:
      "A lightweight but powerful code editor with a rich plugin ecosystem.",
    icon: "logos:visual-studio-code",
    category: "tools",
    level: "expert",
    experience: { years: 3, months: 1 },
    color: "#007ACC",
  },
  {
    id: "webstorm",
    name: "WebStorm",
    description:
      "A professional JavaScript and web development IDE developed by JetBrains with intelligent code assistance.",
    icon: "logos:webstorm",
    category: "tools",
    level: "beginner",
    experience: { years: 0, months: 3 },
    projects: ["react-project", "vue-project"],
    color: "#00CDD7",
  },
  {
    id: "intellij",
    name: "IntelliJ IDEA",
    description:
      "JetBrains flagship IDE, the preferred tool for Java development with powerful intelligent coding assistance.",
    icon: "logos:intellij-idea",
    category: "tools",
    level: "beginner",
    experience: { years: 0, months: 1 },
    projects: ["java-enterprise", "spring-boot-app"],
    color: "#616161", // 更改为深灰色，避免纯黑色
  },
  {
    id: "pycharm",
    name: "PyCharm",
    description:
      "A professional Python IDE by JetBrains providing intelligent code analysis and debugging features.",
    icon: "logos:pycharm",
    category: "tools",
    level: "beginner",
    experience: { years: 0, months: 1 },
    projects: ["python-web-app", "data-analysis"],
    color: "#21D789",
  },
  {
    id: "docker",
    name: "Docker",
    description:
      "A containerization platform that simplifies application deployment and environment management.",
    icon: "logos:docker-icon",
    category: "tools",
    level: "beginner",
    experience: { years: 0, months: 6 },
    color: "#2496ED",
  },
  {
    id: "linux",
    name: "Linux",
    description:
      "An open-source operating system, the preferred choice for server deployment and development environments.",
    icon: "logos:linux-tux",
    category: "tools",
    level: "beginner",
    experience: { years: 0, months: 6 },
    projects: ["server-management", "shell-scripting"],
    color: "#FCC624",
  },
  {
    id: "photoshop",
    name: "Photoshop",
    description: "Professional image editing and design software.",
    icon: "logos:adobe-photoshop",
    category: "tools",
    level: "intermediate",
    experience: { years: 2, months: 6 },
    projects: ["ui-design", "image-processing"],
    color: "#31A8FF",
  },

  // Other Skills
];
