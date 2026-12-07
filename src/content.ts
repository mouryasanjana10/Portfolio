import { referenceProjects } from "./referenceProjects";

export const profile = {
  name: "Sanjana Mourya",
  email: "mouryasanjana1001@gmail.com",
  github: "https://github.com/mouryasanjana10",
  linkedin: "https://www.linkedin.com/in/sanjana-mourya-9b81b6385",
  location: "Hyderabad, Telangana, India",
  introduction:
    "I'm learning how to design interfaces that feel natural to use and building the technical skills to bring them to life.",
  institution: "Malla Reddy Vishwavidhyapeeth Technical Campus",
  graduation: "2029",
};
export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  status: string;
  statusDetail?: string;
  features: string[];
  techStack?: string[];
  problem?: string;
  solution?: string;
  approach?: string;
  githubUrl?: string;
  demoUrl?: string;
  screenshots?: { src: string; alt: string; caption: string }[];
  note?: string;
  contribution?: string;
  lessons?: string;
  future?: string;
};
export const projects: Project[] = [
  {
    slug: "neurosite",
    title: "NeuroSite AI",
    category: "Artificial Intelligence / Medical Imaging / Research",
    status: "Research and Development",
    description:
      "An AI-assisted medical imaging research project exploring MRI image harmonization, image comparison and report generation.",
    features: [
      "MRI image harmonization",
      "Image comparison",
      "AI-assisted report generation",
      "Medical imaging research",
    ],
    note: "The illustrated interface is a concept visualization created for this portfolio. This research project has no claimed clinical validation, diagnostic accuracy or real-world deployment.",
  },
  ...referenceProjects.map((p) => ({
    ...p,
    note: "Project facts and original screenshots from Rishita Sriya’s portfolio.",
  })),
  {
    slug: "dermadost",
    title: "DermaDost",
    category: "Digital Healthcare / Product Concept",
    status: "Ideation and Planning",
    description:
      "A skincare-focused digital platform concept designed to help people understand their skin concerns, explore product suitability and make more informed skincare decisions.",
    features: [
      "Skin concern analysis concept",
      "Product suitability guidance",
      "Skincare education",
    ],
    approach:
      "Proposed interface direction: a calm reading experience, plain-language guidance and one clear next step. Cream surfaces and olive typography prioritize readability, while warm peach brings a personal tone.",
    note: "Proposed interface concepts created for this portfolio. This is an idea in planning, not a launched application or a completed product.",
  },
];
export const skills = [
  {
    title: "Programming languages",
    items: [
      ["Python", "Intermediate"],
      ["SQL", "Intermediate"],
      ["JavaScript", "Beginner"],
    ],
  },
  {
    title: "Web development",
    items: [
      ["HTML", "Currently Learning"],
      ["CSS", "Currently Learning"],
      ["JavaScript", "Beginner"],
    ],
  },
  {
    title: "Core competencies",
    items: [
      ["Problem Solving", ""],
      ["Logical Thinking", ""],
      ["Data Structures & Algorithms", "Beginner"],
    ],
  },
  {
    title: "Tools",
    items: [
      ["Visual Studio Code", ""],
      ["GitHub", ""],
      ["Figma", "Beginner"],
    ],
  },
  {
    title: "Personal strengths",
    items: [
      ["Adaptability", ""],
      ["Self-Learning", ""],
      ["Creative Thinking", ""],
      ["Curiosity", ""],
      ["Continuous Improvement", ""],
    ],
  },
];
// Keep unknown facts undefined: they are intentionally omitted from project detail views.
export const pendingContent = {
  allProjects: [
    "Sanjana’s actual contribution",
    "Verified lessons learned",
    "Verified future scope",
  ],
  concepts: [
    "Verified technology stacks",
    "Original implementation screenshots, if available",
  ],
  referenceProjects: [
    "Live demo URLs (not supplied in the reference portfolio)",
  ],
  optional: [
    "Final public URL for canonical and absolute social metadata",
  ],
};
