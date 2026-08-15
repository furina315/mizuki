import type { TimelineItem } from "../components/features/timeline/types";

export const timelineData: TimelineItem[] = [
  {
    id: "current-study",
    title: "High School Student",
    description: "Studying in high school",
    type: "education",
    startDate: "2025-09-01",
    location: "Ganzhou",
    organization: "",
    skills: ["English Expert"],
    achievements: ["Nothing yet, but I will work hard!"],
    icon: "material-symbols:school",
    color: "#059669",
    featured: true,
  },
  {
    id: "first-programming-experience",
    title: "First Programming Experience",
    description:
      "First encountered programming in high school IT class, started learning Python basic syntax.",
    type: "education",
    startDate: "2025-09-03",
    skills: ["Python", "Basic Programming Concepts"],
    achievements: [
      'Completed first "Hello World" program',
      "Learned basic loops and conditional statements",
      "Developed interest in programming",
    ],
    icon: "material-symbols:code",
    color: "#7C3AED",
  },
];
