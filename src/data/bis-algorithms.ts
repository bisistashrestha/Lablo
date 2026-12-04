export type BioAlgorithm = {
  slug: string;
  name: string;
  short: string;
  number: string;
  summary: string;
  nature: { nature: string; code: string }[];
  pseudocode: string;
  formulas: { name: string; formula: string }[];
  parameters: { symbol: string; meaning: string; typical: string }[];
  adapt: string[];
  viva: { question: string; answer: string }[];
  /** Application program slugs. */
  applications: string[];
};

export const bisAlgorithms: BioAlgorithm[] = [
  {
    slug: "genetic-algorithm",
    name: "Genetic Algorithm",
    short: "GA",
    number: "01",
    summary: "Evolve a population of candidate solutions with selection, crossover and mutation.",
    nature: [
      { nature: "Individual / organism", code: "Chromosome: one candidate solution" },
      { nature: "Gene", code: "One decision variable" },
      { nature: "Natural selection", code: "Fitter chromosomes are chosen more often" },
      { nature: "Mating", code: "Crossover combines two parents" },
      { nature: "Mutation", code: "Random change to a gene" },
      { nature: "Generation", code: "One iteration of the loop" },
    ],
    pseudocode: `GENETIC-ALGORITHM
    P ← N random chromosomes                  // gene i = slot of session i
    repeat for G generations:
        evaluate fitness f = 1 / (1 + penalty)
        if best has penalty 0: stop
        new P ← E best chromosomes             // elitism
        while new P is not full:
            p1, p2 ← TOURNAMENT(k)             // best of k random picks
            with prob. Pc: c1, c2 ← one-point crossover at random cut
            each gene mutates with prob. Pm    // new random slot
            add c1, c2 to new P
        P ← new P
    return best chromosome

Remember: I-E-S-C-M → Initialise, Evaluate, Select, Crossover, Mutate`,
    formulas: [
      { name: "Fitness (minimisation problem)", formula: "f = 1 / (1 + cost)" },
      { name: "Roulette wheel", formula: "P(i) = f_i / Σ f_j" },
      { name: "Tournament", formula: "pick k at random, keep the fittest" },
      { name: "One-point crossover", formula: "child = A[:cut] + B[cut:]" },
      { name: "Bit-flip / reset mutation", formula: "each gene changes with probability Pm ≈ 1/L" },
    ],
    parameters: [
      { symbol: "N", meaning: "Population size", typical: "20–100" },
      { symbol: "Pc", meaning: "Crossover probability", typical: "0.6–0.9" },
      { symbol: "Pm", meaning: "Mutation probability per gene", typical: "0.01–0.1" },
      { symbol: "k", meaning: "Tournament size", typical: "2–5" },
      { symbol: "E", meaning: "Elite count", typical: "1–2" },
      { symbol: "G", meaning: "Generations", typical: "50–500" },
    ],
    adapt: [
      "Decide the chromosome: bits (select or not), integers (assign a slot or bin), a permutation (order of cities).",
      "Write fitness(chromosome). For a cost or penalty, use 1/(1 + cost).",
      "Choose operators that keep chromosomes valid: for permutations use order crossover and swap mutation instead of one-point crossover.",
      "Handle constraints with a penalty or a repair step.",
      "Print the best chromosome decoded into the application's terms.",
    ],
    viva: [
      {
        question: "Why use tournament selection?",
        answer:
          "It is simple, works on any fitness scale and controls selection pressure through k.",
      },
      {
        question: "What does crossover do?",
        answer:
          "It combines parts of two good timetables, which lets good partial schedules spread through the population.",
      },
      {
        question: "Why is mutation needed?",
        answer:
          "It brings in new slot values and keeps the population diverse, which helps it escape local optima.",
      },
      {
        question: "What is elitism?",
        answer:
          "Copying the best chromosomes unchanged into the next generation so the best solution is never lost.",
      },
      {
        question: "List the steps of a GA.",
        answer:
          "Initialise a population, evaluate fitness, select parents, apply crossover and mutation, replace the population, and repeat until a stopping condition is met.",
      },
      {
        question: "Roulette wheel vs tournament selection?",
        answer:
          "Roulette wheel picks with probability proportional to fitness and is sensitive to scale. Tournament picks the best of k random individuals and controls pressure through k.",
      },
    ],
    applications: ["genetic-algorithm-timetable"],
  },
  {
    slug: "particle-swarm-optimization",
    name: "Particle Swarm Optimization",
    short: "PSO",
    number: "02",
    summary: "Move a swarm of particles using their own best and the swarm's best positions.",
    nature: [
      { nature: "Bird or fish", code: "Particle: one candidate solution" },
      { nature: "Flock / school", code: "Swarm" },
      { nature: "Position", code: "Vector of decision variables x" },
      { nature: "Flight speed and direction", code: "Velocity v" },
      { nature: "Own experience", code: "pbest: particle's best position" },
      { nature: "Flock's experience", code: "gbest: swarm's best position" },
    ],
    pseudocode: `PSO
    for each particle i: random position x_i, velocity v_i
        pbest_i ← x_i
    gbest ← best pbest
    repeat for T iterations:
        for each particle i and dimension d:
            v ← w·v + c1·r1·(pbest − x) + c2·r2·(gbest − x)
                 inertia   personal (cognitive)  social
            clamp v to [−Vmax, Vmax]; x ← x + v; keep x in bounds
        if f(x_i) better than f(pbest_i): pbest_i ← x_i
        if f(x_i) better than f(gbest):   gbest ← x_i
        stop early if gbest has penalty 0
    return gbest

Remember: velocity = I + P + S (inertia, personal, social)`,
    formulas: [
      { name: "Velocity update", formula: "v = w·v + c1·r1·(pbest − x) + c2·r2·(gbest − x)" },
      { name: "Position update", formula: "x = x + v" },
      { name: "Velocity clamp", formula: "v ∈ [−Vmax, Vmax]" },
      {
        name: "Linearly decreasing inertia (optional)",
        formula: "w = w_max − (w_max − w_min)·t / T",
      },
    ],
    parameters: [
      { symbol: "N", meaning: "Number of particles", typical: "20–50" },
      { symbol: "w", meaning: "Inertia weight", typical: "0.4–0.9" },
      { symbol: "c1", meaning: "Cognitive coefficient", typical: "1.5–2.0" },
      { symbol: "c2", meaning: "Social coefficient", typical: "1.5–2.0" },
      { symbol: "r1, r2", meaning: "Random numbers", typical: "U(0, 1), new per dimension" },
      { symbol: "Vmax", meaning: "Velocity limit", typical: "10–20% of the range" },
    ],
    adapt: [
      "Decide what each dimension of x means and its bounds [low, high].",
      "Write cost(x) or fitness(x). For discrete problems, decode first: int(x) for slots, x > 0.5 for bits, sorting for permutations.",
      "Keep the update equations unchanged; only clamp to the new bounds.",
      "Add a penalty for constraint violations.",
      "Print gbest decoded into the application's terms.",
    ],
    viva: [
      {
        question: "What are pbest and gbest?",
        answer:
          "pbest is the best position a particle has visited. gbest is the best position found by the whole swarm.",
      },
      {
        question: "Write the velocity update.",
        answer: "v = w·v + c1·r1·(pbest − x) + c2·r2·(gbest − x), followed by x = x + v.",
      },
      {
        question: "What does the inertia weight w do?",
        answer:
          "It keeps part of the old velocity. A larger w means more exploration; a smaller w means more exploitation.",
      },
      {
        question: "What do c1 and c2 control?",
        answer:
          "c1 is the cognitive pull towards the particle's own best; c2 is the social pull towards the swarm's best.",
      },
      {
        question: "What happens if c1 = c2 = 0?",
        answer:
          "Particles keep flying at their current velocity until they hit a boundary; there is no learning.",
      },
      {
        question: "Why clamp the velocity?",
        answer: "To stop particles making huge jumps that skip good regions or leave the bounds.",
      },
    ],
    applications: ["particle-swarm-timetable"],
  },
  {
    slug: "ant-colony-optimization",
    name: "Ant Colony Optimization",
    short: "ACO",
    number: "03",
    summary:
      "Build solutions step by step, guided by pheromone trails that good solutions reinforce.",
    nature: [
      { nature: "Ant", code: "Agent that builds one solution" },
      { nature: "Nest", code: "Start node (depot / first city)" },
      { nature: "Food source", code: "Goal: a complete solution" },
      { nature: "Pheromone trail", code: "τ(i, j) on each edge: memory of good solutions" },
      { nature: "Random path choice", code: "Probabilistic choice of the next node" },
      { nature: "Pheromone evaporation", code: "Decay by ρ each iteration" },
      { nature: "Shortest path emerges", code: "Colony converges to a good solution" },
    ],
    pseudocode: `ACO
    τ(i,j) ← τ0 on every edge
    repeat for T iterations:
        for each ant k:
            build a solution step by step:
                choose next j with p(i,j) = τ(i,j)^α · η(i,j)^β / Σ τ^α·η^β
                where η(i,j) = 1 / d(i,j)       // heuristic: closer is better
        evaporate:  τ ← (1 − ρ) · τ
        deposit:    τ(i,j) += Q / L_k  for every edge (i,j) used by ant k
        remember the best solution so far
    return best solution

Remember: Build → Evaporate → Deposit`,
    formulas: [
      {
        name: "Transition probability",
        formula: "p(i,j) = τ(i,j)^α · η(i,j)^β / Σ τ(i,k)^α · η(i,k)^β",
      },
      { name: "Heuristic", formula: "η(i,j) = 1 / d(i,j)" },
      { name: "Evaporation", formula: "τ(i,j) ← (1 − ρ) · τ(i,j)" },
      { name: "Deposit", formula: "τ(i,j) ← τ(i,j) + Q / L_k for each edge used by ant k" },
    ],
    parameters: [
      { symbol: "m", meaning: "Number of ants", typical: "10–50 (often = number of nodes)" },
      { symbol: "α", meaning: "Pheromone importance", typical: "1" },
      { symbol: "β", meaning: "Heuristic importance", typical: "2–5" },
      { symbol: "ρ", meaning: "Evaporation rate", typical: "0.1–0.5" },
      { symbol: "Q", meaning: "Deposit constant", typical: "1–100" },
      { symbol: "τ0", meaning: "Initial pheromone", typical: "small constant, e.g. 1" },
    ],
    adapt: [
      "Model the problem as a graph: what are the nodes and what is a step (next city, next task, next job)?",
      "Define the heuristic η: usually 1/distance or 1/time.",
      "Write the solution cost L. Pheromone deposit is Q/L, so cheaper solutions get more.",
      "Make sure each ant builds only valid solutions: skip visited nodes and respect capacities.",
      "Keep the evaporation and deposit code unchanged.",
    ],
    viva: [
      {
        question: "What does pheromone represent?",
        answer: "Memory of past good solutions. Edges used by good plans get stronger trails.",
      },
      {
        question: "Write the transition probability.",
        answer:
          "p(i,j) = τ(i,j)^α · η(i,j)^β divided by the same quantity summed over all unvisited j, where η = 1/d(i,j).",
      },
      {
        question: "Why is evaporation needed?",
        answer: "It forgets poor old trails and prevents premature convergence to one path.",
      },
      {
        question: "What do α and β control?",
        answer:
          "α weights the pheromone and β weights the heuristic. β = 0 ignores distance; α = 0 makes the ants greedy and random.",
      },
      {
        question: "What if ρ is very high or very low?",
        answer:
          "A very high ρ forgets trails almost at once, so the search is close to random. A very low ρ lets early trails dominate, causing stagnation.",
      },
      {
        question: "Name some variants of ACO.",
        answer:
          "Ant System (the original), Ant Colony System, and MAX–MIN Ant System, which bounds pheromone between τ_min and τ_max.",
      },
    ],
    applications: ["ant-colony-multi-robot-coordination"],
  },
  {
    slug: "cuckoo-search",
    name: "Cuckoo Search",
    short: "CS",
    number: "04",
    summary: "Lay new solutions with Lévy flights and abandon the worst nests each generation.",
    nature: [
      { nature: "Cuckoo egg", code: "A new candidate solution" },
      { nature: "Host nest", code: "Stores one solution" },
      { nature: "Laying in a random nest", code: "Compare with a randomly chosen nest j" },
      {
        nature: "Host discovers alien egg (Pa)",
        code: "The worst fraction Pa of nests is abandoned",
      },
      { nature: "Building a new nest", code: "Generate a fresh solution by random walk" },
      { nature: "Best nests survive", code: "Elitism: the best solution carries over" },
    ],
    pseudocode: `CUCKOO-SEARCH
    n nests x_i at random; evaluate f(x_i)
    repeat for MaxT iterations:
        for each cuckoo i:
            new ← x_i + α · Lévy(λ) ⊕ (x_i − x_best)   // Lévy flight
            pick a random nest j
            if f(new) > f(x_j): x_j ← new             // egg replaces host egg
        abandon the worst fraction Pa of nests:
            x ← x + r · (x_a − x_b)                   // build new nests
        keep the best nest
    return best nest

Lévy step (Mantegna): s = u / |v|^(1/β), u ~ N(0, σ²), v ~ N(0, 1)
Binary: bit = 1 if sigmoid(x) = 1/(1+e^(−x)) > 0.5`,
    formulas: [
      { name: "Lévy flight", formula: "x(t+1) = x(t) + α ⊕ Lévy(λ)" },
      { name: "Practical step", formula: "x_new = x + α · step · (x − x_best)" },
      { name: "Mantegna step", formula: "step = u / |v|^(1/β), u ~ N(0, σ²), v ~ N(0, 1)" },
      { name: "σ", formula: "σ = [Γ(1+β)·sin(πβ/2) / (Γ((1+β)/2)·β·2^((β−1)/2))]^(1/β)" },
      { name: "New nest", formula: "x = x + r · (x_a − x_b)" },
    ],
    parameters: [
      { symbol: "n", meaning: "Number of nests", typical: "15–25" },
      { symbol: "Pa", meaning: "Discovery probability", typical: "0.25" },
      { symbol: "α", meaning: "Step-size scale", typical: "0.01–1 (depends on the range)" },
      { symbol: "β", meaning: "Lévy exponent", typical: "1.5" },
      { symbol: "MaxT", meaning: "Iterations", typical: "100–1000" },
    ],
    adapt: [
      "Decide what a nest's vector means and its bounds.",
      "Write fitness(x); for binary problems, map through a sigmoid first (bit = 1 if sigmoid(x) > 0.5).",
      "Clamp positions to the bounds after every move.",
      "Keep the Lévy flight, the random-nest comparison and the Pa abandonment unchanged.",
      "Print the best nest decoded into the application's terms.",
    ],
    viva: [
      {
        question: "What do a nest, an egg and a cuckoo egg represent?",
        answer:
          "A nest holds a solution, an egg is a solution and a cuckoo egg is a new candidate solution.",
      },
      {
        question: "What is a Lévy flight?",
        answer:
          "A random walk whose step lengths follow a heavy-tailed distribution: many short steps and occasional long jumps.",
      },
      {
        question: "Write the position update.",
        answer: "x(t+1) = x(t) + α ⊕ Lévy(λ). In practice: x + α·step·(x − x_best).",
      },
      {
        question: "What does Pa mean?",
        answer:
          "The probability that a host discovers an alien egg, i.e. the fraction of the worst nests that are abandoned and rebuilt.",
      },
      {
        question: "What are the three rules of Cuckoo Search?",
        answer:
          "One egg at a time in a random nest; the best nests carry over; a fixed number of nests, with a fraction Pa of the worst replaced.",
      },
    ],
    applications: ["cuckoo-search-feature-selection"],
  },
  {
    slug: "grey-wolf-optimizer",
    name: "Grey Wolf Optimizer",
    short: "GWO",
    number: "05",
    summary: "Encircle and attack the prey under the guidance of the alpha, beta and delta wolves.",
    nature: [
      { nature: "Grey wolf", code: "Candidate solution" },
      { nature: "Alpha (α)", code: "Best solution: the leader" },
      { nature: "Beta (β)", code: "Second-best solution" },
      { nature: "Delta (δ)", code: "Third-best solution" },
      { nature: "Omega (ω)", code: "All other wolves: they follow" },
      { nature: "Prey", code: "The optimum" },
      { nature: "Encircling → attacking", code: "Exploration (|A| > 1) → exploitation (|A| < 1)" },
    ],
    pseudocode: `GREY-WOLF-OPTIMIZER
    N wolves at random; α, β, δ ← 3 best wolves
    for t = 0 .. T−1:
        a ← 2 − 2t / T                         // decreases 2 → 0
        for each wolf X and dimension d:
            for each leader L in {α, β, δ}:
                A ← 2a·r1 − a;  C ← 2·r2
                D ← |C · L_d − X_d|            // distance to leader
                X_L ← L_d − A · D
            X_d ← (X_α + X_β + X_δ) / 3        // average of the three moves
            keep X_d inside bounds
        update α, β, δ from all wolves
    return α

|A| > 1 → explore (search for prey);  |A| < 1 → exploit (attack)`,
    formulas: [
      { name: "Distance to leader", formula: "D = |C · X_L − X|" },
      { name: "Move towards leader", formula: "X_L' = X_L − A · D   for L ∈ {α, β, δ}" },
      { name: "New position", formula: "X(t+1) = (X_α' + X_β' + X_δ') / 3" },
      { name: "Coefficients", formula: "A = 2a·r1 − a,   C = 2·r2" },
      { name: "Control parameter", formula: "a = 2 − 2t / T   (linear from 2 to 0)" },
    ],
    parameters: [
      { symbol: "N", meaning: "Number of wolves", typical: "20–50" },
      { symbol: "T", meaning: "Iterations", typical: "100–500" },
      { symbol: "a", meaning: "Control parameter", typical: "2 → 0 linearly" },
      { symbol: "r1, r2", meaning: "Random numbers", typical: "U(0, 1)" },
    ],
    adapt: [
      "Decide what each position dimension means and its bounds.",
      "Write cost(x). For permutation problems (TSP, scheduling), use random keys: sort the values to get an order.",
      "Add penalties for constraints.",
      "Keep the α/β/δ update and the linear decrease of a unchanged.",
      "Print α decoded into the application's terms, plus the best cost per iteration (the convergence table).",
    ],
    viva: [
      {
        question: "What do α, β, δ and ω wolves represent?",
        answer:
          "The best, second-best and third-best solutions; ω wolves are the rest of the population, which follow them.",
      },
      {
        question: "Write the GWO equations.",
        answer:
          "D = |C·X_p − X|, X(t+1) = X_p − A·D, A = 2a·r1 − a, C = 2·r2, where a decreases linearly from 2 to 0.",
      },
      {
        question: "How does GWO balance exploration and exploitation?",
        answer:
          "Through A: when |A| > 1 wolves move away from the leaders (explore), and when |A| < 1 they close in (exploit).",
      },
      {
        question: "Why average X1, X2 and X3?",
        answer:
          "Using three leaders gives a better estimate of where the prey (the optimum) is than following α alone.",
      },
      {
        question: "What does C do?",
        answer:
          "It randomly strengthens (C > 1) or weakens (C < 1) a leader's pull, adding exploration throughout the run.",
      },
    ],
    applications: ["grey-wolf-optimizer-tsp"],
  },
  {
    slug: "parallel-cellular-algorithm",
    name: "Parallel Cellular Algorithm",
    short: "PCA",
    number: "06",
    summary:
      "Place solutions on a grid of cells that improve only by interacting with their neighbours.",
    nature: [
      { nature: "Biological cell", code: "Grid cell holding one solution" },
      { nature: "Tissue / grid", code: "2-D grid of cells (often a torus)" },
      { nature: "Cell state", code: "The solution stored in the cell" },
      { nature: "Signals from neighbours", code: "Information from the 3×3 neighbourhood" },
      { nature: "All cells act together", code: "Synchronous (parallel) update" },
      { nature: "Local rules → global order", code: "Good solutions spread across the grid" },
    ],
    pseudocode: `PARALLEL-CELLULAR-ALGORITHM
    grid of R × C cells, each a random feasible solution
    repeat for T iterations:
        for every cell (in parallel, reading the OLD grid):
            mate ← best solution in its 3×3 neighbourhood
            child ← uniform crossover(cell, mate)
            flip each bit with probability Pm
            repair child if over capacity
            new cell ← child if f(child) ≥ f(cell) else cell
        grid ← new grid                        // synchronous update
    return best cell

Neighbourhood: 8 surrounding cells, edges wrap (torus)`,
    formulas: [
      {
        name: "Moore neighbourhood",
        formula: "N(r, c) = {(r+i mod R, c+j mod C) : i, j ∈ {−1, 0, 1}, (i, j) ≠ (0, 0)}",
      },
      {
        name: "Synchronous update",
        formula: "new_grid[r][c] = RULE(grid[r][c], N(r, c)); grid ← new_grid",
      },
      { name: "Replacement", formula: "keep child only if f(child) ≥ f(cell)" },
      { name: "Continuous variant", formula: "x ← x + r · (x_best_neighbour − x)" },
    ],
    parameters: [
      { symbol: "R × C", meaning: "Grid size", typical: "5×5 to 10×10" },
      {
        symbol: "Neighbourhood",
        meaning: "Which cells interact",
        typical: "3×3 Moore (8 cells) or von Neumann (4)",
      },
      { symbol: "Pm", meaning: "Mutation probability", typical: "0.01–0.1" },
      { symbol: "T", meaning: "Iterations", typical: "50–200" },
    ],
    adapt: [
      "Decide what a cell stores: bits, real numbers or a permutation.",
      "Write fitness and a repair step or penalty for constraints.",
      "Write the local rule: combine the cell with its best neighbour, then mutate.",
      "Always build the new grid from the old one (synchronous update).",
      "Print the best cell decoded into the application's terms.",
    ],
    viva: [
      {
        question: "What is a cellular automaton?",
        answer:
          "A grid of cells, each with a state, that update using rules based on their neighbours' states.",
      },
      {
        question: "What is the Moore neighbourhood?",
        answer: "The 8 cells around a cell (3 × 3 minus the centre).",
      },
      {
        question: "Why is the algorithm called parallel?",
        answer:
          "Every cell is updated at the same time from the previous grid, so each cell could run on its own processor.",
      },
      {
        question: "Why does local interaction help?",
        answer:
          "Good genes spread slowly through neighbourhoods, which keeps diversity and avoids premature convergence.",
      },
      {
        question: "Synchronous vs asynchronous update?",
        answer:
          "Synchronous: every cell is computed from the old grid, then all are replaced at once. Asynchronous: cells update one by one and see changes made earlier in the same sweep.",
      },
      {
        question: "Moore vs von Neumann neighbourhood?",
        answer:
          "Moore uses the 8 surrounding cells (3 × 3). Von Neumann uses only the 4 cells up, down, left and right.",
      },
    ],
    applications: ["parallel-cellular-knapsack"],
  },
  {
    slug: "gene-expression-programming",
    name: "Gene Expression Programming",
    short: "GEP",
    number: "07",
    summary: "Evolve fixed-length genes that are expressed into expression trees.",
    nature: [
      { nature: "Genotype (DNA)", code: "Fixed-length gene string (K-expression)" },
      { nature: "Phenotype (protein)", code: "Expression tree decoded from the gene" },
      { nature: "Gene expression", code: "Breadth-first (Karva) decoding" },
      { nature: "Natural selection", code: "Roulette-wheel selection by fitness" },
      { nature: "Mutation, transposition, recombination", code: "Genetic operators on the string" },
      { nature: "Non-coding DNA", code: "Symbols after the end of the expressed tree" },
    ],
    pseudocode: `GENE-EXPRESSION-PROGRAMMING
    choose head length h; tail t ← h(n − 1) + 1  // n = max arity
    P ← random genes (head: any symbol, tail: terminals)
    repeat for G generations:
        express each gene → expression tree (Karva, breadth-first)
        fitness f = 1 / (1 + Σ |tree(x) − y|)
        if error = 0: stop
        keep the best gene (elitism)
        select parents by roulette wheel (p ∝ f)
        one-point recombination, then mutation
            (head → any symbol, tail → terminal only)
        IS transposition: copy a short segment into the head
    return best gene and its expression

Remember: Genotype (string) → Phenotype (tree)`,
    formulas: [
      { name: "Tail length", formula: "t = h(n − 1) + 1   (h = head, n = max arity)" },
      { name: "Gene length", formula: "L = h + t" },
      { name: "Fitness (regression)", formula: "f = 1 / (1 + Σ |predicted − actual|)" },
      { name: "Roulette wheel", formula: "P(i) = f_i / Σ f_j" },
    ],
    parameters: [
      { symbol: "h", meaning: "Head length", typical: "5–10" },
      {
        symbol: "F, T",
        meaning: "Function and terminal sets",
        typical: "e.g. {+, −, ×} and {x, 1}",
      },
      { symbol: "N", meaning: "Population size", typical: "30–100" },
      { symbol: "Pm", meaning: "Mutation rate per symbol", typical: "0.03–0.05" },
      { symbol: "P_IS", meaning: "IS transposition rate", typical: "0.1" },
      { symbol: "Pc", meaning: "One-point recombination rate", typical: "0.3–0.7" },
    ],
    adapt: [
      "Choose the function set (operators) and the terminal set (inputs, constants).",
      "Set the head length h; the tail is t = h(n − 1) + 1.",
      "Write fitness from the error on the data: regression uses the sum of absolute errors; classification uses accuracy.",
      "Keep expression, mutation (tail gets terminals only), transposition and recombination unchanged.",
      "Print the best gene and its expression tree.",
    ],
    viva: [
      {
        question: "How is GEP different from GA and GP?",
        answer:
          "A GA evolves fixed strings that are the solutions themselves. GP evolves trees directly. GEP evolves fixed-length strings that are expressed into trees, combining the simple operators of a GA with the expressive power of GP.",
      },
      {
        question: "What are the head and tail?",
        answer:
          "The head can hold functions or terminals; the tail holds only terminals and supplies leaves to finish the tree.",
      },
      {
        question: "Write the tail-length formula.",
        answer: "t = h(n − 1) + 1, where h is the head length and n is the largest function arity.",
      },
      {
        question: "What is a K-expression?",
        answer:
          "The gene read as a breadth-first (level-order) listing of the expression tree, called Karva notation.",
      },
      {
        question: "What are non-coding regions?",
        answer:
          "Symbols after the end of the expressed tree. They do not affect fitness now but can become active after mutation.",
      },
      {
        question: "What is IS transposition?",
        answer:
          "Copying a short sequence of symbols into the head (never at the root), shifting the head and dropping its last symbols.",
      },
    ],
    applications: ["gene-expression-symbolic-regression"],
  },
];

export const getAlgorithm = (slug: string) => bisAlgorithms.find((a) => a.slug === slug);
export const algorithmsFor = (subject: string) =>
  subject === "bio-inspired-systems" ? bisAlgorithms : [];
