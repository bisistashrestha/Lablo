export type ExamQuestion = {
  number: string;
  title: string;
  prompt: string;
  /** Program slugs that answer this question, most relevant first. */
  programs: string[];
  answer: string[];
};

export type ExamPaper = { subject: string; source: string; questions: ExamQuestion[] };

export const examPapers: ExamPaper[] = [
  {
    subject: "ai",
    source: "AI lab exam, 2026",
    questions: [
      {
        number: "01",
        title: "8-Puzzle using A* Search",
        prompt:
          "Start 1 2 3 / 5 6 0 / 7 8 4, goal 1 2 3 / 5 8 6 / 0 7 4. Describe A*, write both states, define and compare two heuristics (misplaced tiles and Manhattan distance), and write A* code.",
        programs: ["eight-puzzle-a-star"],
        answer: [
          "A* expands the frontier node with the smallest f(n) = g(n) + h(n), where g is the number of moves so far and h estimates the moves left.",
          "h1 (misplaced tiles) and h2 (Manhattan distance) are both admissible. h2 ≥ h1 on every board, so h2 is better informed and expands fewer or equal nodes.",
          "Enter 1 2 3 5 6 0 7 8 4 and 1 2 3 5 8 6 0 7 4 in the A* program. Both heuristics find the 3-move solution Left, Down, Left, with h(start) = 3.",
        ],
      },
      {
        number: "02",
        title: "Minimax and Alpha-Beta Pruning for Tic Tac Toe",
        prompt:
          "Explain how alpha-beta pruning optimizes minimax for a Tic Tac Toe agent, trace it on a sample game tree, and implement it.",
        programs: ["tic-tac-toe-minimax-alpha-beta", "alpha-beta-pruning"],
        answer: [
          "Alpha-beta keeps the best values MAX (α) and MIN (β) can guarantee and skips any branch where α ≥ β. The minimax decision does not change.",
          "From the empty Tic Tac Toe board, minimax visits 549,946 nodes and alpha-beta visits 18,297, with the same value 0 (a draw).",
          "For the trace in part (b), use the Alpha-Beta Pruning program: leaf 18 and subtree (50,3) are pruned and the root value is 10.",
        ],
      },
      {
        number: "03",
        title: "Truth-Table Entailment with S and T",
        prompt:
          "a: ¬(S ∨ T), b: S ∧ T, c: T ∨ ¬T, d: ¬(S ⇔ S), e: ¬S → ¬T. Decide whether a entails b, c, d and e, and implement truth-table entailment that reads the KB and query from the user.",
        programs: ["propositional-entailment-truth-table"],
        answer: [
          "a is true only when S = 0 and T = 0, so check each query in that one model.",
          "a ⊨ b: No (S ∧ T is false). a ⊨ c: Yes (T ∨ ¬T is a tautology). a ⊨ d: No (¬(S ⇔ S) is always false). a ⊨ e: Yes (¬S → ¬T is 1 → 1, which is true).",
          "In the program, enter KB ~(S | T) and queries S & T, T | ~T, ~(S <-> S), ~S -> ~T.",
        ],
      },
      {
        number: "04",
        title: "Pyramid Tic Tac Toe using Two Agents",
        prompt:
          "Implement Tic Tac Toe with two agents on a pyramid board: five squares at the base, then three, then one. The first player with three in a row horizontally, vertically or diagonally wins.",
        programs: ["pyramid-tic-tac-toe-two-agents"],
        answer: [
          "The program follows the 1-3-5 layout from the question text. The board drawing on the paper shows a row of two, which looks like a copying slip.",
          "The pyramid has 7 winning lines: 2-3-4, 5-6-7, 6-7-8, 7-8-9, 1-3-7, 1-2-5 and 1-4-9.",
          "Agent X (minimax with alpha-beta) beats agent O (rule-based) by creating a fork at cell 1.",
        ],
      },
      {
        number: "05",
        title: "First-Order Logic Resolution: Traffic Light",
        prompt:
          "KB: if the light is red, cars must stop; if the light is green, cars can go; the light is red. Represent it in FOL and use resolution to answer “Does the car stop?”",
        programs: ["first-order-resolution-john-likes-peanuts"],
        answer: [
          "FOL: ∀l Red(l) → Stop(Car); ∀l Green(l) → Go(Car); Red(Light).",
          "Clauses: C1 ¬Red(l) ∨ Stop(Car); C2 ¬Green(l) ∨ Go(Car); C3 Red(Light); negated query C4 ¬Stop(Car).",
          "C4 + C1 gives ¬Red(l). With C3 and {l/Light} this gives the empty clause, so the car stops. C2 is not needed.",
          'In the resolution program, replace the kb list with these clauses (instantiated with l = Light) and set query = "Stop(Car)".',
        ],
      },
      {
        number: "06",
        title: "Propositional Entailment by Truth-Table Enumeration",
        prompt:
          "Write the TT-entails logic and use truth tables to check: (i) KB (¬P → ¬M) ∧ (P → D), query D → M; (ii) KB Human → Mortal, Peter → Human, query ¬Peter ∨ Mortal. Read the KB and query from the user.",
        programs: ["propositional-entailment-truth-table"],
        answer: [
          "(i) Not entailed. Countermodel D = 1, M = 0, P = 0: the KB is true but D → M is false.",
          "(ii) Entailed. Whenever Peter is true, the KB forces Human and then Mortal to be true, so ¬Peter ∨ Mortal holds in every KB model.",
          "In the program, enter (~P -> ~M) & (P -> D) with query D -> M, then Human -> Mortal, Peter -> Human with query ~Peter | Mortal.",
        ],
      },
      {
        number: "07",
        title: "Forward Chaining: Detective Problem",
        prompt:
          "All criminals have a criminal record; John has a criminal record; anyone with a criminal record is a suspect; the person involved is a suspect. Use forward chaining to decide whether John is a suspect, and write the program.",
        programs: ["forward-chaining-crime-knowledge-base"],
        answer: [
          "FOL: ∀x Criminal(x) → CriminalRecord(x); CriminalRecord(John); ∀x CriminalRecord(x) → Suspect(x); Suspect(Culprit).",
          "Iteration 1: Rule 2 with {x = John} adds Suspect(John), so the query is proved. Rule 1 never fires because Criminal(John) is not known.",
          "In the program, enter facts CriminalRecord(John); Suspect(Culprit), rules Criminal(x) => CriminalRecord(x); CriminalRecord(x) => Suspect(x), and query Suspect(John).",
        ],
      },
      {
        number: "08",
        title: "8-Puzzle using A* with a Depth Limit",
        prompt:
          "Use A* with the Manhattan heuristic and a depth limit of 3 from start 8 2 3 / 0 4 6 / 7 5 1 to goal 1 2 3 / 4 5 6 / 7 8 0. Print NOSOLUTION if the goal is not reached within the limit.",
        programs: ["eight-puzzle-a-star"],
        answer: [
          "The answer is NOSOLUTION, and not only because of the depth limit: the start has 15 inversions (odd) and the goal has 0 (even), so the goal cannot be reached at any depth.",
          "Mention this parity check in the viva: on a 3 × 3 board every move keeps the inversion count's parity the same.",
          "In the A* program, enter 8 2 3 0 4 6 7 5 1, then 1 2 3 4 5 6 7 8 0, and depth limit 3.",
        ],
      },
      {
        number: "09",
        title: "Water Jug Problem using DFS",
        prompt:
          "With a 4-litre jug, a 3-litre jug and a pump, get exactly 2 litres into the 4-litre jug using Depth-First Search.",
        programs: ["water-jug-dfs"],
        answer: [
          "States are (A, B). DFS finds (0,0) → (4,0) → (4,3) → (0,3) → (3,0) → (3,3) → (4,2) → (0,2) → (2,0), which is 8 steps.",
          "The shortest solution has 6 steps. DFS is complete on this finite state space but not optimal.",
        ],
      },
      {
        number: "10",
        title: "Unification in First-Order Logic",
        prompt:
          "Decide whether Likes(Ram, y) and Likes(x, Raj) unify, and whether P(x, y) and Q(a, f(z)) unify. Justify the failure cases (different predicates, argument-count mismatch, constants) and write unification pseudocode.",
        programs: ["first-order-unification"],
        answer: [
          "Likes(Ram, y) and Likes(x, Raj): unifiable with θ = {x/Ram, y/Raj}, giving Likes(Ram, Raj).",
          "P(x, y) and Q(a, f(z)): not unifiable, because the predicates differ.",
          "An argument-count mismatch fails because the structures differ, for example Likes(Ram, y) and Likes(x). Two different constants never unify, for example Sita and Gita.",
          "The unification program's sample run covers all of these cases, plus the occurs check.",
        ],
      },
      {
        number: "11",
        title: "Maze Pathfinding using DFS",
        prompt:
          "In the grid 0 1 0 0 / 0 1 0 1 / 0 0 0 0 / 1 1 1 0 (1 = wall), use DFS to find a path from (0, 0) to (3, 3).",
        programs: ["maze-dfs"],
        answer: [
          "With the move order Down, Right, Up, Left, DFS finds (0,0) → (1,0) → (2,0) → (2,1) → (2,2) → (2,3) → (3,3), which is 6 moves.",
        ],
      },
    ],
  },
];

export const examPaperFor = (subject: string) =>
  examPapers.find((paper) => paper.subject === subject);

/** Exam question numbers that a program answers. */
export const examQuestionsFor = (subject: string, programSlug: string) =>
  examPaperFor(subject)?.questions.filter((q) => q.programs.includes(programSlug)) ?? [];
