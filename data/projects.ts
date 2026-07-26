import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Modern Analytics Platform",
    description:
      "Cloud-native analytics platform built with Azure, Python and Power BI.",
    image: "/projects/project-1.jpg",
    technologies: [
      "Azure",
      "Python",
      "Power BI",
      "SQL"
    ],
    github: "#",
    live: "#",
  },
  {
    title: "AI Document Intelligence",
    description:
      "Automated document processing using OCR, LLMs and vector search.",
    image: "/projects/project-2.jpg",
    technologies: [
      "OpenAI",
      "Python",
      "Azure AI",
      "Docker"
    ],
    github: "#",
    live: "#",
  },
];