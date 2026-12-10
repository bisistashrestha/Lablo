import { aiPrograms } from "./ai-programs";
import { bisPrograms } from "./bis-programs";
import { cnPrograms } from "./cn-programs";

export type Subject = {
  slug: string;
  short: string;
  name: string;
  /** Full page <title> for the subject page. */
  seoTitle: string;
  code: string;
  color: string;
  tint: string;
  icon: string;
  description: string;
  focus: string;
  status?: "in-development";
};

export type LabProgram = {
  slug: string;
  title: string;
  /** Short phrase used in the page <title> and meta description. */
  seoTitle: string;
  subject: string;
  part?: "Part 1" | "Part 2";
  /** BIS: slug of the parent algorithm page. */
  algorithm?: string;
  number: string;
  difficulty: "Warm-up" | "Core concept" | "Challenge";
  time?: string;
  summary: string;
  problem: string;
  /** What the PROBLEM block changes for this application. */
  adaptation?: string[];
  pseudocode?: string;
  language: string;
  code?: string;
  codeFiles?: { name: string; code: string }[];
  input: string;
  output: string;
  stateTree?: string;
  explanation: string[];
  complexity: { time: string; space: string };
  mistakes: string[];
  viva: { question: string; answer: string }[];
  applications?: string[];
  manualFigure?: { src: string; alt: string; caption: string; page: number };
};

export const subjects: Subject[] = [
  {
    slug: "ai",
    short: "AI",
    name: "Artificial Intelligence",
    seoTitle: "Artificial Intelligence Lab Notes & Viva Prep | Lablo",
    code: "ENGINEERING · AI LAB",
    color: "#f2947c",
    tint: "#fbefeb",
    icon: "✳",
    description:
      "Explore search, logic, and game-playing programs through clear engineering lab examples.",
    focus: "State-Space Search · Logic · Game Playing",
  },
  {
    slug: "bio-inspired-systems",
    short: "BIS",
    name: "Bio-inspired Systems",
    seoTitle: "Bio-inspired Systems Lab Guide for Engineering | Lablo",
    code: "ENGINEERING · BIS LAB",
    color: "#82b99a",
    tint: "#eaf3ec",
    icon: "❋",
    description: "Borrow nature’s clever strategies to solve problems one generation at a time.",
    focus: "Evolution · Swarms · Adaptation",
  },
  {
    slug: "object-oriented-modelling",
    short: "OOM",
    name: "Object Oriented Modelling",
    seoTitle: "Object-Oriented Modelling Lab Guide for Students | Lablo",
    code: "ENGINEERING · OOM LAB",
    color: "#9eafd2",
    tint: "#eef0f7",
    icon: "⬡",
    description: "Model real things as objects with clear responsibilities and relationships.",
    focus: "Classes · Encapsulation · Composition",
    status: "in-development",
  },
  {
    slug: "computer-networks",
    short: "CN",
    name: "Computer Networks",
    seoTitle: "Computer Networks Lab Programs & Viva Prep | Lablo",
    code: "ENGINEERING · CN LAB",
    color: "#d9a441",
    tint: "#f8f0dd",
    icon: "◈",
    description:
      "Practice Packet Tracer networking labs and copyable socket, traffic-shaping, and CRC programs with worked outputs and viva questions.",
    focus: "Protocols · Routing · Error Control",
  },
];

export const programs: LabProgram[] = [...aiPrograms, ...bisPrograms, ...cnPrograms];

export const getSubject = (slug: string) => subjects.find((subject) => subject.slug === slug);
export const getProgram = (slug: string) => programs.find((program) => program.slug === slug);
export const programsFor = (subject: string) =>
  programs.filter((program) => program.subject === subject);
