import type { LabProgram } from "./labs";

export const bisPrograms: LabProgram[] = [
  {
    slug: "genetic-algorithm-timetable",
    title: "Genetic Algorithm: Timetable Generation",
    seoTitle: "Genetic Algorithm Timetable Generation",
    subject: "bio-inspired-systems",
    algorithm: "genetic-algorithm",
    number: "01",
    difficulty: "Core concept",
    time: "35 min",
    summary: "Evolve clash-free class timetables with selection, crossover and mutation.",
    problem:
      "Schedule 20 weekly sessions for two sections (A and B) into 12 slots (4 days × 3 periods). A section or teacher cannot be in two places in one slot, and a course should not appear twice on the same day for one section. Use a Genetic Algorithm to find a timetable with zero violations.",
    adaptation: [
      "Gene i = the time slot (0–11) of session i.",
      "Penalty = section clashes + teacher clashes + same course twice in a day; fitness = 1/(1 + penalty).",
      "Constraints are handled as penalties; every chromosome is a complete timetable.",
    ],
    language: "Python",
    code: `import random
# ===== PROBLEM: timetable (shared by GA and PSO) =====
DAYS, PERIODS = ["Mon", "Tue", "Wed", "Thu"], 3
SLOTS = len(DAYS) * PERIODS                      # 12 time slots
# (section, course, teacher, sessions per week)
COURSES = [
    ("A", "AI", "Rao", 3), ("A", "DBMS", "Iyer", 3), ("A", "OS", "Khan", 2), ("A", "CN", "Das", 2),
    ("B", "AI", "Rao", 3), ("B", "DBMS", "Iyer", 2), ("B", "OS", "Khan", 2), ("B", "CN", "Das", 3),
]
SESSIONS = [(s, c, t) for s, c, t, n in COURSES for _ in range(n)]   # 20 sessions

def penalty(slots):
    """Number of broken rules (0 = valid timetable)."""
    p = 0
    for i in range(len(SESSIONS)):
        for j in range(i + 1, len(SESSIONS)):
            (si, ci, ti), (sj, cj, tj) = SESSIONS[i], SESSIONS[j]
            if slots[i] == slots[j] and (si == sj or ti == tj):
                p += 1                           # section or teacher double-booked
            elif (si, ci) == (sj, cj) and slots[i] // PERIODS == slots[j] // PERIODS:
                p += 1                           # same course twice on one day
    return p

def show_timetable(slots):
    for section in ("A", "B"):
        print(f"Section {section}:  " + "  ".join(f"P{p + 1:<10}" for p in range(PERIODS)))
        for d, day in enumerate(DAYS):
            row = []
            for p in range(PERIODS):
                here = [f"{c}({t})" for (s, c, t), slot in zip(SESSIONS, slots)
                        if s == section and slot == d * PERIODS + p]
                row.append((here[0] if here else "-").ljust(12))
            print(f"  {day}      " + "".join(row))

# ===== ALGORITHM: Genetic Algorithm (same every time) =====
POP, GENERATIONS, P_CROSS, P_MUT, ELITE = 30, 200, 0.9, 0.05, 2
rng = random.Random(1)

def fitness(chrom):
    return 1 / (1 + penalty(chrom))              # higher is better, 1 = no clashes

def random_chromosome():
    return [rng.randrange(SLOTS) for _ in SESSIONS]   # gene i = time slot of session i

def tournament(pop, k=3):
    return max(rng.sample(pop, k), key=fitness)

def crossover(a, b):
    if rng.random() > P_CROSS:
        return a[:], b[:]
    cut = rng.randrange(1, len(a))               # single-point crossover
    return a[:cut] + b[cut:], b[:cut] + a[cut:]

def mutate(chrom):
    return [rng.randrange(SLOTS) if rng.random() < P_MUT else g for g in chrom]

population = [random_chromosome() for _ in range(POP)]
for gen in range(GENERATIONS + 1):
    population.sort(key=fitness, reverse=True)
    best = population[0]
    if gen % 20 == 0 or penalty(best) == 0:
        print(f"Generation {gen:3}: best penalty = {penalty(best)}")
    if penalty(best) == 0:
        break
    children = population[:ELITE]                # elitism: keep the best unchanged
    while len(children) < POP:
        c1, c2 = crossover(tournament(population), tournament(population))
        children += [mutate(c1), mutate(c2)]
    population = children[:POP]

print("\\nBest timetable (penalty = %d):" % penalty(best))
show_timetable(best)`,
    input:
      "Sections: A, B · Teachers: Rao, Iyer, Khan, Das\nSlots: 4 days × 3 periods = 12\nSessions: AI 3+3, DBMS 3+2, OS 2+2, CN 2+3 (A+B) = 20\nGA: population 30, Pc = 0.9, Pm = 0.05, tournament k = 3, elitism 2, seed 1",
    output:
      "Generation   0: best penalty = 8\nGeneration  13: best penalty = 0\n\nBest timetable (penalty = 0):\nSection A:  P1           P2           P3         \n  Mon      -           AI(Rao)     DBMS(Iyer)  \n  Tue      OS(Khan)    CN(Das)     DBMS(Iyer)  \n  Wed      OS(Khan)    AI(Rao)     DBMS(Iyer)  \n  Thu      -           AI(Rao)     CN(Das)     \nSection B:  P1           P2           P3         \n  Mon      OS(Khan)    -           CN(Das)     \n  Tue      DBMS(Iyer)  AI(Rao)     CN(Das)     \n  Wed      -           OS(Khan)    AI(Rao)     \n  Thu      DBMS(Iyer)  CN(Das)     AI(Rao)     ",
    explanation: [
      "Encoding: one gene per session, holding its slot number 0–11. Any list of 20 numbers is a timetable, so crossover and mutation never produce an invalid chromosome.",
      "Fitness: count the violated rules (section clash, teacher clash, same course twice in a day) and use f = 1/(1 + penalty). A perfect timetable has fitness 1.",
      "Tournament selection picks the best of 3 random chromosomes. One-point crossover swaps the tails of two parents, and mutation moves a session to a random slot. Elitism copies the 2 best unchanged, so the best penalty never gets worse.",
      "To adapt to another application, change only the PROBLEM block: what a gene means, the penalty or fitness, and how a solution is printed. The ALGORITHM block stays the same.",
    ],
    complexity: {
      time: "O(G · N · s²): s²/2 session pairs checked per fitness evaluation",
      space: "O(N · s) for the population",
    },
    mistakes: [
      "Maximising the penalty instead of the fitness 1/(1 + penalty).",
      "Mutating every gene; Pm should be small (about 1/length).",
      "Dropping elitism and losing the best timetable between generations.",
      "Counting each clash twice by comparing pairs (i, j) and (j, i).",
    ],
    viva: [
      {
        question: "What is a chromosome here?",
        answer: "A list of 20 slot numbers, one gene for each session.",
      },
      {
        question: "What is the fitness function?",
        answer:
          "f = 1/(1 + penalty), where penalty counts clashes and same-day repeats. It equals 1 only for a valid timetable.",
      },
      {
        question: "Hard vs soft constraints?",
        answer:
          "Hard rules (clashes) must hold. Soft rules (spreading a course over days) are preferences. Here both add to the penalty, though hard rules could be given a larger weight.",
      },
    ],
  },
  {
    slug: "particle-swarm-timetable",
    title: "Particle Swarm Optimization: Timetable Generation",
    seoTitle: "Particle Swarm Optimization Timetable",
    subject: "bio-inspired-systems",
    algorithm: "particle-swarm-optimization",
    number: "02",
    difficulty: "Core concept",
    time: "35 min",
    summary: "Move a swarm of particles through slot space to reach a clash-free timetable.",
    problem:
      "Use Particle Swarm Optimization on the same timetable problem as the GA experiment: 20 sessions for sections A and B, 12 slots, no section or teacher clashes and no course twice in a day. Each particle is a real-valued vector; dimension i is decoded to the slot of session i by taking its integer part.",
    adaptation: [
      "Dimension i = real position of session i in [0, 12); slot = int(position).",
      "Cost = the same timetable penalty as the GA experiment (minimised).",
      "Bounds [0, 12) and Vmax = 4 fit the slot range.",
    ],
    language: "Python",
    code: `import random
# ===== PROBLEM: timetable (shared by GA and PSO) =====
DAYS, PERIODS = ["Mon", "Tue", "Wed", "Thu"], 3
SLOTS = len(DAYS) * PERIODS                      # 12 time slots
# (section, course, teacher, sessions per week)
COURSES = [
    ("A", "AI", "Rao", 3), ("A", "DBMS", "Iyer", 3), ("A", "OS", "Khan", 2), ("A", "CN", "Das", 2),
    ("B", "AI", "Rao", 3), ("B", "DBMS", "Iyer", 2), ("B", "OS", "Khan", 2), ("B", "CN", "Das", 3),
]
SESSIONS = [(s, c, t) for s, c, t, n in COURSES for _ in range(n)]   # 20 sessions

def penalty(slots):
    """Number of broken rules (0 = valid timetable)."""
    p = 0
    for i in range(len(SESSIONS)):
        for j in range(i + 1, len(SESSIONS)):
            (si, ci, ti), (sj, cj, tj) = SESSIONS[i], SESSIONS[j]
            if slots[i] == slots[j] and (si == sj or ti == tj):
                p += 1                           # section or teacher double-booked
            elif (si, ci) == (sj, cj) and slots[i] // PERIODS == slots[j] // PERIODS:
                p += 1                           # same course twice on one day
    return p

def show_timetable(slots):
    for section in ("A", "B"):
        print(f"Section {section}:  " + "  ".join(f"P{p + 1:<10}" for p in range(PERIODS)))
        for d, day in enumerate(DAYS):
            row = []
            for p in range(PERIODS):
                here = [f"{c}({t})" for (s, c, t), slot in zip(SESSIONS, slots)
                        if s == section and slot == d * PERIODS + p]
                row.append((here[0] if here else "-").ljust(12))
            print(f"  {day}      " + "".join(row))

# ===== ALGORITHM: Particle Swarm Optimization (same every time) =====
# A particle is a real vector; dimension i is the position of session i in [0, SLOTS).
PARTICLES, ITERATIONS, W, C1, C2 = 30, 300, 0.7, 1.5, 1.5
LOW, HIGH, V_MAX = 0.0, SLOTS - 1e-9, 4.0
rng = random.Random(1)
DIM = len(SESSIONS)

def decode(x):
    return [int(v) for v in x]                   # real position -> slot number

def cost(x):
    return penalty(decode(x))                    # PSO minimises the penalty

pos = [[rng.uniform(LOW, HIGH) for _ in range(DIM)] for _ in range(PARTICLES)]
vel = [[rng.uniform(-1, 1) for _ in range(DIM)] for _ in range(PARTICLES)]
pbest = [p[:] for p in pos]
pbest_cost = [cost(p) for p in pos]
g = min(range(PARTICLES), key=lambda i: pbest_cost[i])
gbest, gbest_cost = pbest[g][:], pbest_cost[g]

for it in range(ITERATIONS + 1):
    if it % 25 == 0 or gbest_cost == 0:
        print(f"Iteration {it:3}: gbest penalty = {gbest_cost}")
    if gbest_cost == 0:
        break
    for i in range(PARTICLES):
        for d in range(DIM):
            r1, r2 = rng.random(), rng.random()
            vel[i][d] = (W * vel[i][d]
                         + C1 * r1 * (pbest[i][d] - pos[i][d])     # personal (cognitive)
                         + C2 * r2 * (gbest[d] - pos[i][d]))       # social
            vel[i][d] = max(-V_MAX, min(V_MAX, vel[i][d]))         # velocity clamp
            pos[i][d] = max(LOW, min(HIGH, pos[i][d] + vel[i][d])) # stay inside bounds
        c = cost(pos[i])
        if c < pbest_cost[i]:
            pbest[i], pbest_cost[i] = pos[i][:], c
            if c < gbest_cost:
                gbest, gbest_cost = pos[i][:], c

print("\\nBest timetable (penalty = %d):" % gbest_cost)
show_timetable(decode(gbest))`,
    input:
      "Same timetable as the GA experiment (20 sessions, 12 slots)\nPSO: 30 particles, w = 0.7, c1 = c2 = 1.5, Vmax = 4, seed 1\nDecoding: slot = int(position), position ∈ [0, 12)",
    output:
      "Iteration   0: gbest penalty = 6\nIteration  25: gbest penalty = 2\nIteration  50: gbest penalty = 1\nIteration  55: gbest penalty = 0\n\nBest timetable (penalty = 0):\nSection A:  P1           P2           P3         \n  Mon      OS(Khan)    DBMS(Iyer)  -           \n  Tue      DBMS(Iyer)  -           AI(Rao)     \n  Wed      AI(Rao)     CN(Das)     OS(Khan)    \n  Thu      CN(Das)     DBMS(Iyer)  AI(Rao)     \nSection B:  P1           P2           P3         \n  Mon      AI(Rao)     CN(Das)     DBMS(Iyer)  \n  Tue      AI(Rao)     -           CN(Das)     \n  Wed      OS(Khan)    AI(Rao)     DBMS(Iyer)  \n  Thu      -           OS(Khan)    CN(Das)     ",
    explanation: [
      "PSO works in continuous space, so the timetable needs a decoding step: each particle has 20 real numbers, and int(value) gives the slot. This is how a discrete problem is fitted into PSO.",
      "Each particle remembers its own best position (pbest). The swarm shares one global best (gbest). The velocity mixes inertia w·v, a pull towards pbest (c1·r1) and a pull towards gbest (c2·r2).",
      "Velocity clamping (Vmax) stops particles from overshooting. Positions are clipped to stay inside [0, 12).",
      "The penalty function is the same as in the GA experiment. Only the encoding differs: GA uses integer genes, PSO uses real positions that are rounded down.",
    ],
    complexity: {
      time: "O(T · N · (D + s²)) for T iterations, N particles, D = s = 20 sessions",
      space: "O(N · D) for positions, velocities and pbests",
    },
    mistakes: [
      "Updating gbest before all velocities in a step are computed. Both styles exist, but be consistent.",
      "Forgetting to clamp velocity, so particles fly out of the search space.",
      "Using the same random number for r1 and r2, or one r for all dimensions.",
      "Rounding positions to the nearest integer and getting slot 12, which is out of range; use int() and keep x < 12.",
    ],
    viva: [
      {
        question: "How is a discrete timetable handled by PSO?",
        answer:
          "Each dimension is a real number decoded to a slot with int(x), so PSO's continuous updates still apply.",
      },
      {
        question: "Why reuse the GA experiment's penalty function?",
        answer:
          "The problem block (encoding, penalty, printing) is separate from the algorithm, so the same timetable can be solved by GA or PSO. Only the decoding step differs.",
      },
    ],
  },
  {
    slug: "ant-colony-multi-robot-coordination",
    title: "Ant Colony Optimization: Multi-Robot Coordination",
    seoTitle: "Ant Colony Optimization Multi-Robot",
    subject: "bio-inspired-systems",
    algorithm: "ant-colony-optimization",
    number: "03",
    difficulty: "Challenge",
    time: "40 min",
    summary:
      "Let artificial ants split tasks among three robots and order their routes to minimise the makespan.",
    problem:
      "Three robots start at a depot (0, 0) and must visit eight task points between them, each exactly once, then return. Use Ant Colony Optimization to assign tasks and order each robot's route so that the makespan (the longest route) is as small as possible.",
    adaptation: [
      "Nodes = depot and task points; a step = the least-loaded robot picks its next task.",
      "η = 1/distance; cost L = makespan (longest robot route).",
      "Every task is assigned exactly once because chosen tasks leave the unvisited set.",
    ],
    language: "Python",
    code: `import math
import random

# ===== PROBLEM: multi-robot task allocation and routing =====
# Robots start at the depot and must visit every task point once between them.
# Goal: minimise the makespan = the length of the longest robot route.
DEPOT = (0, 0)
TASKS = {"T1": (2, 6), "T2": (5, 8), "T3": (8, 5), "T4": (7, 1),
         "T5": (4, 3), "T6": (-3, 4), "T7": (-5, 1), "T8": (-2, -4)}
ROBOTS = ["R1", "R2", "R3"]
POINTS = {"D": DEPOT, **TASKS}

def dist(a, b):
    (x1, y1), (x2, y2) = POINTS[a], POINTS[b]
    return math.hypot(x1 - x2, y1 - y2)

def route_length(route):
    stops = ["D"] + route + ["D"]                # each robot returns to the depot
    return sum(dist(a, b) for a, b in zip(stops, stops[1:]))

def makespan(plan):
    return max(route_length(r) for r in plan.values())

# ===== ALGORITHM: Ant Colony Optimization (same every time) =====
ANTS, ITERATIONS, ALPHA, BETA, RHO, Q, TAU0 = 20, 60, 1.0, 2.0, 0.3, 10.0, 1.0
rng = random.Random(3)
tau = {(a, b): TAU0 for a in POINTS for b in TASKS if a != b}   # pheromone on edges

def build_plan():
    """One ant assigns every task: the robot with the shortest route so far
    picks its next task with p = tau^alpha * eta^beta / sum(...), eta = 1/d."""
    plan = {r: [] for r in ROBOTS}
    unvisited = set(TASKS)
    while unvisited:
        robot = min(ROBOTS, key=lambda r: (route_length(plan[r]), r))
        here = plan[robot][-1] if plan[robot] else "D"
        options = sorted(unvisited)
        weights = [tau[(here, t)] ** ALPHA * (1 / dist(here, t)) ** BETA for t in options]
        choice = rng.choices(options, weights=weights)[0]
        plan[robot].append(choice)
        unvisited.remove(choice)
    return plan

best_plan, best_cost = None, math.inf
for it in range(1, ITERATIONS + 1):
    plans = [build_plan() for _ in range(ANTS)]
    for key in tau:                              # evaporation: tau = (1 - rho) * tau
        tau[key] *= 1 - RHO
    for plan in plans:                           # deposit: delta tau = Q / makespan
        deposit = Q / makespan(plan)
        for route in plan.values():
            for a, b in zip(["D"] + route, route):
                tau[(a, b)] += deposit
    it_best = min(plans, key=makespan)
    if makespan(it_best) < best_cost:
        best_plan, best_cost = it_best, makespan(it_best)
    if it == 1 or it % 10 == 0:
        print(f"Iteration {it:2}: best makespan = {best_cost:.2f}")

print("\\nBest coordination plan:")
for robot, route in best_plan.items():
    print(f"  {robot}: D -> {' -> '.join(route)} -> D   length {route_length(route):.2f}")
print(f"Makespan (longest route): {best_cost:.2f}")`,
    input:
      "Depot D = (0, 0); robots R1, R2, R3\nTasks: T1 (2,6), T2 (5,8), T3 (8,5), T4 (7,1), T5 (4,3), T6 (−3,4), T7 (−5,1), T8 (−2,−4)\nACO: 20 ants, α = 1, β = 2, ρ = 0.3, Q = 10, τ0 = 1, seed 3",
    output:
      "Iteration  1: best makespan = 21.24\nIteration 10: best makespan = 21.24\nIteration 20: best makespan = 20.67\nIteration 30: best makespan = 20.67\nIteration 40: best makespan = 20.67\nIteration 50: best makespan = 20.67\nIteration 60: best makespan = 20.67\n\nBest coordination plan:\n  R1: D -> T1 -> T2 -> D   length 19.36\n  R2: D -> T8 -> T7 -> T6 -> D   length 18.91\n  R3: D -> T5 -> T3 -> T4 -> D   length 20.67\nMakespan (longest route): 20.67",
    explanation: [
      "Each ant builds a full plan. At every step the robot with the shortest route so far picks its next task, which keeps the workload balanced and the robots coordinated.",
      "The choice probability combines pheromone (what worked before) with the heuristic η = 1/distance (what looks good now). α and β set how much each matters.",
      "After every iteration, all pheromone evaporates by ρ = 30%. Each ant then deposits Q/makespan on the edges it used, so better plans leave stronger trails.",
      "The best possible makespan is 20.63, found by brute force over all assignments. ACO finds 20.67, within 0.2%. Metaheuristics give near-optimal answers fast; they do not guarantee the exact optimum.",
    ],
    complexity: {
      time: "O(T · m · n²) for T iterations, m ants, n tasks",
      space: "O(n²) pheromone matrix",
    },
    mistakes: [
      "Forgetting evaporation, so early trails dominate and the colony stagnates.",
      "Depositing more pheromone for longer routes; deposit Q/L, so shorter is better.",
      "Minimising the total distance when the goal is the makespan, which can leave one robot doing everything.",
      "Letting an ant choose an already-visited task.",
    ],
    viva: [
      {
        question: "What is the makespan here?",
        answer: "The length of the longest robot route, which is when the whole team finishes.",
      },
      {
        question: "How are the robots coordinated?",
        answer:
          "The robot with the shortest route so far always picks next, so the tasks are shared out evenly.",
      },
      {
        question: "Is ACO guaranteed to find the optimum?",
        answer:
          "No. It found 20.67 here against the true optimum of 20.63: near-optimal, much faster than brute force.",
      },
    ],
  },
  {
    slug: "cuckoo-search-feature-selection",
    title: "Cuckoo Search: Feature Selection",
    seoTitle: "Cuckoo Search Feature Selection",
    subject: "bio-inspired-systems",
    algorithm: "cuckoo-search",
    number: "04",
    difficulty: "Challenge",
    time: "40 min",
    summary:
      "Use Lévy flights and nest abandonment to choose the smallest feature set that keeps accuracy high.",
    problem:
      "A dataset has 40 samples, 8 features (F1–F8) and 2 classes. Choose a subset of features that maximises the leave-one-out accuracy of a 1-nearest-neighbour classifier, with a small penalty of 0.01 per feature used. Use Cuckoo Search with a sigmoid transfer to turn each nest's real position into a 0/1 feature mask.",
    adaptation: [
      "Nest = 8 real values; feature selected if sigmoid(value) > 0.5.",
      "Fitness = 1-NN leave-one-out accuracy − 0.01 × features used.",
      "Positions are clamped to [−6, 6].",
    ],
    language: "Python",
    code: `import math
import random

# ===== PROBLEM: feature selection =====
# A small built-in dataset: 8 features, 2 classes. Only F1, F3 and F6 carry
# class information; the rest are noise. A solution is a 0/1 mask of features.
data_rng = random.Random(0)
FEATURES = [f"F{i + 1}" for i in range(8)]
DATA = []
for n in range(40):
    label = n % 2
    row = [data_rng.gauss(0, 1.5) for _ in FEATURES]          # noise features
    for informative in (0, 2, 5):                              # F1, F3, F6
        row[informative] = (1.0 if label else -1.0) + data_rng.gauss(0, 0.8)
    DATA.append((row, label))

def accuracy(mask):
    """Leave-one-out accuracy of a 1-nearest-neighbour classifier."""
    chosen = [i for i, bit in enumerate(mask) if bit]
    if not chosen:
        return 0.0
    correct = 0
    for i, (x, y) in enumerate(DATA):
        nearest = min((j for j in range(len(DATA)) if j != i),
                      key=lambda j: sum((x[k] - DATA[j][0][k]) ** 2 for k in chosen))
        correct += DATA[nearest][1] == y
    return correct / len(DATA)

cache = {}
def fitness(mask):
    """Higher is better: accuracy minus a small cost per feature used."""
    key = tuple(mask)
    if key not in cache:
        cache[key] = accuracy(mask) - 0.01 * sum(mask)
    return cache[key]

# ===== ALGORITHM: Cuckoo Search (same every time) =====
NESTS, ITERATIONS, PA, ALPHA, BETA = 15, 30, 0.25, 1.0, 1.5
rng = random.Random(7)
DIM = len(FEATURES)

def to_mask(x):
    return [1 if 1 / (1 + math.exp(-v)) > 0.5 else 0 for v in x]   # sigmoid > 0.5

def clamp(v, low=-6.0, high=6.0):
    return max(low, min(high, v))                 # keep positions inside the search box

def levy_step():
    """Mantegna's algorithm: step = u / |v|^(1/beta), heavy-tailed."""
    sigma = (math.gamma(1 + BETA) * math.sin(math.pi * BETA / 2)
             / (math.gamma((1 + BETA) / 2) * BETA * 2 ** ((BETA - 1) / 2))) ** (1 / BETA)
    return rng.gauss(0, sigma) / abs(rng.gauss(0, 1)) ** (1 / BETA)

nests = [[rng.uniform(-2, 2) for _ in range(DIM)] for _ in range(NESTS)]
scores = [fitness(to_mask(x)) for x in nests]
best = max(range(NESTS), key=lambda i: scores[i])

for t in range(1, ITERATIONS + 1):
    # 1) a cuckoo lays an egg by Levy flight: x_new = x + alpha * L * (x - x_best)
    for i in range(NESTS):
        new = [clamp(nests[i][d] + ALPHA * levy_step() * (nests[i][d] - nests[best][d] + 0.1))
               for d in range(DIM)]
        j = rng.randrange(NESTS)                  # compare with a random nest j
        f_new = fitness(to_mask(new))
        if f_new > scores[j]:
            nests[j], scores[j] = new, f_new
    # 2) host birds discover a fraction PA of the worst nests -> build new ones
    order = sorted(range(NESTS), key=lambda i: scores[i])
    for i in order[:int(PA * NESTS)]:
        a, b = rng.sample(range(NESTS), 2)
        nests[i] = [clamp(nests[i][d] + rng.random() * (nests[a][d] - nests[b][d]))
                    for d in range(DIM)]
        scores[i] = fitness(to_mask(nests[i]))
    best = max(range(NESTS), key=lambda i: scores[i])
    if t == 1 or t % 5 == 0:
        mask = to_mask(nests[best])
        print(f"Iteration {t:2}: best fitness = {scores[best]:.3f}  features = {sum(mask)}")

mask = to_mask(nests[best])
print("\\nSelected features:", ", ".join(f for f, bit in zip(FEATURES, mask) if bit))
print(f"Accuracy with selected features: {accuracy(mask):.3f}")
print(f"Accuracy with all 8 features:    {accuracy([1] * DIM):.3f}")`,
    input:
      "Dataset: 40 samples, 8 features, 2 classes (built in, seed 0)\nF1, F3 and F6 carry class information; the other features are noise\nFitness = LOOCV 1-NN accuracy − 0.01 × features used\nCS: 15 nests, Pa = 0.25, α = 1, β = 1.5, 30 iterations, seed 7",
    output:
      "Iteration  1: best fitness = 0.970  features = 3\nIteration  5: best fitness = 0.970  features = 3\nIteration 10: best fitness = 0.970  features = 3\nIteration 15: best fitness = 0.970  features = 3\nIteration 20: best fitness = 0.980  features = 2\nIteration 25: best fitness = 0.980  features = 2\nIteration 30: best fitness = 0.980  features = 2\n\nSelected features: F1, F6\nAccuracy with selected features: 1.000\nAccuracy with all 8 features:    0.925",
    explanation: [
      "Each nest is a real vector of 8 values. The sigmoid transfer maps each value to a bit: feature selected if sigmoid(x) > 0.5. This is how a continuous algorithm does binary feature selection.",
      "The Lévy flight takes mostly small steps with an occasional long jump (a heavy-tailed distribution), so cuckoos search locally but sometimes explore far away. Mantegna's algorithm generates these steps.",
      "Each new egg is compared with a random nest and replaces it only if fitter. Then the worst 25% of nests are abandoned and rebuilt by a random walk between two other nests.",
      "F1 and F6 alone give 100% accuracy, so the feature cost drops F3 as well. Checking all 256 subsets confirms that {F1, F6} is the best fitness (0.98). Using all 8 features gives only 92.5% accuracy, because noise features mislead the nearest-neighbour distance.",
    ],
    complexity: {
      time: "O(T · n · E) where E = one fitness evaluation (O(m² · d) for 1-NN LOOCV)",
      space: "O(n · d) nests plus a fitness cache",
    },
    mistakes: [
      "Using a uniform random step instead of a Lévy flight, which loses the long jumps.",
      "Replacing the cuckoo's own nest instead of a randomly chosen nest j.",
      "Abandoning the best nest; only the worst fraction Pa is rebuilt.",
      "Scoring by accuracy only, so the search keeps useless features.",
    ],
    viva: [
      {
        question: "How is CS used for binary feature selection?",
        answer:
          "A transfer function (sigmoid) maps each continuous value to a probability, and values above 0.5 become 1 (feature selected).",
      },
      {
        question: "Why penalise the number of features?",
        answer: "Fewer features mean a simpler, faster model that is less likely to overfit.",
      },
    ],
  },
  {
    slug: "grey-wolf-optimizer-tsp",
    title: "Grey Wolf Optimizer: Travelling Salesman Problem",
    seoTitle: "Grey Wolf Optimizer for TSP",
    subject: "bio-inspired-systems",
    algorithm: "grey-wolf-optimizer",
    number: "05",
    difficulty: "Challenge",
    time: "40 min",
    summary:
      "Hunt for the shortest tour with alpha, beta and delta wolves, using random-key encoding.",
    problem:
      "Find the shortest closed tour through 8 cities (A–H) that visits each city exactly once. GWO works in continuous space, so each wolf is a vector of 8 keys in [0, 1]. Sorting the keys gives the visiting order (random-key encoding).",
    adaptation: [
      "Wolf = 8 random keys in [0, 1]; tour = cities sorted by key.",
      "Cost = closed tour length.",
      "Keys are clipped to [0, 1]; every key vector decodes to a valid tour.",
    ],
    language: "Python",
    code: `import math
import random

# ===== PROBLEM: Travelling Salesman Problem =====
CITIES = {"A": (0, 0), "B": (1, 5), "C": (5, 6), "D": (8, 3),
          "E": (6, 0), "F": (3, 2), "G": (7, 8), "H": (2, 8)}
NAMES = list(CITIES)

def decode(x):
    """Random-key encoding: visit cities in increasing order of their key."""
    return [NAMES[i] for i in sorted(range(len(x)), key=lambda i: x[i])]

def tour_length(tour):
    stops = tour + tour[:1]                       # return to the first city
    return sum(math.dist(CITIES[a], CITIES[b]) for a, b in zip(stops, stops[1:]))

def cost(x):
    return tour_length(decode(x))

# ===== ALGORITHM: Grey Wolf Optimizer (same every time) =====
WOLVES, ITERATIONS, LOW, HIGH = 30, 150, 0.0, 1.0
rng = random.Random(5)
DIM = len(NAMES)

wolves = [[rng.uniform(LOW, HIGH) for _ in range(DIM)] for _ in range(WOLVES)]

def leaders():
    ranked = sorted(wolves, key=cost)
    return ranked[0][:], ranked[1][:], ranked[2][:]   # alpha, beta, delta

alpha, beta, delta = leaders()
for t in range(ITERATIONS):
    a = 2 - 2 * t / ITERATIONS                    # a decreases linearly from 2 to 0
    for w in wolves:
        for d in range(DIM):
            moves = []
            for leader in (alpha, beta, delta):
                A = 2 * a * rng.random() - a      # A = 2a*r1 - a
                C = 2 * rng.random()              # C = 2*r2
                D = abs(C * leader[d] - w[d])     # D = |C*X_leader - X|
                moves.append(leader[d] - A * D)   # X1, X2, X3
            w[d] = min(HIGH, max(LOW, sum(moves) / 3))   # X(t+1) = (X1+X2+X3)/3
    candidates = sorted([alpha, beta, delta] + [w[:] for w in wolves], key=cost)
    alpha, beta, delta = candidates[0], candidates[1], candidates[2]
    if t == 0 or (t + 1) % 30 == 0:
        print(f"Iteration {t + 1:3}: a = {a:.2f}, alpha tour length = {cost(alpha):.2f}")

best = decode(alpha)
print("\\nBest tour:", " -> ".join(best + best[:1]))
print(f"Length: {tour_length(best):.2f}")`,
    input:
      "Cities: A (0,0), B (1,5), C (5,6), D (8,3), E (6,0), F (3,2), G (7,8), H (2,8)\nGWO: 30 wolves, 150 iterations, keys in [0, 1], seed 5\nDecoding: visit cities in increasing order of key",
    output:
      "Iteration   1: a = 2.00, alpha tour length = 31.51\nIteration  30: a = 1.61, alpha tour length = 30.61\nIteration  60: a = 1.21, alpha tour length = 30.61\nIteration  90: a = 0.81, alpha tour length = 30.61\nIteration 120: a = 0.41, alpha tour length = 30.61\nIteration 150: a = 0.01, alpha tour length = 30.61\n\nBest tour: D -> E -> F -> A -> B -> H -> C -> G -> D\nLength: 30.61",
    explanation: [
      "Random-key encoding turns any real vector into a valid tour: sort the 8 keys and visit the cities in that order. So GWO's continuous updates never produce an invalid tour.",
      "The three best wolves lead. Every other wolf moves towards a point estimated from α, β and δ using D = |C·L − X| and X_L = L − A·D, then averages the three.",
      "a falls linearly from 2 to 0, so |A| shrinks. Early on |A| > 1 lets wolves overshoot and explore; later |A| < 1 pulls them in to exploit the best tour.",
      "Brute force over all 7! = 5,040 tours gives an optimum of 30.61, and GWO reaches it by iteration 30. Different start cities describe the same cycle.",
    ],
    complexity: {
      time: "O(T · N · (d + d log d)): position update plus a sort to decode each tour",
      space: "O(N · d)",
    },
    mistakes: [
      "Treating wolf positions as city indices directly, which produces invalid tours with repeated cities.",
      "Keeping a fixed instead of letting it decrease from 2 to 0.",
      "Moving towards α only and forgetting β and δ.",
      "Forgetting the return edge to the start city in the tour length.",
    ],
    viva: [
      {
        question: "How is a continuous algorithm applied to TSP?",
        answer: "With random-key encoding: real keys are sorted to give a permutation of cities.",
      },
      {
        question: "What does the convergence of alpha's tour length show?",
        answer:
          "The best tour improves quickly and then stays at the optimum, 30.61, as a shrinks.",
      },
    ],
  },
  {
    slug: "parallel-cellular-knapsack",
    title: "Parallel Cellular Algorithm: 0/1 Knapsack Problem",
    seoTitle: "Parallel Cellular Algorithm 0/1 Knapsack",
    subject: "bio-inspired-systems",
    algorithm: "parallel-cellular-algorithm",
    number: "06",
    difficulty: "Core concept",
    time: "35 min",
    summary:
      "Let a grid of cells improve knapsack packings by learning only from their neighbours.",
    problem:
      "Pack items into a bag with capacity 19 kg to maximise total value; each item is either taken (1) or left (0). Use a Parallel Cellular Algorithm: a 6 × 6 grid of cells, each holding one solution, updated synchronously using its 3 × 3 neighbourhood.",
    adaptation: [
      "Cell = 10-bit mask: take the item or not.",
      "Fitness = total value.",
      "Capacity is enforced by repair: drop the item with the lowest value/weight ratio until it fits.",
    ],
    language: "Python",
    code: `import random

# ===== PROBLEM: 0/1 knapsack =====
ITEMS = [("Laptop", 6, 30), ("Camera", 3, 14), ("Phone", 1, 16), ("Tablet", 4, 18),
         ("Charger", 1, 5), ("Book", 2, 6), ("Headphones", 2, 12), ("Jacket", 5, 10),
         ("Snacks", 3, 7), ("Bottle", 2, 4)]       # (name, weight kg, value)
CAPACITY = 19

def weight(sol):
    return sum(w for (_, w, _), bit in zip(ITEMS, sol) if bit)

def value(sol):
    return sum(v for (_, _, v), bit in zip(ITEMS, sol) if bit)

def repair(sol):
    """Overweight? Drop the selected item with the lowest value/weight until it fits."""
    sol = sol[:]
    while weight(sol) > CAPACITY:
        worst = min((i for i, bit in enumerate(sol) if bit), key=lambda i: ITEMS[i][2] / ITEMS[i][1])
        sol[worst] = 0
    return sol

def fitness(sol):
    return value(sol)                              # every cell is kept feasible by repair

# ===== ALGORITHM: Parallel Cellular Algorithm (same every time) =====
ROWS, COLS, ITERATIONS, P_MUT = 6, 6, 30, 0.1
rng = random.Random(2)
N = len(ITEMS)

def neighbours(r, c):
    """3x3 Moore neighbourhood on a torus (edges wrap around)."""
    return [((r + dr) % ROWS, (c + dc) % COLS)
            for dr in (-1, 0, 1) for dc in (-1, 0, 1) if (dr, dc) != (0, 0)]

grid = [[repair([rng.randint(0, 1) for _ in range(N)]) for _ in range(COLS)] for _ in range(ROWS)]

for it in range(1, ITERATIONS + 1):
    new_grid = [[None] * COLS for _ in range(ROWS)]
    for r in range(ROWS):                          # every cell updates "in parallel":
        for c in range(COLS):                      # it reads only the OLD grid
            me = grid[r][c]
            mate = max((grid[nr][nc] for nr, nc in neighbours(r, c)), key=fitness)
            child = [m if rng.random() < 0.5 else b for m, b in zip(me, mate)]   # uniform crossover
            child = [1 - g if rng.random() < P_MUT else g for g in child]        # bit-flip mutation
            child = repair(child)
            new_grid[r][c] = child if fitness(child) >= fitness(me) else me      # keep the better
    grid = new_grid
    best = max((cell for row in grid for cell in row), key=fitness)
    if it == 1 or it % 5 == 0:
        avg = sum(fitness(cell) for row in grid for cell in row) / (ROWS * COLS)
        print(f"Iteration {it:2}: best value = {value(best)}, grid average = {avg:.1f}")

print("\\nBest selection:")
for (name, w, v), bit in zip(ITEMS, best):
    if bit:
        print(f"  {name:<11} weight {w}  value {v}")
print(f"Total weight {weight(best)}/{CAPACITY}, total value {value(best)}")`,
    input:
      "Capacity: 19 kg\nItems (weight, value): Laptop (6,30), Camera (3,14), Phone (1,16), Tablet (4,18), Charger (1,5), Book (2,6), Headphones (2,12), Jacket (5,10), Snacks (3,7), Bottle (2,4)\nGrid: 6 × 6 cells, Moore neighbourhood, Pm = 0.1, 30 iterations, seed 2",
    output:
      "Iteration  1: best value = 99, grid average = 69.9\nIteration  5: best value = 101, grid average = 93.0\nIteration 10: best value = 101, grid average = 99.8\nIteration 15: best value = 101, grid average = 100.6\nIteration 20: best value = 101, grid average = 101.0\nIteration 25: best value = 101, grid average = 101.0\nIteration 30: best value = 101, grid average = 101.0\n\nBest selection:\n  Laptop      weight 6  value 30\n  Camera      weight 3  value 14\n  Phone       weight 1  value 16\n  Tablet      weight 4  value 18\n  Charger     weight 1  value 5\n  Book        weight 2  value 6\n  Headphones  weight 2  value 12\nTotal weight 19/19, total value 101",
    explanation: [
      "Each cell is a candidate solution, a 10-bit mask, living on a grid like a cellular automaton. A cell interacts only with its 8 neighbours, never with the whole population.",
      "All cells are updated from the old grid at the same time, so the update could run in parallel, one processor per cell. Good solutions spread across the grid gradually, neighbour to neighbour, which keeps diversity longer than a global GA.",
      "The repair step keeps every solution feasible: while the bag is too heavy, drop the selected item with the lowest value per kg. That means fitness is simply the total value.",
      "The best value rises from 99 to 101 and the grid average converges to it. Dynamic programming confirms that 101 is the true optimum for capacity 19.",
    ],
    complexity: {
      time: "O(T · R · C · (k + n)) for k neighbours and n items",
      space: "O(R · C · n) for two grids",
    },
    mistakes: [
      "Updating cells in place, so later cells see new values; the update must be synchronous.",
      "Forgetting to wrap the neighbourhood at the edges, or reading outside the grid.",
      "Allowing overweight solutions without a repair step or penalty.",
      "Replacing a cell with a worse child.",
    ],
    viva: [
      {
        question: "What does each cell represent here?",
        answer: "One knapsack solution: a 0/1 choice for each of the 10 items.",
      },
      {
        question: "How are overweight solutions handled?",
        answer:
          "Repair: remove the item with the lowest value-to-weight ratio until the weight is within capacity.",
      },
      {
        question: "How do you know 101 is optimal?",
        answer: "The 0/1 knapsack dynamic-programming solution for capacity 19 also gives 101.",
      },
    ],
  },
  {
    slug: "gene-expression-symbolic-regression",
    title: "Gene Expression Programming: Symbolic Regression",
    seoTitle: "Gene Expression Programming Regression",
    subject: "bio-inspired-systems",
    algorithm: "gene-expression-programming",
    number: "07",
    difficulty: "Challenge",
    time: "40 min",
    summary:
      "Evolve fixed-length genes that express into formula trees fitting a set of data points.",
    problem:
      "Given 8 data points (x, y), discover a formula for y using the symbols +, −, ×, x and 1. Use Gene Expression Programming: each chromosome is a fixed-length gene with a head (functions or terminals) and a tail (terminals only), which is decoded into an expression tree.",
    adaptation: [
      "Functions {+, −, ×}, terminals {x, 1}; head h = 7, tail t = 8.",
      "Fitness = 1/(1 + sum of absolute errors on the 8 data points).",
      "No constraints; every gene decodes to a valid formula.",
    ],
    language: "Python",
    code: `import random

# ===== PROBLEM: symbolic regression =====
# Find a formula that fits these (x, y) points. They come from y = x^3 + x^2 + x + 1,
# but the algorithm is not told that.
POINTS = [(x, x * x * x + x * x + x + 1) for x in (-3, -2, -1, 0, 1, 2, 3, 4)]
FUNCTIONS = {"+": 2, "-": 2, "*": 2}              # symbol -> arity
TERMINALS = ["x", "1"]

def error(expression_tree):
    """Sum of absolute errors over all points (0 = perfect fit)."""
    return sum(abs(evaluate(expression_tree, x) - y) for x, y in POINTS)

# ===== ALGORITHM: Gene Expression Programming (same every time) =====
HEAD = 7
TAIL = HEAD * (max(FUNCTIONS.values()) - 1) + 1    # t = h(n - 1) + 1 = 8
LENGTH = HEAD + TAIL                               # gene length 15
POP, GENERATIONS, P_MUT, P_IS, P_CROSS = 50, 200, 0.05, 0.1, 0.7
rng = random.Random(5)

def random_gene():
    head = [rng.choice(list(FUNCTIONS) + TERMINALS) for _ in range(HEAD)]
    tail = [rng.choice(TERMINALS) for _ in range(TAIL)]   # tail holds terminals only
    return head + tail

def express(gene):
    """Read the K-expression level by level (breadth-first) into a tree."""
    nodes = [[gene[0], []]]
    queue, nxt = [nodes[0]], 1
    while queue:
        node = queue.pop(0)
        for _ in range(FUNCTIONS.get(node[0], 0)):
            child = [gene[nxt], []]
            nxt += 1
            node[1].append(child)
            queue.append(child)
    return nodes[0]

def evaluate(node, x):
    sym, kids = node
    if sym == "x": return x
    if sym == "1": return 1
    a, b = (evaluate(k, x) for k in kids)
    return a + b if sym == "+" else a - b if sym == "-" else a * b

def show(node):
    sym, kids = node
    return sym if not kids else f"({show(kids[0])} {sym} {show(kids[1])})"

def fitness(gene):
    return 1 / (1 + error(express(gene)))          # 1 = perfect fit

def mutate(gene):
    g = gene[:]
    for i in range(LENGTH):
        if rng.random() < P_MUT:                   # head: any symbol, tail: terminal only
            g[i] = rng.choice(list(FUNCTIONS) + TERMINALS if i < HEAD else TERMINALS)
    return g

def is_transpose(gene):
    """IS transposition: copy a short segment into the head (not at the root)."""
    if rng.random() >= P_IS:
        return gene
    length = rng.randint(1, 3)
    start = rng.randrange(LENGTH - length + 1)
    segment = gene[start:start + length]
    pos = rng.randint(1, HEAD - 1)
    head = (gene[:pos] + segment + gene[pos:HEAD])[:HEAD]
    return head + gene[HEAD:]

def crossover(a, b):
    if rng.random() >= P_CROSS:
        return a[:], b[:]
    cut = rng.randrange(1, LENGTH)                 # one-point recombination
    return a[:cut] + b[cut:], b[:cut] + a[cut:]

population = [random_gene() for _ in range(POP)]
for gen in range(GENERATIONS + 1):
    population.sort(key=fitness, reverse=True)
    best = population[0]
    err = error(express(best))
    if gen % 10 == 0 or err == 0:
        print(f"Generation {gen:3}: best error = {err:5}  {show(express(best))}")
    if err == 0:
        break
    weights = [fitness(g) for g in population]     # roulette-wheel selection
    children = [best[:]]                           # elitism
    while len(children) < POP:
        p1, p2 = rng.choices(population, weights=weights, k=2)
        for child in crossover(p1, p2):
            children.append(is_transpose(mutate(child)))
    population = children[:POP]

print("\\nBest gene (K-expression):", "".join(best))
print("Expression tree:", show(express(best)))
print("Check:", ", ".join(f"f({x})={evaluate(express(best), x)}" for x, _ in POINTS[:4]), "...")`,
    input:
      "Data: x = −3 … 4, y from a hidden formula (x³ + x² + x + 1)\nFunctions: + − × (arity 2); terminals: x, 1\nGEP: head h = 7, tail t = 8, gene length 15, population 50, Pm = 0.05, P_IS = 0.1, Pc = 0.7, seed 5",
    output:
      "Generation   0: best error =    56  ((((1 * x) * (x * 1)) * x) * 1)\nGeneration  10: best error =     8  ((1 + (x + (x * x))) * x)\nGeneration  20: best error =     8  ((1 + (x + (x * x))) * x)\nGeneration  30: best error =     8  ((1 + (x + (x * x))) * x)\nGeneration  40: best error =     8  ((1 + (x + (x * x))) * x)\nGeneration  50: best error =     8  ((1 + (x + (x * x))) * x)\nGeneration  56: best error =     0  (((x * x) + 1) * ((x + 1) * 1))\n\nBest gene (K-expression): *+**1+1xxx11xx1\nExpression tree: (((x * x) + 1) * ((x + 1) * 1))\nCheck: f(-3)=-20, f(-2)=-5, f(-1)=0, f(0)=1 ...",
    explanation: [
      "GEP separates the genotype from the phenotype: a fixed-length string is decoded into a tree of variable size. Genetic operators work on the simple string, yet every gene still decodes to a valid formula.",
      "The tail rule t = h(n − 1) + 1 guarantees there are always enough terminals to finish the tree, even if the head is all functions. Here h = 7 and n = 2, so t = 8.",
      "Karva notation is read breadth-first: the first symbol is the root, and its children are the next symbols, level by level. Symbols left over at the end are unused (non-coding) and can become active after mutation.",
      "The search finds (x² + 1)(x + 1), which expands to the hidden x³ + x² + x + 1. Different trees can express the same function.",
    ],
    complexity: { time: "O(G · N · L · m) for gene length L and m data points", space: "O(N · L)" },
    mistakes: [
      "Allowing functions in the tail, which can leave a tree without enough leaves.",
      "Reading the K-expression depth-first instead of breadth-first.",
      "Forgetting that part of a gene may be non-coding, and assuming every symbol is used.",
      "Letting transposition change the root position (IS elements must not be inserted at the root).",
    ],
    viva: [
      {
        question: "What is symbolic regression?",
        answer: "Finding the form of a formula, not just its coefficients, that fits the data.",
      },
    ],
  },
];
