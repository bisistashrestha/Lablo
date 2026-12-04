import { aiPrograms } from "./ai-programs";

export type Subject = {
  slug: string;
  short: string;
  name: string;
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
  subject: string;
  number: string;
  difficulty: "Warm-up" | "Core concept" | "Challenge";
  time: string;
  summary: string;
  problem: string;
  pseudocode?: string;
  language: string;
  code: string;
  input: string;
  output: string;
  stateTree?: string;
  explanation: string[];
  complexity: { time: string; space: string };
  mistakes: string[];
  viva: { question: string; answer: string }[];
};

export const subjects: Subject[] = [
  {
    slug: "ai",
    short: "AI",
    name: "Artificial Intelligence",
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
    code: "ENGINEERING · BIS LAB",
    color: "#82b99a",
    tint: "#eaf3ec",
    icon: "❋",
    description: "Borrow nature’s clever strategies to solve problems one generation at a time.",
    focus: "Evolution · Swarms · Adaptation",
    status: "in-development",
  },
  {
    slug: "object-oriented-modelling",
    short: "OOM",
    name: "Object Oriented Modelling",
    code: "ENGINEERING · OOM LAB",
    color: "#9eafd2",
    tint: "#eef0f7",
    icon: "⬡",
    description: "Model real things as objects with clear responsibilities and relationships.",
    focus: "Classes · Encapsulation · Composition",
    status: "in-development",
  },
];

export const programs: LabProgram[] = aiPrograms;

export const getSubject = (slug: string) => subjects.find((subject) => subject.slug === slug);
export const getProgram = (slug: string) => programs.find((program) => program.slug === slug);
export const programsFor = (subject: string) =>
  programs.filter((program) => program.subject === subject);
