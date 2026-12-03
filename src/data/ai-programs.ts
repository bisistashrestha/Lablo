import type { LabProgram } from "./labs";
import { ticTacToeProgram } from "./tic-tac-toe-program";

const puzzleHelpers = `import heapq

def neighbors(state):
    """Yield legal blank moves in a fixed, repeatable order."""
    blank = state.index(0)
    row, col = divmod(blank, 3)
    moves = (("Right", 0, 1), ("Down", 1, 0), ("Left", 0, -1), ("Up", -1, 0))
    for name, dr, dc in moves:
        new_row, new_col = row + dr, col + dc
        if 0 <= new_row < 3 and 0 <= new_col < 3:
            other = new_row * 3 + new_col
            board = list(state)
            board[blank], board[other] = board[other], board[blank]
            yield name, tuple(board)

def show(state):
    for start in (0, 3, 6):
        print(" ".join("_" if tile == 0 else str(tile) for tile in state[start:start + 3]))`;

export const aiPrograms: LabProgram[] = [
  ticTacToeProgram,
  {
    slug: "vacuum-cleaner-agent", title: "Vacuum Cleaner Agent for the Two-Room World", subject: "ai", number: "02", difficulty: "Warm-up", time: "20 min", summary: "Use a simple reflex rule to choose an action from the vacuum's current location and percept.",
    problem: "The agent receives its current location (A or B) and the status of that room (Clean or Dirty). If the room is dirty, pick up the dirt. Otherwise, move to the other room.",
    pseudocode: `Function REFLEX-VACUUM-AGENT([location, status]) returns an action

    If status = Dirty then
        return Pick the Dirt
    else if location = A then
        return Right
    else if location = B then
        return Left`,
    language: "Python", code: `def reflex_vacuum_agent(location, status):\n    if status == "Dirty":\n        return "Pick the Dirt"\n    if location == "A":\n        return "Right"\n    if location == "B":\n        return "Left"\n    raise ValueError("Location must be A or B")\n\nexamples = [("A", "Dirty"), ("A", "Clean"), ("B", "Clean")]\nfor location, status in examples:\n    action = reflex_vacuum_agent(location, status)\n    print(f"{location}, {status} -> {action}")`,
    input: "(location, status): (A, Dirty), (A, Clean), (B, Clean)", output: "A, Dirty -> Pick the Dirt\nA, Clean -> Right\nB, Clean -> Left",
    explanation: ["The agent uses only the current percept: its location and the status of that room. It does not need a stored plan or a model of the whole world.", "A dirty status takes priority, so the agent returns Pick the Dirt wherever it is.", "When the current room is clean, the location decides the movement: from A go Right; from B go Left."],
    complexity: { time: "O(1) per percept", space: "O(1)" },
    mistakes: ["Checking location before status, which can make the agent leave a dirty room.", "Reversing the movement actions for A and B.", "Treating the agent's current percept as if it contains both rooms' statuses."],
    viva: [{ question: "Why is this called a reflex agent?", answer: "It chooses an action directly from the current percept using condition-action rules." }, { question: "What does the agent do when status is Dirty?", answer: "It returns Pick the Dirt, regardless of whether it is in room A or B." }, { question: "Does the agent need memory for this rule?", answer: "No. This rule uses only the current location and status percept." }, { question: "What is the percept in this example?", answer: "The pair containing the current location and the current room's status." }, { question: "What action is returned in room A when it is clean?", answer: "Right, so the agent moves toward room B." }, { question: "What action is returned in room B when it is clean?", answer: "Left, so the agent moves toward room A." }, { question: "What is a condition-action rule?", answer: "A rule that maps a condition in the current percept directly to an action." }]
  },
  {
    slug: "eight-puzzle-dfs", title: "8-Puzzle using Depth-First Search", subject: "ai", number: "03", difficulty: "Challenge", time: "30 min", summary: "Search the 8-puzzle state space by following one branch deeply before backtracking.",
    problem: "Use Depth-First Search to move from the supplied initial 8-puzzle state to the goal state. The blank is represented by 0; only a tile adjacent to the blank may move.",
    pseudocode: `DFS(start, goal)
    stack = [start]
    parent[start] = none

    while stack is not empty:
        state = pop(stack)
        if state = goal: return reconstruct_path(parent, state)
        for each legal successor in reverse visit order:
            if successor has not been visited:
                record parent and move
                push successor
    return failure`,
    language: "Python", code: `${puzzleHelpers}\n\nSTART = (1, 2, 3, 0, 4, 6, 7, 5, 8)\nGOAL = (1, 2, 3, 4, 5, 6, 7, 8, 0)\n\ndef depth_first_search(start, goal):\n    stack = [start]\n    parent = {start: None}\n    move_used = {}\n\n    while stack:\n        state = stack.pop()\n        if state == goal:\n            path = []\n            while parent[state] is not None:\n                path.append(move_used[state])\n                state = parent[state]\n            return list(reversed(path))\n\n        # Reverse the push order so Right is explored first.\n        for move, next_state in reversed(list(neighbors(state))):\n            if next_state not in parent:\n                parent[next_state] = state\n                move_used[next_state] = move\n                stack.append(next_state)\n    return None\n\npath = depth_first_search(START, GOAL)\nprint("Goal reached:", path is not None)\nprint("Final board:")\nshow(GOAL)`,
    input: "Initial state:\n1 2 3\n0 4 6\n7 5 8\n\nGoal state:\n1 2 3\n4 5 6\n7 8 0", output: "Goal reached: True\nFinal board:\n1 2 3\n4 5 6\n7 8 _", explanation: ["Encode each board as a tuple so states can be stored in a set or dictionary.", "Generate each legal blank move and use a stack; the most recently pushed state is explored first.", "Keep a parent for each discovered state to avoid revisiting cycles and reconstruct the path once the goal is found. DFS is complete here because the reachable state graph is finite."],
    complexity: { time: "O(V + E) with visited-state graph search", space: "O(V) states" },
    mistakes: ["Using a queue instead of a stack, which changes the search to BFS.", "Failing to mark discovered states, which allows cycles to repeat forever.", "Expecting DFS to return a shortest solution; it does not guarantee one."],
    viva: [{ question: "Is DFS optimal for the 8-puzzle?", answer: "No. It can return a longer path even when a shorter one exists." }, { question: "Why is a visited-state set important?", answer: "Puzzle moves are reversible, so without visited tracking the search can loop between states." }, { question: "What is the role of the parent map?", answer: "It records how each state was reached so the solution path can be rebuilt at the goal." }, { question: "Which data structure controls DFS exploration?", answer: "A stack. The most recently pushed state is expanded next." }, { question: "Does the move order affect the DFS result?", answer: "Yes. It can change which path is found first, though it does not make DFS optimal." }, { question: "Why is this implementation finite?", answer: "It records discovered states and the reachable 8-puzzle state graph is finite." }, { question: "What is the space complexity of graph-search DFS?", answer: "O(V) in the worst case because the visited states and parent records may store the graph's discovered states." }]
  },
  {
    slug: "eight-puzzle-iterative-deepening", title: "8-Puzzle using Iterative Deepening Search", subject: "ai", number: "04", difficulty: "Core concept", time: "30 min", summary: "Combine depth-first memory use with the shallow-solution behavior of breadth-first search.",
    problem: "Solve the supplied 8-puzzle with Iterative Deepening Search (IDS). Run depth-limited DFS with limits 0, 1, 2, and so on until the goal is found.",
    pseudocode: `ITERATIVE-DEEPENING(start, goal)
    for limit = 0, 1, 2, ...:
        result = DEPTH-LIMITED-SEARCH(start, goal, limit)
        if result is not cutoff:
            return result

DEPTH-LIMITED-SEARCH(state, goal, remaining)
    if state = goal: return empty path
    if remaining = 0: return cutoff
    for each legal successor:
        search successor with remaining - 1
        if a path is found: return move + path
    return cutoff`,
    language: "Python", code: `${puzzleHelpers}\n\nSTART = (1, 2, 3, 0, 4, 6, 7, 5, 8)\nGOAL = (1, 2, 3, 4, 5, 6, 7, 8, 0)\n\ndef depth_limited(state, goal, limit, path_states):\n    if state == goal:\n        return []\n    if limit == 0:\n        return None\n\n    for move, next_state in neighbors(state):\n        if next_state not in path_states:\n            result = depth_limited(next_state, goal, limit - 1, path_states | {next_state})\n            if result is not None:\n                return [move] + result\n    return None\n\ndef iterative_deepening(start, goal, maximum_depth=31):\n    for limit in range(maximum_depth + 1):\n        result = depth_limited(start, goal, limit, {start})\n        if result is not None:\n            return limit, result\n    return None, None\n\ndepth, path = iterative_deepening(START, GOAL)\nprint("Solution depth:", depth)\nprint("Moves:", ", ".join(path))\nprint("Final board:")\nshow(GOAL)`,
    input: "Initial state:\n1 2 3\n0 4 6\n7 5 8\n\nGoal state:\n1 2 3\n4 5 6\n7 8 0", output: "Solution depth: 3\nMoves: Right, Down, Right\nFinal board:\n1 2 3\n4 5 6\n7 8 _", explanation: ["Depth limit 0 checks only the initial state. Each next iteration permits one additional move.", "A path-state set prevents the depth-limited search from immediately reversing moves and cycling.", "For this example, the first solution is three moves deep. IDS finds a shallow solution without storing the entire breadth-first frontier."],
    complexity: { time: "O(b^d)", space: "O(d) recursion depth" },
    mistakes: ["Using a global visited set across depth limits, which can block a state from being revisited with more remaining depth.", "Stopping at an arbitrary low maximum depth without reporting that no solution was found.", "Mixing up cutoff (not deep enough yet) with failure (no solution exists)."],
    viva: [{ question: "Why is IDS useful when solution depth is unknown?", answer: "It increases the depth limit gradually and finds the shallowest solution while using DFS-like memory." }, { question: "Does IDS repeat work?", answer: "Yes. The upper levels are searched again at each new limit." }, { question: "What is the difference between IDS and ordinary DFS?", answer: "IDS imposes a depth limit and raises it systematically instead of following one branch without a bound." }, { question: "Why does IDS find the shallowest solution here?", answer: "It checks all paths of depth 0, then 1, then 2, and so on, so the first solution found has minimum depth when step costs are equal." }, { question: "What does a cutoff mean?", answer: "The search reached its current depth limit; it should try again with a larger limit." }, { question: "Why not keep a global visited set across iterations?", answer: "A state reached at a shallow limit might need to be revisited later with more remaining depth." }, { question: "What is IDS's memory advantage?", answer: "It stores a depth-first path rather than the full breadth-first frontier, using O(d) search depth." }]
  },
  {
    slug: "eight-puzzle-a-star", title: "8-Puzzle using A* Search", subject: "ai", number: "05", difficulty: "Core concept", time: "35 min", summary: "Compare misplaced-tile and Manhattan-distance heuristics on the same 8-puzzle.",
    problem: "Find a least-cost path for the supplied initial and goal boards using A*. Run the search twice: once with the number of misplaced tiles and once with Manhattan distance. In both cases f(n) = g(n) + h(n).",
    pseudocode: `A-STAR(start, goal, h)
    frontier = priority queue ordered by g + h
    cost[start] = 0
    while frontier is not empty:
        state = remove state with smallest priority
        if state = goal: return reconstructed path
        for each legal successor:
            new_cost = cost[state] + 1
            if successor is new or new_cost is lower:
                record cost, parent and move
                add successor with priority new_cost + h(successor)
    return failure`,
    language: "Python", code: `${puzzleHelpers}\n\nSTART = (2, 8, 3, 1, 6, 4, 7, 0, 5)\nGOAL = (1, 2, 3, 8, 0, 4, 7, 6, 5)\n\ndef misplaced(state, goal):\n    return sum(tile != 0 and tile != goal[i] for i, tile in enumerate(state))\n\ndef manhattan(state, goal):\n    goal_position = {tile: i for i, tile in enumerate(goal)}\n    total = 0\n    for i, tile in enumerate(state):\n        if tile != 0:\n            target = goal_position[tile]\n            row, col = divmod(i, 3)\n            target_row, target_col = divmod(target, 3)\n            total += abs(row - target_row) + abs(col - target_col)\n    return total\n\ndef a_star(start, goal, heuristic):\n    frontier = [(heuristic(start, goal), 0, start)]\n    cost = {start: 0}\n    parent, move_used = {}, {}\n\n    while frontier:\n        _, distance, state = heapq.heappop(frontier)\n        if distance != cost[state]:\n            continue\n        if state == goal:\n            path = []\n            while state != start:\n                path.append(move_used[state])\n                state = parent[state]\n            return list(reversed(path))\n\n        for move, next_state in neighbors(state):\n            new_cost = distance + 1\n            if new_cost < cost.get(next_state, float("inf")):\n                cost[next_state] = new_cost\n                parent[next_state] = state\n                move_used[next_state] = move\n                priority = new_cost + heuristic(next_state, goal)\n                heapq.heappush(frontier, (priority, new_cost, next_state))\n    return None\n\nfor name, heuristic in (("Misplaced tiles", misplaced), ("Manhattan distance", manhattan)):\n    path = a_star(START, GOAL, heuristic)\n    print(f"{name}: goal reached = {path is not None}")\n    show(GOAL)\n    print()`,
    input: "Initial state:\n2 8 3\n1 6 4\n7 0 5\n\nGoal state:\n1 2 3\n8 0 4\n7 6 5", output: "Misplaced tiles: goal reached = True\n1 2 3\n8 _ 4\n7 6 5\n\nManhattan distance: goal reached = True\n1 2 3\n8 _ 4\n7 6 5", explanation: ["A* stores the best known path cost g(n) and estimates the remaining cost with h(n).", "The misplaced-tile heuristic counts numbered tiles outside their goal cells. Manhattan distance sums each tile's horizontal and vertical grid distance.", "Both heuristics are admissible for this puzzle, so A* finds a least-move solution. Manhattan distance is usually more informed because it measures how far tiles are displaced."],
    complexity: { time: "Exponential in solution depth in the worst case", space: "O(number of discovered states)" },
    mistakes: ["Including the blank in heuristic counts.", "Using a heuristic that overestimates the remaining cost and then claiming the result is optimal.", "Failing to ignore stale priority-queue entries after a better path to a state is found."],
    viva: [{ question: "What does g(n) represent?", answer: "The exact path cost from the initial state to the current state." }, { question: "What does h(n) represent?", answer: "An estimate of the remaining cost from the current state to the goal." }, { question: "Why is Manhattan distance admissible for the 8-puzzle?", answer: "A tile must move at least the sum of its row and column offsets, and it cannot move more than one grid step per move." }, { question: "What is the evaluation function used by A*?", answer: "f(n) = g(n) + h(n), combining cost so far with estimated cost to the goal." }, { question: "Why is the blank excluded from both heuristics?", answer: "The blank is not a numbered tile whose placement contributes to the puzzle's goal cost." }, { question: "Which heuristic is more informed for this example?", answer: "Manhattan distance usually gives a stronger estimate because it counts how many grid steps each numbered tile is away." }, { question: "What property does an admissible heuristic have?", answer: "It never overestimates the true remaining cost, which lets A* preserve optimality under the usual conditions." }]
  },
  {
    slug: "four-queens-hill-climbing", title: "4-Queens using Hill Climbing", subject: "ai", number: "06", difficulty: "Core concept", time: "30 min", summary: "Reduce attacking queen pairs by moving to the best neighboring board.",
    problem: "Represent one queen per column by its row index. Start from (3, 1, 2, 0). A neighbor swaps the rows of two queens. Minimize the number of attacking pairs; when costs tie, choose the pair with the smallest column indices.",
    pseudocode: `HILL-CLIMB(initial)
    current = initial
    repeat:
        generate every neighbor by swapping two queen rows
        choose the neighbor with the fewest attacking pairs
        break ties by the smallest column pair
        if neighbor cost >= current cost: return current
        current = neighbor`,
    language: "Python", code: `from itertools import combinations\n\ndef conflicts(state):\n    total = 0\n    for c1, c2 in combinations(range(len(state)), 2):\n        same_row = state[c1] == state[c2]\n        same_diagonal = abs(state[c1] - state[c2]) == abs(c1 - c2)\n        total += same_row or same_diagonal\n    return total\n\ndef best_neighbor(state):\n    options = []\n    for c1, c2 in combinations(range(len(state)), 2):\n        candidate = list(state)\n        candidate[c1], candidate[c2] = candidate[c2], candidate[c1]\n        options.append((conflicts(candidate), c1, c2, tuple(candidate)))\n    score, c1, c2, candidate = min(options)\n    if score >= conflicts(state):\n        return state, None\n    return candidate, (c1, c2)\n\ndef show_board(state):\n    for row in range(len(state)):\n        print(" ".join("Q" if queen_row == row else "." for queen_row in state))\n\nstate = (3, 1, 2, 0)\nprint(f"Start {state}: {conflicts(state)} conflicts")\nwhile True:\n    next_state, pair = best_neighbor(state)\n    if pair is None:\n        break\n    state = next_state\n    print(f"Swap columns {pair[0] + 1} and {pair[1] + 1}: {state}, {conflicts(state)} conflicts")\nprint("Solution found:")\nshow_board(state)`,
    input: "Initial row positions by column: (3, 1, 2, 0)\nRows and columns are zero-indexed in the tuple.", output: "Start (3, 1, 2, 0): 2 conflicts\nSwap columns 1 and 2: (1, 3, 2, 0), 1 conflicts\nSwap columns 3 and 4: (1, 3, 0, 2), 0 conflicts\nSolution found:\n. . Q .\nQ . . .\n. . . Q\n. Q . .", explanation: ["The tuple stores a queen's row for each column, so every column contains exactly one queen.", "The cost counts pairs sharing a row or diagonal. For each neighbor, swap two rows and recompute the cost.", "Choose the lowest-cost neighbor and apply the specified tie-break. The cost falls from 2 to 1 to 0, where the goal has no attacking pairs."],
    complexity: { time: "O(n^3) per hill-climbing step", space: "O(n^2) candidate states" },
    mistakes: ["Counting a queen as attacking itself.", "Forgetting diagonal attacks: the row difference must equal the column difference.", "Moving to an equal-cost neighbor and cycling instead of stopping at a local minimum."],
    viva: [{ question: "What is the evaluation function here?", answer: "The number of pairs of queens that attack each other." }, { question: "Does hill climbing always find a solution?", answer: "No. It can stop at a local minimum or plateau where no improving neighbor exists." }, { question: "What is a neighbor in this representation?", answer: "A board made by swapping the row positions of two queens while keeping one queen per column." }, { question: "Why is there one queen in each column?", answer: "The state stores exactly one row position for every column." }, { question: "What does a cost of zero mean?", answer: "No pair of queens attacks each other, so the arrangement is a valid solution." }, { question: "Why can this hill-climbing search get stuck?", answer: "It accepts only strictly improving moves, so it stops if every neighbor is equal or worse even when the state is not a solution." }, { question: "Why does the program specify a tie-break rule?", answer: "It makes the selected neighbor deterministic when multiple swaps have the same cost." }]
  },
  {
    slug: "eight-queens-simulated-annealing", title: "8-Queens using Simulated Annealing", subject: "ai", number: "07", difficulty: "Challenge", time: "35 min", summary: "Use a cooling schedule to accept some uphill moves and escape local minima.",
    problem: "Place eight queens on an 8 × 8 board so that no two attack each other. Represent a state as one row position per column, use the number of attacking pairs as cost, and apply simulated annealing with a random-swap neighborhood.",
    pseudocode: `SIMULATED-ANNEALING(initial)
    current = initial
    temperature = high positive value
    while temperature > minimum:
        next = random neighbor of current
        delta = cost(current) - cost(next)
        if delta > 0:
            current = next
        else with probability exp(delta / temperature):
            current = next
        reduce temperature
    return current`,
    language: "Python", code: `import math\nimport random\nfrom itertools import combinations\n\ndef conflicts(state):\n    return sum(abs(state[a] - state[b]) == b - a\n               for a, b in combinations(range(len(state)), 2))\n\ndef anneal(rng, restarts=40):\n    best = None\n    for _ in range(restarts):\n        current = rng.sample(range(8), 8)\n        temperature = 8.0\n        while temperature > 0.05:\n            for _ in range(40):\n                a, b = rng.sample(range(8), 2)\n                candidate = current.copy()\n                candidate[a], candidate[b] = candidate[b], candidate[a]\n                delta = conflicts(current) - conflicts(candidate)\n                if delta > 0 or rng.random() < math.exp(delta / temperature):\n                    current = candidate\n                if best is None or conflicts(current) < conflicts(best):\n                    best = current.copy()\n                if conflicts(best) == 0:\n                    return best\n            temperature *= 0.95\n    return best\n\ndef show_board(state):\n    for row in range(8):\n        print(" ".join("Q" if queen_row == row else "." for queen_row in state))\n\nrng = random.Random(7)\nsolution = anneal(rng)\nprint("Conflicts:", conflicts(solution))\nshow_board(solution)`,
    input: "Board size: 8 × 8\nOne queen per column; initial arrangement is generated with random seed 7.", output: "Conflicts: 0\n. . . . Q . . .\n. Q . . . . . .\n. . . . . Q . .\nQ . . . . . . .\n. . . . . . Q .\n. . . Q . . . .\n. . . . . . . Q\n. . Q . . . . .", explanation: ["Each state is a permutation of rows, which guarantees one queen in every row and column.", "The cost is the number of diagonal-conflicting pairs. Swapping two columns creates a neighboring state.", "Always accept an improvement. For a worse state, accept it with probability exp(-increase / temperature); cooling makes such moves less likely over time. The fixed random seed makes this example reproducible."],
    complexity: { time: "O(r · s · n^2)", space: "O(n) state storage" },
    mistakes: ["Using the wrong sign for the cost change, which can make bad moves more likely as the temperature falls.", "Cooling too quickly, leaving the search trapped in a local minimum.", "Assuming simulated annealing always finds the global optimum; it is a probabilistic search method."],
    viva: [{ question: "Why can simulated annealing accept a worse state?", answer: "Early in the search, that chance helps escape local minima and explore other regions." }, { question: "What does the temperature control?", answer: "The probability of accepting a worse move. Higher temperature means more exploration." }, { question: "What is the neighborhood used in this program?", answer: "A state formed by swapping the row positions of two queens." }, { question: "What is the acceptance probability for a worse move?", answer: "With this cost convention, it is exp((current cost - next cost) / temperature)." }, { question: "How does cooling affect the search?", answer: "As temperature falls, accepting a worse move becomes less likely, shifting the search from exploration toward refinement." }, { question: "Why use a random seed in the example?", answer: "It makes the pseudorandom choices repeatable so the demonstrated output can be reproduced." }, { question: "Does simulated annealing guarantee a solution in this implementation?", answer: "No. It is probabilistic, even though this example uses restarts and finds a zero-conflict board with its fixed seed." }]
  },
  {
    slug: "propositional-entailment-truth-table", title: "Propositional Entailment by Truth-Table Enumeration", subject: "ai", number: "08", difficulty: "Core concept", time: "30 min", summary: "Enumerate every model and check whether the knowledge base makes each query true.",
    problem: "For KB = (Q → P) ∧ (P → ¬Q) ∧ (Q ∨ R), enumerate all truth assignments. Determine whether KB entails R, R → P, and Q → R.",
    pseudocode: `TT-ENTAILS(KB, query)
    symbols = all proposition symbols in KB and query
    for every truth assignment model over symbols:
        if KB is true in model and query is false in model:
            return false
    return true`,
    language: "Python", code: `from itertools import product\n\ndef implies(left, right):\n    return (not left) or right\n\ndef knowledge_base(model):\n    p, q, r = model["P"], model["Q"], model["R"]\n    return implies(q, p) and implies(p, not q) and (q or r)\n\ndef entails(query):\n    symbols = ("P", "Q", "R")\n    for values in product((False, True), repeat=len(symbols)):\n        model = dict(zip(symbols, values))\n        if knowledge_base(model) and not query(model):\n            return False\n    return True\n\nprint("P Q R | KB")\nfor p, q, r in product((False, True), repeat=3):\n    model = {"P": p, "Q": q, "R": r}\n    bits = lambda value: "T" if value else "F"\n    print(bits(p), bits(q), bits(r), "|", bits(knowledge_base(model)))\n\nprint("KB entails R:", entails(lambda m: m["R"]))\nprint("KB entails (R -> P):", entails(lambda m: implies(m["R"], m["P"])))\nprint("KB entails (Q -> R):", entails(lambda m: implies(m["Q"], m["R"])))`,
    input: "KB: Q → P, P → ¬Q, Q ∨ R\nQueries: R; R → P; Q → R", output: "P Q R | KB\nF F F | F\nF F T | T\nF T F | F\nF T T | F\nT F F | F\nT F T | T\nT T F | F\nT T T | F\nKB entails R: True\nKB entails (R -> P): False\nKB entails (Q -> R): True", explanation: ["List the symbols P, Q, and R; three symbols create 2³ = 8 possible models.", "Evaluate each implication with the rule that A → B is false only when A is true and B is false. Keep only the models where every KB sentence is true.", "Entailment holds when the query is true in every KB model. Here the two KB models both make R true and Q false; R → P fails in the model where P is false."],
    complexity: { time: "O(2^n · |KB|)", space: "O(n) per model" },
    mistakes: ["Treating implication as a biconditional.", "Checking only one satisfying model rather than all satisfying models.", "Declaring entailment true when the KB has no models; this example has two, so that vacuous case does not arise."],
    viva: [{ question: "What does KB ⊨ α mean?", answer: "Every model that satisfies KB also satisfies α." }, { question: "When is an implication false?", answer: "Only when its antecedent is true and its consequent is false." }, { question: "Why does truth-table entailment become expensive?", answer: "The number of models doubles with each additional proposition symbol." }, { question: "What is a model in propositional logic?", answer: "An assignment of true or false to every proposition symbol." }, { question: "How can you disprove entailment?", answer: "Find one model that makes the KB true and the query false; that is a countermodel." }, { question: "What is a satisfying model of a knowledge base?", answer: "A truth assignment under which every sentence in the knowledge base is true." }, { question: "What does it mean if no model satisfies the KB?", answer: "The KB is inconsistent. Under the formal definition, it entails every sentence vacuously, so consistency should be checked too." }]
  },
  {
    slug: "first-order-unification", title: "Unification in First-Order Logic", subject: "ai", number: "09", difficulty: "Core concept", time: "30 min", summary: "Find a substitution that makes two predicate expressions identical.",
    problem: "Unify Eats(x, Apple) with Eats(Riya, y). Return the most general substitution, and fail if predicate names or arities differ or if a variable occurs inside its own replacement term.",
    pseudocode: `UNIFY(x, y, substitutions)
    apply existing substitutions to x and y
    if x = y: return substitutions
    if x is a variable:
        fail if x occurs in y; otherwise bind x to y
    if y is a variable:
        fail if y occurs in x; otherwise bind y to x
    if both are compound terms with same name and arity:
        unify their corresponding arguments in order
    otherwise return failure`,
    language: "Python", code: `def is_variable(term):\n    return isinstance(term, str) and term.startswith("?")\n\ndef apply(term, substitutions):\n    while is_variable(term) and term in substitutions:\n        term = substitutions[term]\n    if isinstance(term, tuple):\n        return tuple(apply(part, substitutions) for part in term)\n    return term\n\ndef occurs(variable, term, substitutions):\n    term = apply(term, substitutions)\n    if variable == term:\n        return True\n    return isinstance(term, tuple) and any(\n        occurs(variable, part, substitutions) for part in term\n    )\n\ndef unify(left, right, substitutions=None):\n    substitutions = {} if substitutions is None else dict(substitutions)\n    left = apply(left, substitutions)\n    right = apply(right, substitutions)\n\n    if left == right:\n        return substitutions\n    if is_variable(left):\n        if occurs(left, right, substitutions): return None\n        substitutions[left] = right\n        return substitutions\n    if is_variable(right):\n        if occurs(right, left, substitutions): return None\n        substitutions[right] = left\n        return substitutions\n    if isinstance(left, tuple) and isinstance(right, tuple) and len(left) == len(right):\n        for a, b in zip(left, right):\n            substitutions = unify(a, b, substitutions)\n            if substitutions is None: return None\n        return substitutions\n    return None\n\nfirst = ("Eats", "?x", "Apple")\nsecond = ("Eats", "Riya", "?y")\nanswer = unify(first, second)\nif answer is None:\n    print("Unification failed")\nelse:\n    for variable, value in sorted(answer.items()):\n        print(f"{variable[1:]} = {value}")`,
    input: "Eats(?x, Apple)\nEats(Riya, ?y)", output: "x = Riya\ny = Apple", explanation: ["The predicate name Eats and the number of arguments match, so compare arguments position by position.", "Unifying ?x with Riya binds x to Riya. Unifying Apple with ?y binds y to Apple.", "Apply both substitutions: each expression becomes Eats(Riya, Apple), so the expressions unify."],
    complexity: { time: "O(t) for t term nodes", space: "O(t) substitutions and recursion" },
    mistakes: ["Forgetting the occurs check, which prevents cyclic substitutions such as ?x = f(?x).", "Trying to unify predicates with different names or different numbers of arguments.", "Returning a binding without applying earlier substitutions to it."],
    viva: [{ question: "What is a unifier?", answer: "A substitution that makes two logical expressions identical." }, { question: "What is the most general unifier?", answer: "A unifier that makes only the substitutions necessary, leaving other variables unconstrained." }, { question: "Why is the occurs check needed?", answer: "It prevents a variable from being replaced by a term that contains that same variable." }, { question: "What is a substitution?", answer: "A mapping from variables to terms, such as ?x to Riya." }, { question: "Why must predicate names match?", answer: "Different predicates describe different relations, so Eats(...) cannot be made identical to Likes(...)." }, { question: "Why must arity match?", answer: "A predicate with a different number of arguments has a different structure and cannot unify." }, { question: "What does it mean for a unifier to be most general?", answer: "It makes the expressions identical while imposing no extra bindings beyond those required." }]
  },
  {
    slug: "forward-chaining-crime-knowledge-base", title: "Forward Chaining for the Crime Knowledge Base", subject: "ai", number: "10", difficulty: "Challenge", time: "35 min", summary: "Apply first-order Horn rules repeatedly until the knowledge base proves Robert is criminal.",
    problem: "Represent the BMSCE reference scenario: it is a crime for an American to sell a weapon to a hostile country; A is hostile; A owns missile M1; missiles are weapons; Robert is American and sold M1 to A. Use forward chaining to prove Criminal(Robert).",
    pseudocode: `FORWARD-CHAIN(facts, rules, query)
    repeat:
        new = empty set
        for each rule:
            find substitutions that match every premise to known facts
            add each substituted conclusion to new
        add new facts to the knowledge base
    until new is empty
    return whether query is now a fact`,
    language: "Python", code: `def is_variable(term):\n    return isinstance(term, str) and term.startswith("?")\n\ndef unify(pattern, fact, bindings):\n    if is_variable(pattern):\n        if pattern in bindings:\n            return bindings if bindings[pattern] == fact else None\n        result = dict(bindings)\n        result[pattern] = fact\n        return result\n    if isinstance(pattern, tuple) and isinstance(fact, tuple):\n        if len(pattern) != len(fact) or pattern[0] != fact[0]: return None\n        result = dict(bindings)\n        for a, b in zip(pattern[1:], fact[1:]):\n            result = unify(a, b, result)\n            if result is None: return None\n        return result\n    return bindings if pattern == fact else None\n\ndef match_all(premises, facts, bindings):\n    if not premises:\n        yield bindings\n        return\n    for fact in facts:\n        result = unify(premises[0], fact, bindings)\n        if result is not None:\n            yield from match_all(premises[1:], facts, result)\n\ndef substitute(term, bindings):\n    if is_variable(term): return bindings.get(term, term)\n    if isinstance(term, tuple):\n        return tuple(substitute(part, bindings) for part in term)\n    return term\n\ndef forward_chain(facts, rules):\n    facts = set(facts)\n    while True:\n        new = set()\n        for premises, conclusion in rules:\n            for bindings in match_all(premises, facts, {}):\n                inferred = substitute(conclusion, bindings)\n                if inferred not in facts:\n                    new.add(inferred)\n        if not new:\n            return facts\n        facts.update(new)\n\ndef show(fact):\n    return fact[0] + "(" + ", ".join(fact[1:]) + ")"\n\nfacts = {\n    ("American", "Robert"), ("Owns", "A", "M1"),\n    ("Missile", "M1"), ("Enemy", "A", "America"),\n}\nrules = [\n    ([("American", "?p"), ("Weapon", "?w"), ("Sells", "?p", "?w", "?c"),\n      ("Hostile", "?c")], ("Criminal", "?p")),\n    ([("Missile", "?w")], ("Weapon", "?w")),\n    ([("Owns", "A", "?w"), ("Missile", "?w")], ("Sells", "Robert", "?w", "A")),\n    ([("Enemy", "?c", "America")], ("Hostile", "?c")),\n]\nknown = forward_chain(facts, rules)\nfor fact in sorted(known - facts):\n    print(show(fact))\nprint("Query proved:", ("Criminal", "Robert") in known)`,
    input: "Facts: American(Robert), Owns(A, M1), Missile(M1), Enemy(A, America)\nRules: missiles are weapons; owned missiles are sold by Robert; enemies of America are hostile; selling weapons to hostile countries is criminal.", output: "Criminal(Robert)\nHostile(A)\nSells(Robert, M1, A)\nWeapon(M1)\nQuery proved: True", explanation: ["Start with the four stated facts. Each rule is a Horn clause with premises and one conclusion.", "Match every premise against known facts, consistently binding variables such as ?w to M1 and ?c to A.", "Add new conclusions and repeat. The inferred facts eventually satisfy all four premises of the crime rule, producing Criminal(Robert)."],
    complexity: { time: "O(I · R · F^k) in this simple matcher", space: "O(F + I) facts" },
    mistakes: ["Adding a conclusion when only some of its rule premises match.", "Allowing one variable to bind to different constants in different premises.", "Repeating without checking whether an inferred fact is already known."],
    viva: [{ question: "What is forward chaining?", answer: "A data-driven inference method that starts from known facts and repeatedly applies rules to derive new facts." }, { question: "What is a Horn clause?", answer: "A clause with at most one positive literal; it can be written as premises implying one conclusion." }, { question: "When does this forward-chaining process stop?", answer: "When an iteration adds no new facts." }, { question: "Why is forward chaining called data-driven?", answer: "It begins with available facts and uses them to determine which rule conclusions can be derived." }, { question: "What is a substitution in a rule match?", answer: "A consistent assignment of variables to constants or terms that makes the rule premises match known facts." }, { question: "Why are inferred facts stored in a set?", answer: "To avoid adding duplicate facts and to make the no-new-facts stopping condition clear." }, { question: "Which fact directly makes A hostile in this example?", answer: "Enemy(A, America), together with the rule that enemies of America are hostile." }]
  },
  {
    slug: "first-order-resolution-john-likes-peanuts", title: "Proving “John Likes Peanuts” by First-Order Resolution", subject: "ai", number: "11", difficulty: "Challenge", time: "35 min", summary: "Convert the relevant knowledge to clauses and resolve the negated query to contradiction.",
    problem: "Use the reference knowledge base: John likes every food; apples and vegetables are food; anything Anil eats while Anil is alive is food; Anil eats peanuts and is alive; Harry eats what Anil eats; alive implies not killed; not killed implies alive. Prove Likes(John, Peanuts) by refutation.",
    pseudocode: `RESOLUTION-PROVE(KB, query)
    convert KB to clause form
    add the negation of query
    repeat:
        resolve complementary literals from two clauses
        apply substitutions and add each new resolvent
        if the empty clause is derived: return proved
    until no new resolvents exist
    return not proved`,
    language: "Python", code: `def resolve(left, right):\n    """Ground-clause resolution: remove one complementary literal pair."""\n    for literal in left:\n        complement = literal[1:] if literal.startswith("~") else "~" + literal\n        if complement in right:\n            resolvent = (set(left) - {literal}) | (set(right) - {complement})\n            return tuple(sorted(resolvent))\n    return None\n\n# Universal clauses are instantiated for the constants used in this proof.\nnot_alive_or_not_killed = {"~Alive(Anil)", "~Killed(Anil)"}\nalive = {"Alive(Anil)"}\nnot_eats_or_killed_or_food = {\n    "~Eats(Anil,Peanuts)", "Killed(Anil)", "Food(Peanuts)"\n}\neats = {"Eats(Anil,Peanuts)"}\nnot_food_or_likes = {"~Food(Peanuts)", "Likes(John,Peanuts)"}\nnot_query = {"~Likes(John,Peanuts)"}\n\nr1 = resolve(not_alive_or_not_killed, alive)\nprint("From alive and alive-implies-not-killed:", r1)\nr2 = resolve(not_eats_or_killed_or_food, eats)\nprint("From Anil eats peanuts:", r2)\nr3 = resolve(set(r2), set(r1))\nprint("Resolve the killed literals:", r3)\nr4 = resolve(set(r3), not_food_or_likes)\nprint("From food implies John likes it:", r4)\nr5 = resolve(set(r4), not_query)\nprint("Empty clause derived:", r5 == ())\nprint("Therefore Likes(John, Peanuts) is entailed.")`,
    input: "Proof-relevant facts: Eats(Anil, Peanuts), Alive(Anil)\nRules: Alive(x) → ¬Killed(x); Eats(x, y) ∧ ¬Killed(x) → Food(y); Food(x) → Likes(John, x)\nNegated query: ¬Likes(John, Peanuts)", output: "From alive and alive-implies-not-killed: ('~Killed(Anil)',)\nFrom Anil eats peanuts: ('Food(Peanuts)', 'Killed(Anil)')\nResolve the killed literals: ('Food(Peanuts)',)\nFrom food implies John likes it: ('Likes(John,Peanuts)',)\nEmpty clause derived: True\nTherefore Likes(John, Peanuts) is entailed.", explanation: ["Convert each implication to a disjunction and instantiate universal variables for Anil and Peanuts. Add the negated query to the clauses.", "Resolve Alive(Anil) with ¬Alive(Anil) ∨ ¬Killed(Anil), then combine Anil's eating fact with the food rule to derive Food(Peanuts).", "Resolve Food(Peanuts) with ¬Food(Peanuts) ∨ Likes(John,Peanuts), then resolve with the negated query. The empty clause proves the claim. The Apple, vegetable and Harry clauses are valid KB premises but are not needed in this proof chain."],
    complexity: { time: "Exponential in the number of clauses in the worst case", space: "O(number of generated clauses)" },
    mistakes: ["Forgetting to negate the query before beginning a refutation proof.", "Resolving literals with the same sign instead of complementary signs.", "Calling this small ground-clause demonstration a complete first-order resolution engine; general FOL resolution also needs variable standardization and unification."],
    viva: [{ question: "How does proof by refutation establish a conclusion?", answer: "Add the negation of the conclusion to the premises and derive a contradiction, represented by the empty clause." }, { question: "What is a resolvent?", answer: "The clause formed by removing a pair of complementary literals from two clauses and combining the remaining literals." }, { question: "Why is unification needed in first-order resolution?", answer: "It finds substitutions that make complementary predicates match even when their arguments contain variables." }, { question: "Why do we add the negated query?", answer: "The proof tries to show that the premises together with the negated claim are inconsistent." }, { question: "What does the empty clause represent?", answer: "A contradiction: no literal remains that could make the clause true." }, { question: "What is clause form?", answer: "A knowledge-base representation as a conjunction of clauses, where each clause is a disjunction of literals." }, { question: "Is this sample a general first-order resolution engine?", answer: "No. It demonstrates the proof chain with ground clauses; a general engine must also standardize variables apart and unify literals." }]
  },
  {
    slug: "alpha-beta-pruning", title: "Alpha-Beta Pruning for the Minimax Game Tree", subject: "ai", number: "12", difficulty: "Core concept", time: "30 min", summary: "Compute the minimax value while skipping branches that cannot change the final decision.",
    problem: "Evaluate the supplied game tree with a MAX root, alternating MIN and MAX levels, and left-to-right traversal. Leaf utilities from left to right are 10, 9, 14, 18, 5, 4, 50, 3. Report the root value, selected first branch, and pruned leaves.",
    pseudocode: `MAX-VALUE(node, alpha, beta)
    value = -infinity
    for child from left to right:
        value = max(value, MIN-VALUE(child, alpha, beta))
        alpha = max(alpha, value)
        if alpha >= beta: prune remaining children
    return value

MIN-VALUE(node, alpha, beta)
    value = +infinity
    for child from left to right:
        value = min(value, MAX-VALUE(child, alpha, beta))
        beta = min(beta, value)
        if beta <= alpha: prune remaining children
    return value`,
    language: "Python", code: `def leaf_values(node):\n    if isinstance(node, int): return [node]\n    return [value for child in node for value in leaf_values(child)]\n\ndef alpha_beta(node, maximizing, alpha, beta, pruned):\n    if isinstance(node, int):\n        return node, []\n\n    best = float("-inf") if maximizing else float("inf")\n    best_path = []\n    for index, child in enumerate(node):\n        value, path = alpha_beta(child, not maximizing, alpha, beta, pruned)\n        better = value > best if maximizing else value < best\n        if better:\n            best, best_path = value, [index] + path\n\n        if maximizing:\n            alpha = max(alpha, best)\n            cutoff = alpha >= beta\n        else:\n            beta = min(beta, best)\n            cutoff = beta <= alpha\n\n        if cutoff:\n            for skipped in node[index + 1:]:\n                pruned.extend(leaf_values(skipped))\n            break\n    return best, best_path\n\ndef branch_name(index):\n    return "left" if index == 0 else "right"\n\ntree = (((10, 9), (14, 18)), ((5, 4), (50, 3)))\npruned = []\nvalue, path = alpha_beta(tree, True, float("-inf"), float("inf"), pruned)\nprint("Root value:", value)\nprint("Best first branch:", branch_name(path[0]))\nprint("Pruned leaves:", pruned)`,
    input: "Tree levels: MAX → MIN → MAX\nLeaf utilities, left to right: 10, 9, 14, 18, 5, 4, 50, 3", output: "Root value: 10\nBest first branch: left\nPruned leaves: [18, 50, 3]", explanation: ["Evaluate the left subtree first. Its first MAX node returns 10; at the next MAX node, 14 is already above the MIN node's bound of 10, so leaf 18 is pruned. The left MIN node still returns 10, giving the root MAX α = 10.", "In the right subtree, the first MAX node returns 5. The right MIN node now has β = 5, which is no better for the root than its current α = 10.", "Since β ≤ α, the remaining right branch cannot affect the root decision. Prune leaves 50 and 3 as well; the root value stays 10 and its best branch is left."],
    complexity: { time: "Best case O(b^(d/2)); worst case O(b^d)", space: "O(d) with depth-first traversal" },
    mistakes: ["Using the wrong cutoff condition: MAX cuts when α ≥ β; MIN cuts when β ≤ α.", "Updating α at a MIN node or β at a MAX node.", "Changing leaf traversal order without updating the expected pruned branch."],
    viva: [{ question: "What does α represent?", answer: "The best value MAX can guarantee along the path explored so far." }, { question: "What does β represent?", answer: "The best value MIN can guarantee along the path explored so far." }, { question: "Does alpha-beta pruning change the minimax result?", answer: "No. It skips branches that cannot influence the result, so the selected move remains the same." }, { question: "When does a MAX node prune the rest of its children?", answer: "When α is greater than or equal to β." }, { question: "When does a MIN node prune the rest of its children?", answer: "When β is less than or equal to α." }, { question: "Why does leaf order affect pruning?", answer: "Good moves found early tighten the bounds sooner, allowing more branches to be skipped." }, { question: "What is the best-case time improvement for alpha-beta?", answer: "With ideal move ordering, it can reduce the effective search from O(b^d) to about O(b^(d/2))." }]
  },
];
