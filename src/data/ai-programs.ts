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
    slug: "vacuum-cleaner-agent",
    title: "Vacuum Cleaner Agent for the Two-Room World",
    seoTitle: "Two-Room Vacuum Cleaner Agent",
    subject: "ai",
    number: "02",
    difficulty: "Warm-up",
    time: "20 min",
    summary:
      "Use a simple reflex rule to choose an action from the vacuum's current location and percept.",
    problem:
      "The agent receives its current location (A or B) and the status of that room (Clean or Dirty). If the room is dirty, pick up the dirt. Otherwise, move to the other room.",
    pseudocode: `Function REFLEX-VACUUM-AGENT([location, status]) returns an action
    validate location ∈ {A, B} and status ∈ {Clean, Dirty}
    If status = Dirty then
        return Pick the Dirt
    else if location = A then
        return Right
    else if location = B then
        return Left
    after action, receive the next (location, status) percept and evaluate again`,
    language: "Python",
    code: `def reflex_vacuum_agent(location, status):\n    if status == "Dirty":\n        return "Pick the Dirt"\n    if location == "A":\n        return "Right"\n    if location == "B":\n        return "Left"\n    raise ValueError("Location must be A or B")\n\nexamples = [("A", "Dirty"), ("A", "Clean"), ("B", "Clean")]\nfor location, status in examples:\n    action = reflex_vacuum_agent(location, status)\n    print(f"{location}, {status} -> {action}")`,
    input:
      "Initial position: A\nRoom states: A = Dirty, B = Clean\nPercept format: (location, status) = (A, Dirty)",
    output: "A, Dirty -> Pick the Dirt\nA, Clean -> Right\nB, Clean -> Left",
    explanation: [
      "The agent uses only the current percept: its location and the status of that room. It does not need a stored plan or a model of the whole world.",
      "A dirty status takes priority, so the agent returns Pick the Dirt wherever it is.",
      "When the current room is clean, the location decides the movement: from A go Right; from B go Left.",
    ],
    complexity: { time: "O(1) per percept", space: "O(1)" },
    mistakes: [
      "Checking location before status, which can make the agent leave a dirty room.",
      "Reversing the movement actions for A and B.",
      "Treating the agent's current percept as if it contains both rooms' statuses.",
    ],
    viva: [
      {
        question: "Why is this called a reflex agent?",
        answer:
          "It chooses an action directly from the current percept using condition-action rules.",
      },
      {
        question: "What does the agent do when status is Dirty?",
        answer: "It returns Pick the Dirt, regardless of whether it is in room A or B.",
      },
      {
        question: "Does the agent need memory for this rule?",
        answer: "No. This rule uses only the current location and status percept.",
      },
      {
        question: "What is the percept in this example?",
        answer: "The pair containing the current location and the current room's status.",
      },
      {
        question: "What action is returned in room A when it is clean?",
        answer: "Right, so the agent moves toward room B.",
      },
      {
        question: "What action is returned in room B when it is clean?",
        answer: "Left, so the agent moves toward room A.",
      },
      {
        question: "What is a condition-action rule?",
        answer: "A rule that maps a condition in the current percept directly to an action.",
      },
    ],
  },
  {
    slug: "eight-puzzle-dfs",
    title: "8-Puzzle using Depth-First Search",
    seoTitle: "8-Puzzle Depth-First Search",
    subject: "ai",
    number: "03",
    difficulty: "Challenge",
    time: "30 min",
    summary: "Run depth-limited DFS with increasing limits, backtracking through legal 8-puzzle moves until the goal is reached.",
    problem:
      "Use recursive depth-limited DFS to solve the supplied 8-puzzle. Start with a depth limit of 1 and increase it up to 30. The blank is represented by 0; only an adjacent tile may move.",
    pseudocode: `DEPTH-LIMITED-DFS(state, remaining, path, on_path)
    if state = GOAL: return path
    if remaining = 0: return FAILURE

    add state to on_path
    for each legal (action, successor) in Up, Down, Left, Right order:
        if successor not in on_path:
            result ← DEPTH-LIMITED-DFS(
                         successor, remaining - 1,
                         path + [action], on_path)
            if result ≠ FAILURE: return result
    remove state from on_path
    return FAILURE

SOLVE-DFS()
    for limit from 1 through 30:
        result ← DEPTH-LIMITED-DFS(INITIAL, limit, [], empty set)
        if result ≠ FAILURE: return (result, limit)
    return FAILURE`,
    language: "Python",
    code: `INITIAL = (1, 2, 3,\n           0, 4, 6,\n           7, 5, 8)\nGOAL = (1, 2, 3,\n        4, 5, 6,\n        7, 8, 0)\n\ndef print_puzzle(state):\n    for i in range(0, 9, 3):\n        print(state[i:i + 3])\n    print()\n\ndef get_moves(state):\n    blank = state.index(0)\n    row, col = divmod(blank, 3)\n    moves = []\n    if row > 0: moves.append(("Up", blank - 3))\n    if row < 2: moves.append(("Down", blank + 3))\n    if col > 0: moves.append(("Left", blank - 1))\n    if col < 2: moves.append(("Right", blank + 1))\n    return moves\n\ndef make_move(state, new_pos):\n    blank = state.index(0)\n    result = list(state)\n    result[blank], result[new_pos] = result[new_pos], result[blank]\n    return tuple(result)\n\ndef dfs(state, depth, path, visited):\n    if state == GOAL: return path\n    if depth == 0: return None\n    visited.add(state)\n    for action, new_pos in get_moves(state):\n        next_state = make_move(state, new_pos)\n        if next_state not in visited:\n            result = dfs(next_state, depth - 1, path + [action], visited)\n            if result is not None: return result\n    visited.remove(state)\n    return None\n\ndef solve_dfs():\n    for limit in range(1, 31):\n        result = dfs(INITIAL, limit, [], set())\n        if result is not None: return result, limit\n    return None, None\n\nprint("INITIAL STATE:")\nprint_puzzle(INITIAL)\nprint("GOAL STATE:")\nprint_puzzle(GOAL)\nprint("----- DFS -----")\nsolution, depth = solve_dfs()\nif solution is not None:\n    print("Solution found!")\n    print("Depth:", depth)\n    print("Number of moves:", len(solution))\n    print("Moves:")\n    print(" -> ".join(solution))\nelse:\n    print("No solution found within the depth limit.")`,
    input: "Initial state:\n1 2 3\n0 4 6\n7 5 8\n\nGoal state:\n1 2 3\n4 5 6\n7 8 0\n\nDepth limits tried: 1 through 30\nMove order: Up, Down, Left, Right",
    output: "INITIAL STATE:\n(1, 2, 3)\n(0, 4, 6)\n(7, 5, 8)\n\nGOAL STATE:\n(1, 2, 3)\n(4, 5, 6)\n(7, 8, 0)\n\n----- DFS -----\nSolution found!\nDepth: 3\nNumber of moves: 3\nMoves:\nRight -> Down -> Right",
    explanation: [
      "Encode each board as a tuple so states can be stored in a set or dictionary.",
      "The recursive function checks for the goal before checking the depth boundary, so a goal reached exactly at the current limit is accepted.",
      "The visited set is the active recursion path, not a global closed set. Each state is removed during backtracking so it can be explored through another valid path.",
      "The outer loop reruns DFS with limits 1 through 30. Here the goal is found at limit 3 with Right, Down, Right.",
      "This is an iterative-deepening form of DFS. With unit move costs, the first solution found at the smallest successful limit is shortest in number of moves.",
    ],
    complexity: { time: "O(b^d) per depth limit; repeated limits add a small geometric overhead", space: "O(d) recursion, path, and active-path set" },
    mistakes: [
      "Using a queue instead of a stack, which changes the search to BFS.",
      "Using a global visited set across limits, which can prune a state reached later with more depth remaining.",
      "Forgetting to remove a state from the active-path set after backtracking.",
      "Reporting failure at limit 30 as proof that no solution exists at any depth.",
    ],
    stateTree: `Depth limit 1: root and immediate successors; no goal
Depth limit 2: search restarts; no goal
Depth limit 3: search restarts and finds the goal

Initial
1 2 3
0 4 6
7 5 8
├── Up →  0 2 3 / 1 4 6 / 7 5 8
├── Down → 1 2 3 / 7 4 6 / 0 5 8
└── Right → 1 2 3 / 4 0 6 / 7 5 8
    ├── Up    → 1 0 3 / 4 2 6 / 7 5 8
    ├── Down  → 1 2 3 / 4 5 6 / 7 0 8
    │   └── Right → 1 2 3 / 4 5 6 / 7 8 0  GOAL
    ├── Left  → 1 2 3 / 0 4 6 / 7 5 8  (on active path; skip)
    └── Right → 1 2 3 / 4 6 0 / 7 5 8

Move order is Up, Down, Left, Right. The goal branch is reached
at depth 3: Right → Down → Right.`,
    viva: [
      {
        question: "What determines the next state expanded by DFS?",
        answer: "The order of legal moves in the recursive call: Up, Down, Left, then Right.",
      },
      {
        question: "Why does this DFS use a visited set?",
        answer: "It tracks states on the current recursion path and prevents a move from immediately cycling back to an ancestor state.",
      },
      {
        question: "Why remove a state from visited when backtracking?",
        answer: "The set represents only the active path, so the same state may be explored through another branch.",
      },
      {
        question: "What is the role of the depth limit?",
        answer:
          "It stops a recursive branch after the allowed number of moves, preventing unbounded search in that iteration.",
      },
      {
        question: "Why increase the limit after a failed search?",
        answer:
          "A larger limit allows the search to reach deeper states; the algorithm repeats until it finds the goal or reaches the maximum limit.",
      },
      {
        question: "What path does this input produce?",
        answer: "Right, Down, Right, reaching the goal at depth 3.",
      },
      {
        question: "Does depth-limited DFS always find the shortest path?",
        answer:
          "A single depth-limited DFS does not guarantee it, but increasing the limit from shallow to deep finds a minimum-depth solution when actions have equal cost and the search is complete.",
      },
      {
        question: "What do b and d mean in the time complexity?",
        answer: "b is the maximum branching factor and d is the solution depth reached at the successful limit.",
      },
      {
        question: "Why is a global visited set unsuitable across repeated limits?",
        answer: "A state first reached with little remaining depth could be marked visited and then wrongly skipped when later reached with more depth available.",
      },
      {
        question: "What does the solver's failure message mean?",
        answer: "No solution was found within the tested limits through 30; it does not prove that no solution exists at a greater depth.",
      },
    ],
  },
  {
    slug: "eight-puzzle-iterative-deepening",
    title: "8-Puzzle using Iterative Deepening Search",
    seoTitle: "8-Puzzle Iterative Deepening",
    subject: "ai",
    number: "04",
    difficulty: "Core concept",
    time: "30 min",
    summary:
      "Combine depth-first memory use with the shallow-solution behavior of breadth-first search.",
    problem:
      "Solve the supplied 8-puzzle with Iterative Deepening Search. Run recursive depth-limited DFS with limits 0 through 30, using a path-local visited set to avoid cycles. The blank is 0 and moves are generated Up, Down, Left, Right.",
    pseudocode: `DEPTH-LIMITED-SEARCH(state, depth, path, visited)
    if state = GOAL: return path
    if depth = 0: return FAILURE
    add state to visited
    for each legal (action, successor) in Up, Down, Left, Right order:
        if successor not in visited:
            append action to path
            result ← DEPTH-LIMITED-SEARCH(
                         successor, depth - 1, path, visited)
            if result ≠ FAILURE: return result
            remove last action from path
    remove state from visited
    return FAILURE

ITERATIVE-DEEPENING()
    for depth from 0 through 30:
        print current depth limit
        result ← DEPTH-LIMITED-SEARCH(INITIAL, depth, [], empty set)
        if result ≠ FAILURE: return result
    return FAILURE`,
    language: "Python",
    code: `initial = (1,2,3,\n          0,4,6,\n          7,5,8)\ngoal = (1,2,3,\n        4,5,6,\n        7,8,0)\n\ndef print_puzzle(state):\n    for i in range(0, 9, 3):\n        print(state[i:i+3])\n    print()\n\ndef get_moves(state):\n    blank = state.index(0)\n    row, col = divmod(blank, 3)\n    moves = []\n    if row > 0: moves.append(("Up", blank - 3))\n    if row < 2: moves.append(("Down", blank + 3))\n    if col > 0: moves.append(("Left", blank - 1))\n    if col < 2: moves.append(("Right", blank + 1))\n    return moves\n\ndef make_move(state, new_pos):\n    blank = state.index(0)\n    result = list(state)\n    result[blank], result[new_pos] = result[new_pos], result[blank]\n    return tuple(result)\n\ndef depth_limited_search(state, depth, path, visited):\n    if state == goal: return path\n    if depth == 0: return None\n    visited.add(state)\n    for action, new_pos in get_moves(state):\n        new_state = make_move(state, new_pos)\n        if new_state not in visited:\n            path.append(action)\n            result = depth_limited_search(\n                new_state, depth - 1, path, visited)\n            if result is not None: return result\n            path.pop()\n    visited.remove(state)\n    return None\n\ndef ids():\n    for depth in range(31):\n        print("Searching at depth:", depth)\n        result = depth_limited_search(initial, depth, [], set())\n        if result is not None: return result\n    return None\n\nprint("INITIAL STATE:")\nprint_puzzle(initial)\nprint("GOAL STATE:")\nprint_puzzle(goal)\nprint("----- IDS -----")\nsolution = ids()\nif solution:\n    print("\\nSolution found!")\n    print("Number of moves:", len(solution))\n    print("Moves:")\n    print(" -> ".join(solution))\nelse:\n    print("No solution found.")`,
    input: "Initial state:\n1 2 3\n0 4 6\n7 5 8\n\nGoal state:\n1 2 3\n4 5 6\n7 8 0",
    output: "INITIAL STATE:\n(1, 2, 3)\n(0, 4, 6)\n(7, 5, 8)\n\nGOAL STATE:\n(1, 2, 3)\n(4, 5, 6)\n(7, 8, 0)\n\n----- IDS -----\nSearching at depth: 0\nSearching at depth: 1\nSearching at depth: 2\nSearching at depth: 3\n\nSolution found!\nNumber of moves: 3\nMoves:\nRight -> Down -> Right",
    explanation: [
      "Depth limit 0 checks only the initial state. Each next iteration permits one additional move.",
      "The visited set is recreated for every limit and tracks only the active recursion path. This prevents cycles without blocking states in later iterations.",
      "The path list is updated before a recursive call and popped after a failed branch, so it always represents the current route.",
      "For this input, limits 0, 1, and 2 fail. At limit 3, the search finds Right, Down, Right.",
      "With equal move costs, increasing limits from shallow to deep returns a minimum-depth solution while using depth-first memory.",
    ],
    complexity: { time: "O(b^d) per limit; repeated shallow iterations add geometric overhead", space: "O(d) recursion, path, and active-path set" },
    mistakes: [
      "Using a global visited set across depth limits, which can block a state from being revisited with more remaining depth.",
      "Forgetting to pop an action after a failed recursive branch, which corrupts the reported path.",
      "Forgetting to remove the current state from visited while backtracking.",
      "Treating failure through depth 30 as proof that the puzzle has no solution at any depth.",
    ],
    stateTree: `Limits 0, 1, 2: no goal; search restarts at each limit
Limit 3 (move order: Up, Down, Left, Right)

Initial (depth 0)
1 2 3
0 4 6
7 5 8
├── Up → 0 2 3 / 1 4 6 / 7 5 8
│   └── Right → 2 0 3 / 1 4 6 / 7 5 8
│       ├── Down → 2 4 3 / 1 0 6 / 7 5 8  [limit]
│       └── Right → 2 3 0 / 1 4 6 / 7 5 8  [limit]
├── Down → 1 2 3 / 7 4 6 / 0 5 8
│   └── Right → 1 2 3 / 7 4 6 / 5 0 8
│       ├── Up → 1 2 3 / 7 0 6 / 5 4 8  [limit]
│       └── Right → 1 2 3 / 7 4 6 / 5 8 0  [limit]
└── Right → 1 2 3 / 4 0 6 / 7 5 8
    ├── Up → 1 0 3 / 4 2 6 / 7 5 8  [explored; no goal]
    ├── Down → 1 2 3 / 4 5 6 / 7 0 8
    │   └── Right → 1 2 3 / 4 5 6 / 7 8 0  [GOAL]
    ├── Left → initial state  [cycle skipped]
    └── Right → 1 2 3 / 4 6 0 / 7 5 8  [not reached]

Solution found at depth 3: Right → Down → Right.`,
    viva: [
      {
        question: "How does iterative deepening combine DFS and BFS properties?",
        answer:
          "It uses depth-first memory while increasing the limit so the first solution has minimum depth for equal step costs.",
      },
      {
        question: "Why are nodes near the root expanded repeatedly?",
        answer: "Each depth-limited iteration restarts from the initial state with a larger bound.",
      },
      {
        question: "What is a cutoff result?",
        answer:
          "The depth limit prevented the current branch from going deeper; the next iteration restarts with a larger limit.",
      },
      {
        question: "Why must path-cycle checking be local to an iteration path?",
        answer:
          "A global visited set can suppress a state later reached with more remaining depth.",
      },
      {
        question: "What does the path list contain during recursion?",
        answer: "The move sequence from the initial state to the current state; failed branches remove their last move during backtracking.",
      },
      {
        question: "When is IDS optimal?",
        answer: "When all actions have equal cost, because it returns the shallowest goal.",
      },
      {
        question: "What is its typical time and space complexity?",
        answer:
          "O(b^d) time and O(d) memory for this recursive version (O(bd) if every sibling is stored), where b is the branching factor and d is the shallowest solution depth.",
      },
      {
        question: "What move sequence is found for the given puzzle?",
        answer: "Right, Down, Right, found when the limit reaches 3.",
      },
      {
        question: "What does failure after depth 30 establish?",
        answer: "Only that no solution was found within the tested depth limits; it does not prove global impossibility.",
      },
      {
        question: "When is IDS preferable to BFS?",
        answer:
          "When the solution depth is unknown and memory is limited, while step costs are uniform.",
      },
    ],
  },
  {
    slug: "eight-puzzle-a-star",
    title: "8-Puzzle using A* Search",
    seoTitle: "8-Puzzle A-Star Search Algorithm",
    subject: "ai",
    number: "05",
    difficulty: "Core concept",
    time: "35 min",
    summary: "Order the frontier by estimated total path cost f(n) = g(n) + h(n).",
    problem:
      "Read a start board, a goal board and an optional depth limit. Use A* with f(n) = g(n) + h(n) to find a least-cost sequence of blank moves, and compare two admissible heuristics: h1 = misplaced tiles and h2 = Manhattan distance. If the goal cannot be reached within the depth limit, or is unreachable at any depth, report NOSOLUTION.",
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
    language: "Python",
    code: `import heapq
import sys

def ask(prompt):
    value = input(prompt)
    if not sys.stdin.isatty():
        print(value)  # echo piped input so the run reads like a terminal session
    return value.strip()

MOVES = (("Right", 0, 1), ("Down", 1, 0), ("Left", 0, -1), ("Up", -1, 0))

def neighbors(state):
    """Yield (move of the blank, next state) in a fixed order."""
    blank = state.index(0)
    row, col = divmod(blank, 3)
    for name, dr, dc in MOVES:
        r, c = row + dr, col + dc
        if 0 <= r < 3 and 0 <= c < 3:
            board = list(state)
            board[blank], board[r * 3 + c] = board[r * 3 + c], board[blank]
            yield name, tuple(board)

def misplaced(state, goal):
    """h1: number of numbered tiles not in their goal position."""
    return sum(tile != 0 and tile != goal[i] for i, tile in enumerate(state))

def manhattan(state, goal):
    """h2: total grid distance of every numbered tile from its goal position."""
    where = {tile: divmod(i, 3) for i, tile in enumerate(goal)}
    total = 0
    for i, tile in enumerate(state):
        if tile:
            r, c = divmod(i, 3)
            gr, gc = where[tile]
            total += abs(r - gr) + abs(c - gc)
    return total

def solvable(start, goal):
    """Same inversion parity means the goal can be reached (3x3 board)."""
    def inversions(s):
        tiles = [t for t in s if t]
        return sum(a > b for i, a in enumerate(tiles) for b in tiles[i + 1:])
    return inversions(start) % 2 == inversions(goal) % 2

def a_star(start, goal, h, depth_limit=None):
    frontier = [(h(start, goal), 0, start)]          # (f, g, state)
    cost, parent, move_used = {start: 0}, {}, {}
    expanded = 0
    while frontier:
        f, g, state = heapq.heappop(frontier)
        if g != cost[state]:
            continue                                  # stale queue entry
        if state == goal:
            path = []
            while state != start:
                path.append(move_used[state])
                state = parent[state]
            return path[::-1], expanded
        expanded += 1
        if depth_limit is not None and g >= depth_limit:
            continue                                  # do not go deeper than the limit
        for move, nxt in neighbors(state):
            if g + 1 < cost.get(nxt, float("inf")):
                cost[nxt], parent[nxt], move_used[nxt] = g + 1, state, move
                heapq.heappush(frontier, (g + 1 + h(nxt, goal), g + 1, nxt))
    return None, expanded

def read_board(prompt):
    tiles = tuple(int(t) for t in ask(prompt).replace(",", " ").split())
    if sorted(tiles) != list(range(9)):
        raise ValueError("Enter the numbers 0-8 once each (0 is the blank).")
    return tiles

def show(state):
    for i in (0, 3, 6):
        print(" ".join("_" if t == 0 else str(t) for t in state[i:i + 3]))

start = read_board("Start state (9 numbers, row by row, 0 = blank): ")
goal = read_board("Goal state: ")
limit_text = ask("Depth limit (blank for none): ")
limit = int(limit_text) if limit_text else None

print("\\nA* evaluation: f(n) = g(n) + h(n)")
if not solvable(start, goal):
    print("Inversion parity differs: the goal is unreachable from this start.")
    print("NOSOLUTION")
else:
    for name, h in (("Misplaced tiles", misplaced), ("Manhattan distance", manhattan)):
        path, expanded = a_star(start, goal, h, limit)
        print(f"\\n{name}: h(start) = {h(start, goal)}")
        if path is None:
            print(f"Nodes expanded: {expanded}")
            print("NOSOLUTION")
        else:
            print("Moves of the blank:", ", ".join(path) or "none")
            print("Path cost:", len(path))
            print("Nodes expanded:", expanded)
    if path is not None:
        print("\\nGoal reached:")
        show(goal)`,
    input:
      "Start state: 2 8 3 1 6 4 7 0 5   (0 = blank)\nGoal state:  1 2 3 8 0 4 7 6 5\nDepth limit: none (press Enter)",
    output:
      "Start state (9 numbers, row by row, 0 = blank): 2 8 3 1 6 4 7 0 5\nGoal state: 1 2 3 8 0 4 7 6 5\nDepth limit (blank for none): \n\nA* evaluation: f(n) = g(n) + h(n)\n\nMisplaced tiles: h(start) = 4\nMoves of the blank: Up, Up, Left, Down, Right\nPath cost: 5\nNodes expanded: 6\n\nManhattan distance: h(start) = 5\nMoves of the blank: Up, Up, Left, Down, Right\nPath cost: 5\nNodes expanded: 5\n\nGoal reached:\n1 2 3\n8 _ 4\n7 6 5",
    stateTree: `Start 2 8 3 / 1 6 4 / 7 _ 5  [g=0, h=4, f=4] ← expanded #1
├── Right 2 8 3 / 1 6 4 / 7 5 _  [g=1, h=5, f=6]
├── Left  2 8 3 / 1 6 4 / _ 7 5  [g=1, h=5, f=6]
└── Up    2 8 3 / 1 _ 4 / 7 6 5  [g=1, h=3, f=4] ← expanded #2
    ├── Right 2 8 3 / 1 4 _ / 7 6 5  [g=2, h=4, f=6]
    ├── Left  2 8 3 / _ 1 4 / 7 6 5  [g=2, h=3, f=5] ← expanded #4
    │   ├── Down  2 8 3 / 7 1 4 / _ 6 5  [g=3, h=4, f=7]
    │   └── Up    _ 8 3 / 2 1 4 / 7 6 5  [g=3, h=3, f=6]
    └── Up    2 _ 3 / 1 8 4 / 7 6 5  [g=2, h=3, f=5] ← expanded #3
        ├── Right 2 3 _ / 1 8 4 / 7 6 5  [g=3, h=4, f=7]
        └── Left  _ 2 3 / 1 8 4 / 7 6 5  [g=3, h=2, f=5] ← expanded #5
            └── Down  1 2 3 / _ 8 4 / 7 6 5  [g=4, h=1, f=5] ← expanded #6
                ├── Right 1 2 3 / 8 _ 4 / 7 6 5  [g=5, h=0, f=5] GOAL
                └── Down  1 2 3 / 7 8 4 / _ 6 5  [g=5, h=2, f=7]

f(n) = g(n) + h(n); h counts misplaced numbered tiles.
A successor is shown only when it is new or reached more cheaply.
Ties on f are broken by smaller g.`,
    explanation: [
      "A* stores the best known path cost g(n) and estimates the remaining cost with h(n). It always expands the frontier node with the smallest f(n) = g(n) + h(n).",
      "h1 counts misplaced numbered tiles. h2 adds up each tile's row and column distance from its goal square. Both never overestimate, so both are admissible and A* returns a shortest path with either.",
      "Manhattan distance dominates misplaced tiles (h2 ≥ h1 for every board), so it is better informed and usually expands fewer nodes: 5 instead of 6 in the sample run. On harder boards the gap grows quickly.",
      "With a depth limit, successors deeper than the limit are not generated. If the goal is not reached, the program prints NOSOLUTION.",
      "Before searching, the program compares inversion parity. On a 3 × 3 board, a start and goal with different parity can never be connected, so it prints NOSOLUTION straight away.",
    ],
    complexity: {
      time: "Exponential in solution depth in the worst case",
      space: "O(number of discovered states)",
    },
    mistakes: [
      "Including the blank in heuristic counts.",
      "Using a heuristic that overestimates the remaining cost and then claiming the result is optimal.",
      "Failing to ignore stale priority-queue entries after a better path to a state is found.",
    ],
    viva: [
      {
        question: "What does g(n) represent?",
        answer: "The exact path cost from the initial state to node n.",
      },
      {
        question: "What does h(n) represent?",
        answer: "An estimate of the remaining cost from n to a goal.",
      },
      {
        question: "How is a node prioritized?",
        answer: "By f(n) = g(n) + h(n), the estimated total solution cost through n.",
      },
      {
        question: "What does an admissible heuristic guarantee?",
        answer:
          "It never overestimates the actual remaining cost, which supports optimality for A* with suitable conditions.",
      },
      {
        question: "Why store the best known g-value per state?",
        answer:
          "A lower-cost route should replace a more expensive route and be reinserted into the priority queue.",
      },
      {
        question: "Why are stale queue entries skipped?",
        answer: "A node may remain in the heap after a cheaper route to that state has been found.",
      },
      {
        question: "What is the role of the parent map?",
        answer:
          "It reconstructs the selected minimum-cost path after the goal is removed from the frontier.",
      },
    ],
  },
  {
    slug: "four-queens-hill-climbing",
    title: "4-Queens using Hill Climbing",
    seoTitle: "4-Queens Hill Climbing Search",
    subject: "ai",
    number: "06",
    difficulty: "Core concept",
    time: "30 min",
    summary: "Reduce attacking queen pairs by moving to the best neighboring board.",
    problem:
      "Represent one queen per column by its row index. Start from (3, 1, 2, 0). A neighbor swaps the rows of two queens. Minimize the number of attacking pairs; when costs tie, choose the pair with the smallest column indices.",
    pseudocode: `HILL-CLIMB(initial)
    current ← initial; currentCost ← CONFLICTS(current)
    repeat:
        neighbors ← empty list
        for each pair of columns (i,j):
            candidate ← SWAP-ROWS(current, i, j)
            cost ← CONFLICTS(candidate); append (candidate,cost,i,j)
        display every neighbor and its cost
        best ← minimum by (cost, i, j)
        if best.cost ≥ currentCost: return current
        current ← best.state; currentCost ← best.cost`,
    language: "Python",
    code: `from itertools import combinations

def conflicts(state):
    """h(n): number of queen pairs that attack each other."""
    total = 0
    for c1, c2 in combinations(range(len(state)), 2):
        same_row = state[c1] == state[c2]
        same_diagonal = abs(state[c1] - state[c2]) == abs(c1 - c2)
        total += same_row or same_diagonal
    return total

def fmt(state):
    return "(" + ",".join(map(str, state)) + ")"

def neighbors(state):
    """Every board made by swapping the rows of two queens."""
    for c1, c2 in combinations(range(len(state)), 2):
        candidate = list(state)
        candidate[c1], candidate[c2] = candidate[c2], candidate[c1]
        yield (c1, c2), tuple(candidate)

def show_board(state):
    for row in range(len(state)):
        print(" ".join("Q" if queen_row == row else "." for queen_row in state))

state = (3, 1, 2, 0)
iteration = 0
while True:
    current = conflicts(state)
    print(f"Iteration {iteration}: {fmt(state)}, h={current}")
    if current == 0:
        break
    options = []
    for (c1, c2), candidate in neighbors(state):
        cost = conflicts(candidate)
        print(f"  Swap ({c1 + 1},{c2 + 1}): {fmt(candidate)}, h={cost}")
        options.append((cost, c1, c2, candidate))
    cost, c1, c2, best = min(options)  # tie-break: smallest column pair
    if cost >= current:
        print("No better neighbor: stuck at a local minimum.")
        break
    print(f"  Choose swap ({c1 + 1},{c2 + 1})")
    state = best
    iteration += 1

if conflicts(state) == 0:
    print("Solution found (0 conflicts):")
    show_board(state)`,
    input:
      "Initial row positions by column: (3, 1, 2, 0)\nRows and columns are zero-indexed in the tuple.",
    output:
      "Iteration 0: (3,1,2,0), h=2\n  Swap (1,2): (1,3,2,0), h=1\n  Swap (1,3): (2,1,3,0), h=1\n  Swap (1,4): (0,1,2,3), h=6\n  Swap (2,3): (3,2,1,0), h=6\n  Swap (2,4): (3,0,2,1), h=1\n  Swap (3,4): (3,1,0,2), h=1\n  Choose swap (1,2)\nIteration 1: (1,3,2,0), h=1\n  Swap (1,2): (3,1,2,0), h=2\n  Swap (1,3): (2,3,1,0), h=2\n  Swap (1,4): (0,3,2,1), h=4\n  Swap (2,3): (1,2,3,0), h=4\n  Swap (2,4): (1,0,2,3), h=2\n  Swap (3,4): (1,3,0,2), h=0\n  Choose swap (3,4)\nIteration 2: (1,3,0,2), h=0\nSolution found (0 conflicts):\n. . Q .\nQ . . .\n. . . Q\n. Q . .",
    stateTree: `                         (3,1,2,0), h=2
                    ├── (1,3,2,0), h=1
                    │   ├── (3,1,2,0), h=2
                    │   ├── (2,3,1,0), h=2
                    │   ├── (0,3,2,1), h=4
                    │   ├── (1,2,3,0), h=4
                    │   ├── (1,0,2,3), h=2
                    │   └── (1,3,0,2), h=0 [GOAL]
                    ├── (2,1,3,0), h=1
                    ├── (0,1,2,3), h=6
                    ├── (3,2,1,0), h=6
                    ├── (3,0,2,1), h=1
                    └── (3,1,0,2), h=1`,
    explanation: [
      "The tuple stores one queen row per column, so every state has one queen in each column.",
      "Generate all six swap-neighbors and compute h(n), the number of attacking queen pairs; display every candidate before selection.",
      "Choose the minimum-cost neighbor using the stated tie-break. Continue only while the cost strictly decreases; h=0 is a solution.",
    ],
    complexity: {
      time: "O(n^4) per step: n(n−1)/2 neighbors × O(n^2) conflict check",
      space: "O(n^3) for the stored neighbors",
    },
    mistakes: [
      "Counting a queen as attacking itself.",
      "Forgetting diagonal attacks: the row difference must equal the column difference.",
      "Moving to an equal-cost neighbor and cycling instead of stopping at a local minimum.",
    ],
    viva: [
      {
        question: "What is the evaluation function here?",
        answer: "The number of pairs of queens that attack each other.",
      },
      {
        question: "Does hill climbing always find a solution?",
        answer: "No. It can stop at a local minimum or plateau where no improving neighbor exists.",
      },
      {
        question: "What is a neighbor in this representation?",
        answer:
          "A board made by swapping the row positions of two queens while keeping one queen per column.",
      },
      {
        question: "Why is there one queen in each column?",
        answer: "The state stores exactly one row position for every column.",
      },
      {
        question: "What does a cost of zero mean?",
        answer: "No pair of queens attacks each other, so the arrangement is a valid solution.",
      },
      {
        question: "Why can this hill-climbing search get stuck?",
        answer:
          "It accepts only strictly improving moves, so it stops if every neighbor is equal or worse even when the state is not a solution.",
      },
      {
        question: "Why does the program specify a tie-break rule?",
        answer:
          "It makes the selected neighbor deterministic when multiple swaps have the same cost.",
      },
    ],
  },
  {
    slug: "eight-queens-simulated-annealing",
    title: "8-Queens using Simulated Annealing",
    seoTitle: "8-Queens Simulated Annealing",
    subject: "ai",
    number: "07",
    difficulty: "Challenge",
    time: "35 min",
    summary:
      "Use a cooling schedule to accept some uphill moves and escape local minima on the 8 × 8 board.",
    problem:
      "Place eight queens on an 8 × 8 board so that no two attack each other. Represent a state as one row position per column, using a permutation of 0–7 so no two queens share a row. Use the number of diagonally attacking pairs as the energy E(n), swap two queens' rows to make a random neighbor, and apply simulated annealing with T0 = 2.0, geometric cooling T ← 0.99·T, and stopping when E = 0 or T ≤ 0.01.",
    pseudocode: `SIMULATED-ANNEALING(initial, T0, cooling, Tmin)
    current ← initial; best ← current; T ← T0
    while T > Tmin and E(current) > 0:
        next ← random neighbor of current       // swap two queens' rows
        ΔE ← E(current) − E(next)                // positive means better
        if ΔE ≥ 0:
            current ← next
        else with probability p = e^(ΔE / T):
            current ← next                       // accept an uphill move
        if E(current) < E(best): best ← current
        T ← cooling × T
    return best`,
    language: "Python",
    code: `import math
import random
from itertools import combinations

N = 8

def energy(state):
    """E(n): number of queen pairs on the same diagonal.
    The state is a permutation, so no two queens share a row or column."""
    return sum(abs(state[a] - state[b]) == b - a
               for a, b in combinations(range(N), 2))

def fmt(state):
    return "(" + ",".join(map(str, state)) + ")"

def anneal(initial, rng, t0=2.0, cooling=0.99, t_min=0.01):
    current = list(initial)
    best = current.copy()
    temperature, step = t0, 0
    print(f"Start {fmt(current)}, E={energy(current)}, T={t0}")
    while temperature > t_min and energy(current) > 0:
        step += 1
        a, b = rng.sample(range(N), 2)          # random neighbor: swap two rows
        candidate = current.copy()
        candidate[a], candidate[b] = candidate[b], candidate[a]
        delta = energy(current) - energy(candidate)   # positive = better
        if delta >= 0 or rng.random() < math.exp(delta / temperature):
            current = candidate
        if energy(current) < energy(best):
            best = current.copy()
            print(f"Step {step:3}: T={temperature:.3f}, new best E={energy(best)}")
        temperature *= cooling
    return best, step

rng = random.Random(7)          # fixed seed so the run is repeatable
initial = tuple(range(N))       # all queens on one diagonal: E = 28
solution, steps = anneal(initial, rng)
print(f"Stopped after {steps} steps")
print(f"Best state {fmt(solution)}, E={energy(solution)}")
for row in range(N):
    print(" ".join("Q" if solution[col] == row else "." for col in range(N)))`,
    input:
      "Board size: 8 × 8\nInitial state: (0, 1, 2, 3, 4, 5, 6, 7), all queens on one diagonal\nEnergy E(n): diagonally attacking queen pairs\nSchedule: T0 = 2.0, T ← 0.99·T, stop at E = 0 or T ≤ 0.01\nRandom seed: 7",
    output:
      "Start (0,1,2,3,4,5,6,7), E=28, T=2.0\nStep   1: T=2.000, new best E=18\nStep   2: T=1.980, new best E=11\nStep   3: T=1.960, new best E=7\nStep   5: T=1.921, new best E=6\nStep   6: T=1.902, new best E=5\nStep   7: T=1.883, new best E=3\nStep   8: T=1.864, new best E=2\nStep  10: T=1.827, new best E=1\nStep  54: T=1.174, new best E=0\nStopped after 54 steps\nBest state (6,3,1,4,7,0,2,5), E=0\n. . . . . Q . .\n. . Q . . . . .\n. . . . . . Q .\n. Q . . . . . .\n. . . Q . . . .\n. . . . . . . Q\nQ . . . . . . .\n. . . . Q . . .",
    stateTree: `First steps of the seeded run (ΔE = E(current) − E(candidate); positive is better)

Step  Swap     Candidate          E   ΔE    T      Decision
  0   start    (0,1,2,3,4,5,6,7)  28   –   2.000
  1   c2,c6    (0,5,2,3,4,1,6,7)  18  +10  2.000  better → accept
  2   c6,c7    (0,5,2,3,4,6,1,7)  11   +7  1.980  better → accept
  3   c1,c8    (7,5,2,3,4,6,1,0)   7   +4  1.960  better → accept
  4   c2,c3    (7,2,5,3,4,6,1,0)   8   −1  1.941  p = e^(−1/1.941) = 0.60 → accept (uphill)
  5   c1,c4    (3,2,5,7,4,6,1,0)   6   +2  1.921  better → accept
  …
  9   c1,c7    (3,7,5,1,4,6,2,0)   5   −3  1.845  p = 0.20 → reject
 10   c2,c8    (2,0,5,1,4,6,3,7)   1   +1  1.827  better → accept
  …
 54   c2,c6    (6,3,1,4,7,0,2,5)   0   +3  1.174  goal → stop

Worse moves are accepted with probability p = e^(ΔE/T), which shrinks as T cools.`,
    explanation: [
      "Store one row per column as a permutation of 0–7. Rows and columns can then never clash, so E(n) only counts diagonal attacks: queens in columns a and b attack when |row[a] − row[b]| = b − a.",
      "The starting board puts every queen on the main diagonal, so all 8 × 7 / 2 = 28 pairs attack and E = 28.",
      "Each step swaps two random queens. ΔE = E(current) − E(candidate) is positive for a better board, which is always accepted. A worse board is accepted with probability e^(ΔE/T), as at step 4 of the trace.",
      "The temperature falls by 1% per step. Early, high temperatures allow exploration; as T falls, uphill moves become rare and the search settles. With seed 7 it reaches E = 0 at step 54.",
    ],
    complexity: {
      time: "O(k · n^2) for k steps; each energy evaluation checks n(n−1)/2 pairs",
      space: "O(n) per state",
    },
    mistakes: [
      "Using the wrong sign for ΔE, which makes bad moves more likely as the temperature falls.",
      "Cooling too quickly, which turns the search into plain hill climbing that can stop at a local minimum.",
      "Checking rows as well as diagonals but storing a non-permutation state, so the energy and neighbor rules no longer match.",
      "Assuming simulated annealing always finds the global optimum; it is a probabilistic method, and a different seed gives a different run.",
    ],
    viva: [
      {
        question: "Why can simulated annealing accept a worse state?",
        answer:
          "Accepting some uphill moves, mostly early in the search, lets it escape local minima where every neighbor is worse.",
      },
      {
        question: "What does the temperature control?",
        answer:
          "How likely a worse move is to be accepted. Higher temperature means more exploration; lower temperature means more refinement.",
      },
      {
        question: "What is the acceptance probability for a worse move?",
        answer: "p = e^(ΔE/T), where ΔE = E(current) − E(next) is negative for a worse move.",
      },
      {
        question: "Why is the state stored as a permutation?",
        answer:
          "Each column holds one queen and each row value appears once, so rows and columns cannot clash. Only diagonal attacks need to be counted.",
      },
      {
        question: "What is E for the starting board (0,1,…,7)?",
        answer:
          "28, because all eight queens lie on one diagonal and every one of the 28 pairs attacks.",
      },
      {
        question: "What is the cooling schedule here?",
        answer:
          "Geometric cooling: start at T0 = 2.0 and multiply T by 0.99 each step until E = 0 or T ≤ 0.01.",
      },
      {
        question: "How is simulated annealing different from hill climbing?",
        answer:
          "Hill climbing only accepts improving moves and can stop at a local minimum. Simulated annealing sometimes accepts worse moves, controlled by temperature.",
      },
      {
        question: "Why use a random seed?",
        answer:
          "It makes the pseudorandom choices repeatable, so the shown output can be reproduced exactly.",
      },
      {
        question: "Does it guarantee a solution?",
        answer:
          "No. It is probabilistic. A slow enough cooling schedule makes success very likely, but not certain within a fixed number of steps.",
      },
    ],
  },
  {
    slug: "propositional-entailment-truth-table",
    title: "Propositional Logic and Truth-Table Enumeration",
    seoTitle: "Propositional Logic Truth Tables",
    subject: "ai",
    number: "08",
    difficulty: "Core concept",
    time: "30 min",
    summary: "Enumerate every model and check whether the knowledge base makes each query true.",
    problem:
      "Read a knowledge base and one or more queries from the user. Use truth-table enumeration to decide whether the KB entails each query, and print a countermodel when it does not. Sample: KB = (Q → P) ∧ (P → ¬Q) ∧ (Q ∨ R); queries R, R → P and Q → R.",
    pseudocode: `TT-ENTAILS(KB, query)
    symbols = PROP-SYMBOLS(KB ∪ {query})
    return TT-CHECK-ALL(KB, query, symbols, {})

TT-CHECK-ALL(KB, query, symbols, model)
    if symbols is empty:
        if PL-TRUE?(KB, model): return PL-TRUE?(query, model)
        return true
    P = FIRST(symbols); rest = REST(symbols)
    return TT-CHECK-ALL(KB, query, rest, EXTEND(model, P, true))
       AND TT-CHECK-ALL(KB, query, rest, EXTEND(model, P, false))`,
    language: "Python",
    code: `import re
import sys
from itertools import product

def ask(prompt):
    value = input(prompt)
    if not sys.stdin.isatty():
        print(value)  # echo piped input so the run reads like a terminal session
    return value.strip()

# ---------- parser: ~ (not), & (and), | (or), -> (implies), <-> (iff) ----------
TOKEN = re.compile(r"\\s*(<->|<=>|⇔|↔|->|=>|→|[~¬!&∧|∨()]|[A-Za-z_]\\w*)")
SYMBOL_FOR = {"<=>": "<->", "⇔": "<->", "↔": "<->", "=>": "->", "→": "->",
              "¬": "~", "!": "~", "∧": "&", "∨": "|"}

def tokenize(text):
    tokens, pos = [], 0
    text = text.strip()
    while pos < len(text):
        match = TOKEN.match(text, pos)
        if not match:
            raise ValueError(f"Unexpected character: {text[pos]!r}")
        tokens.append(SYMBOL_FOR.get(match.group(1), match.group(1)))
        pos = match.end()
    return tokens

def parse(text):
    tokens = tokenize(text)
    pos = 0

    def peek():
        return tokens[pos] if pos < len(tokens) else None

    def take(expected=None):
        nonlocal pos
        token = peek()
        if token is None or (expected and token != expected):
            raise ValueError(f"Expected {expected or 'more input'} in {text!r}")
        pos += 1
        return token

    def iff():                      # lowest precedence
        left = implies()
        while peek() == "<->":
            take(); left = ("<->", left, implies())
        return left

    def implies():                  # right-associative
        left = disjunction()
        if peek() == "->":
            take(); return ("->", left, implies())
        return left

    def disjunction():
        left = conjunction()
        while peek() == "|":
            take(); left = ("|", left, conjunction())
        return left

    def conjunction():
        left = negation()
        while peek() == "&":
            take(); left = ("&", left, negation())
        return left

    def negation():
        if peek() == "~":
            take(); return ("~", negation())
        if peek() == "(":
            take(); inner = iff(); take(")"); return inner
        name = take()
        if not (name[0].isalpha() or name[0] == "_"):
            raise ValueError(f"Expected a symbol, got {name!r}")
        return name

    tree = iff()
    if peek() is not None:
        raise ValueError(f"Unexpected {peek()!r} in {text!r}")
    return tree

def symbols(tree):
    if isinstance(tree, str):
        return set() if tree in ("True", "False") else {tree}
    return set().union(*(symbols(part) for part in tree[1:]))

def pl_true(tree, model):
    if isinstance(tree, str):
        return {"True": True, "False": False}.get(tree, model.get(tree))
    op, *args = tree
    values = [pl_true(arg, model) for arg in args]
    if op == "~": return not values[0]
    if op == "&": return values[0] and values[1]
    if op == "|": return values[0] or values[1]
    if op == "->": return (not values[0]) or values[1]
    return values[0] == values[1]                     # <->

# ---------- truth-table enumeration ----------
def tt_entails(kb, query, names):
    """KB entails query iff query is true in every model where KB is true."""
    for values in product((False, True), repeat=len(names)):
        model = dict(zip(names, values))
        if pl_true(kb, model) and not pl_true(query, model):
            return False, model                        # countermodel
    return True, None

def bit(value):
    return 1 if value else 0

print("Operators: ~ not, & and, | or, -> implies, <-> iff")
kb_text = ask("KB sentences (separate with commas): ")
query_texts = [q for q in ask("Queries (separate with commas): ").split(",") if q.strip()]

sentences = [parse(s) for s in kb_text.split(",") if s.strip()]
kb = sentences[0]
for sentence in sentences[1:]:
    kb = ("&", kb, sentence)
queries = [parse(q) for q in query_texts]
names = sorted(symbols(kb).union(*(symbols(q) for q in queries)))

header = " ".join(names) + " | KB | " + " | ".join(f"Q{i + 1}" for i in range(len(queries)))
print("\\n" + header)
for values in product((False, True), repeat=len(names)):
    model = dict(zip(names, values))
    row = " ".join(str(bit(v)).rjust(len(n)) for n, v in zip(names, values))
    cells = " | ".join(str(bit(pl_true(q, model))).rjust(len(f"Q{i + 1}"))
                       for i, q in enumerate(queries))
    print(f"{row} |  {bit(pl_true(kb, model))} | {cells}")

print()
for i, (text, query) in enumerate(zip(query_texts, queries), start=1):
    result, counter = tt_entails(kb, query, names)
    if result:
        print(f"Q{i}: KB entails {text.strip()}: Yes")
    else:
        shown = ", ".join(f"{n}={bit(v)}" for n, v in counter.items())
        print(f"Q{i}: KB entails {text.strip()}: No (countermodel {shown})")`,
    input:
      "Operators: ~ not, & and, | or, -> implies, <-> iff (¬ ∧ ∨ → ⇔ also work)\nKB sentences: (Q -> P) & (P -> ~Q) & (Q | R)\nQueries: R, R -> P, Q -> R",
    output:
      "Operators: ~ not, & and, | or, -> implies, <-> iff\nKB sentences (separate with commas): (Q -> P) & (P -> ~Q) & (Q | R)\nQueries (separate with commas): R, R -> P, Q -> R\n\nP Q R | KB | Q1 | Q2 | Q3\n0 0 0 |  0 |  0 |  1 |  1\n0 0 1 |  1 |  1 |  0 |  1\n0 1 0 |  0 |  0 |  1 |  0\n0 1 1 |  0 |  1 |  0 |  1\n1 0 0 |  0 |  0 |  1 |  1\n1 0 1 |  1 |  1 |  1 |  1\n1 1 0 |  0 |  0 |  1 |  0\n1 1 1 |  0 |  1 |  1 |  1\n\nQ1: KB entails R: Yes\nQ2: KB entails R -> P: No (countermodel P=0, Q=0, R=1)\nQ3: KB entails Q -> R: Yes",
    explanation: [
      "A small recursive-descent parser turns each sentence into a tree. Precedence from strongest to weakest is ~, &, |, ->, <->, and -> groups to the right.",
      "The program collects every symbol and enumerates all 2ⁿ models. It evaluates the KB and each query in each model, printing 1 for true and 0 for false.",
      "Entailment holds exactly when every model with KB = 1 also has query = 1. One row with KB = 1 and query = 0 is a countermodel, and the program prints it.",
      "In the sample the KB is true in two models, (P,Q,R) = (0,0,1) and (1,0,1). R is true in both, so R is entailed. R → P is false in (0,0,1), so it is not.",
    ],
    complexity: { time: "O(2^n · |KB|)", space: "O(n) per model" },
    mistakes: [
      "Treating implication as a biconditional.",
      "Checking only one satisfying model rather than all satisfying models.",
      "Declaring entailment true when the KB has no models; this example has two, so that vacuous case does not arise.",
    ],
    viva: [
      {
        question: "What does KB ⊨ α mean?",
        answer: "Every model that satisfies KB also satisfies α.",
      },
      {
        question: "When is an implication false?",
        answer: "Only when its antecedent is true and its consequent is false.",
      },
      {
        question: "Why does truth-table entailment become expensive?",
        answer: "The number of models doubles with each additional proposition symbol.",
      },
      {
        question: "What is a model in propositional logic?",
        answer: "An assignment of true or false to every proposition symbol.",
      },
      {
        question: "How can you disprove entailment?",
        answer:
          "Find one model that makes the KB true and the query false; that is a countermodel.",
      },
      {
        question: "What is a satisfying model of a knowledge base?",
        answer: "A truth assignment under which every sentence in the knowledge base is true.",
      },
      {
        question: "What does it mean if no model satisfies the KB?",
        answer:
          "The KB is inconsistent. Under the formal definition, it entails every sentence vacuously, so consistency should be checked too.",
      },
    ],
  },
  {
    slug: "first-order-unification",
    title: "Unification in First-Order Logic",
    seoTitle: "First-Order Logic Unification",
    subject: "ai",
    number: "09",
    difficulty: "Core concept",
    time: "30 min",
    summary: "Find a substitution that makes two predicate expressions identical.",
    problem:
      "Read pairs of expressions from the user and unify each pair. Print the most general substitution on success. On failure, give the reason: different predicate names, different numbers of arguments, two different constants, or an occurs-check failure.",
    pseudocode: `UNIFY(x, y, θ)
    x ← WALK(x, θ); y ← WALK(y, θ)
    if x = y: return θ
    if VARIABLE(x): return EXTEND-SUBST(x, y, θ) if ¬OCCURS(x,y,θ)
    if VARIABLE(y): return EXTEND-SUBST(y, x, θ) if ¬OCCURS(y,x,θ)
    if COMPOUND(x) and COMPOUND(y) and NAME(x)=NAME(y) and ARITY(x)=ARITY(y):
        for each argument pair (xi, yi): θ ← UNIFY(xi, yi, θ); if failure return failure
        return θ
    return failure
WALK follows variable bindings; OCCURS recursively checks terms; APPLY-SUBST rewrites the final expression`,
    language: "Python",
    code: `import re
import sys

def ask(prompt):
    value = input(prompt)
    if not sys.stdin.isatty():
        print(value)  # echo piped input so the run reads like a terminal session
    return value.strip()

# Terms: Likes(Ram, y) -> ("Likes", "Ram", "y"). Lowercase names are variables,
# capitalised names are constants, and name(...) is a predicate or function.
TOKEN = re.compile(r"\\s*([A-Za-z_]\\w*|[(),])")

def parse(text):
    tokens = TOKEN.findall(text)
    if "".join(tokens) != re.sub(r"\\s+", "", text):
        raise ValueError(f"Cannot read {text!r}")
    pos = 0
    def term():
        nonlocal pos
        name = tokens[pos]; pos += 1
        if pos < len(tokens) and tokens[pos] == "(":
            pos += 1
            args = [term()]
            while tokens[pos] == ",":
                pos += 1
                args.append(term())
            pos += 1                                   # skip ")"
            return (name, *args)
        return name
    return term()

def is_variable(t):
    return isinstance(t, str) and t[0].islower()

def show(t):
    return t if isinstance(t, str) else t[0] + "(" + ", ".join(show(a) for a in t[1:]) + ")"

def walk(t, theta):
    while is_variable(t) and t in theta:
        t = theta[t]
    return t

def substitute(t, theta):
    t = walk(t, theta)
    return t if isinstance(t, str) else (t[0], *(substitute(a, theta) for a in t[1:]))

def occurs(var, t, theta):
    t = walk(t, theta)
    return var == t or (isinstance(t, tuple) and any(occurs(var, a, theta) for a in t[1:]))

def unify(x, y, theta):
    """Return (substitution, None) on success or (None, reason) on failure."""
    x, y = walk(x, theta), walk(y, theta)
    if x == y:
        return theta, None
    if is_variable(x) or is_variable(y):
        var, value = (x, y) if is_variable(x) else (y, x)
        if occurs(var, value, theta):
            return None, f"occurs check: {var} appears inside {show(substitute(value, theta))}"
        return {**theta, var: value}, None
    if isinstance(x, str) and isinstance(y, str):
        return None, f"constants {x} and {y} are different"
    if isinstance(x, str) or isinstance(y, str):
        return None, f"cannot match constant with {show(y if isinstance(x, str) else x)}"
    if x[0] != y[0]:
        return None, f"different predicate or function names: {x[0]} vs {y[0]}"
    if len(x) != len(y):
        return None, f"{x[0]} has {len(x) - 1} argument(s) in one and {len(y) - 1} in the other"
    for a, b in zip(x[1:], y[1:]):
        theta, reason = unify(a, b, theta)
        if theta is None:
            return None, reason
    return theta, None

print("Lowercase names are variables; capitalised names are constants.")
while True:
    first = ask("\\npsi1 (blank to stop): ")
    if not first:
        break
    second = ask("psi2: ")
    left, right = parse(first), parse(second)
    theta, reason = unify(left, right, {})
    if theta is None:
        print("Unification failed:", reason)
    else:
        pairs = ", ".join(f"{v}/{show(substitute(v, theta))}" for v in sorted(theta))
        print("Unification successful")
        print("Substitution set: {" + pairs + "}")
        print("Unified expression:", show(substitute(left, theta)))`,
    input:
      "Lowercase names are variables; capitalised names are constants.\nEats(x, Apple)      and Eats(Riya, y)\nLikes(Ram, y)       and Likes(x, Raj)\nP(x, y)             and Q(a, f(z))\nLikes(Ram, y)       and Likes(x)\nLikes(Ram, Sita)    and Likes(Ram, Gita)\nKnows(x, x)         and Knows(y, Mother(y))",
    output:
      "Lowercase names are variables; capitalised names are constants.\n\npsi1 (blank to stop): Eats(x, Apple)\npsi2: Eats(Riya, y)\nUnification successful\nSubstitution set: {x/Riya, y/Apple}\nUnified expression: Eats(Riya, Apple)\n\npsi1 (blank to stop): Likes(Ram, y)\npsi2: Likes(x, Raj)\nUnification successful\nSubstitution set: {x/Ram, y/Raj}\nUnified expression: Likes(Ram, Raj)\n\npsi1 (blank to stop): P(x, y)\npsi2: Q(a, f(z))\nUnification failed: different predicate or function names: P vs Q\n\npsi1 (blank to stop): Likes(Ram, y)\npsi2: Likes(x)\nUnification failed: Likes has 2 argument(s) in one and 1 in the other\n\npsi1 (blank to stop): Likes(Ram, Sita)\npsi2: Likes(Ram, Gita)\nUnification failed: constants Sita and Gita are different\n\npsi1 (blank to stop): Knows(x, x)\npsi2: Knows(y, Mother(y))\nUnification failed: occurs check: y appears inside Mother(y)\n\npsi1 (blank to stop): ",
    explanation: [
      "Parse each expression into a tree: Likes(Ram, y) becomes (Likes, Ram, y). A lowercase bare name is a variable; a capitalised name is a constant.",
      "Look up each term in the current substitution first (walk). Identical terms already unify. A variable binds to the other term, unless the occurs check finds the variable inside that term.",
      "Two compound terms unify only if their names and argument counts match. Their arguments are then unified left to right, with each binding carried forward.",
      "The sample run covers the exam cases: success, different predicates (P vs Q), an argument-count mismatch, two different constants (Sita vs Gita), and the occurs check.",
    ],
    complexity: { time: "O(t) for t term nodes", space: "O(t) substitutions and recursion" },
    mistakes: [
      "Forgetting the occurs check, which prevents cyclic substitutions such as ?x = f(?x).",
      "Trying to unify predicates with different names or different numbers of arguments.",
      "Returning a binding without applying earlier substitutions to it.",
    ],
    viva: [
      {
        question: "What is a unifier?",
        answer: "A substitution that makes two logical expressions identical.",
      },
      {
        question: "What is the most general unifier?",
        answer:
          "A unifier that makes only the substitutions necessary, leaving other variables unconstrained.",
      },
      {
        question: "Why is the occurs check needed?",
        answer:
          "It prevents a variable from being replaced by a term that contains that same variable.",
      },
      {
        question: "What is a substitution?",
        answer: "A mapping from variables to terms, such as ?x to Riya.",
      },
      {
        question: "Why must predicate names match?",
        answer:
          "Different predicates describe different relations, so Eats(...) cannot be made identical to Likes(...).",
      },
      {
        question: "Why must arity match?",
        answer:
          "A predicate with a different number of arguments has a different structure and cannot unify.",
      },
      {
        question: "What does it mean for a unifier to be most general?",
        answer:
          "It makes the expressions identical while imposing no extra bindings beyond those required.",
      },
    ],
  },
  {
    slug: "forward-chaining-crime-knowledge-base",
    title: "Forward Chaining for the Crime Knowledge Base",
    seoTitle: "Forward Chaining Inference",
    subject: "ai",
    number: "10",
    difficulty: "Challenge",
    time: "35 min",
    summary:
      "Apply first-order Horn rules repeatedly until the knowledge base proves Robert is criminal.",
    problem:
      "Read facts, Horn rules and a query from the user, then use forward chaining to decide whether the query follows. Sample: it is a crime for an American to sell weapons to a hostile nation; A is an enemy of America and owns missile M1; missiles are weapons; Robert sold A all its missiles; Robert is American. Prove Criminal(Robert).",
    pseudocode: `FORWARD-CHAIN(KB, rules, query)
    repeat:
        new ← empty set
        for each rule (p1 ∧ … ∧ pn ⇒ q) in rules:
            for each θ such that SUBST(θ, p1 ∧ … ∧ pn) matches facts in KB:
                q′ ← SUBST(θ, q)
                if q′ is not in KB or new: add q′ to new
        if new is empty: return NOT-PROVED
        add new to KB
        if query ∈ KB: return PROVED`,
    language: "Python",
    code: `import re
import sys

def ask(prompt):
    value = input(prompt)
    if not sys.stdin.isatty():
        print(value)  # echo piped input so the run reads like a terminal session
    return value.strip()

ATOM = re.compile(r"\\s*([A-Za-z_]\\w*)\\s*\\(([^()]*)\\)\\s*")

def parse_atom(text):
    """Missile(x) -> ("Missile", "?x"). Lowercase arguments are variables."""
    match = ATOM.fullmatch(text)
    if not match:
        raise ValueError(f"Not an atom: {text!r}")
    args = [a.strip() for a in match.group(2).split(",") if a.strip()]
    return (match.group(1),) + tuple("?" + a if a[0].islower() else a for a in args)

def parse_rule(text):
    """'A(x) & B(x) => C(x)' -> ([A(?x), B(?x)], C(?x))"""
    left, right = re.split(r"=>|->|→|⇒", text, maxsplit=1)
    premises = [parse_atom(p) for p in re.split(r"&|∧|\\^", left)]
    return premises, parse_atom(right)

def is_variable(term):
    return isinstance(term, str) and term.startswith("?")

def unify(pattern, fact, bindings):
    """Match a premise (may contain variables) against a ground fact."""
    if len(pattern) != len(fact) or pattern[0] != fact[0]:
        return None
    result = dict(bindings)
    for p, f in zip(pattern[1:], fact[1:]):
        if is_variable(p):
            if result.setdefault(p, f) != f:
                return None       # variable already bound to a different constant
        elif p != f:
            return None
    return result

def match_all(premises, facts, bindings):
    if not premises:
        yield bindings
        return
    for fact in sorted(facts):
        result = unify(premises[0], fact, bindings)
        if result is not None:
            yield from match_all(premises[1:], facts, result)

def substitute(atom, bindings):
    return tuple(bindings.get(term, term) for term in atom)

def show(fact):
    return fact[0] + "(" + ", ".join(fact[1:]) + ")"

def show_facts(facts):
    return "[" + ", ".join(show(f) for f in sorted(facts)) + "]"

def forward_chain(facts, rules, query):
    facts = set(facts)
    print("\\n--- STARTING FORWARD CHAINING INFERENCE ---")
    print("Initial Facts (KB):", show_facts(facts))
    if query in facts:
        return True
    iteration = 0
    while True:
        iteration += 1
        print(f"\\n--- Iteration {iteration} ---")
        new = set()
        for number, (premises, conclusion) in enumerate(rules, start=1):
            for bindings in match_all(premises, facts, {}):
                inferred = substitute(conclusion, bindings)
                if inferred not in facts and inferred not in new:
                    theta = ", ".join(f"{v[1:]}={c}" for v, c in sorted(bindings.items()))
                    print(f"Rule {number} {{{theta}}} => {show(inferred)}")
                    new.add(inferred)
        if not new:
            print("No new facts can be inferred.")
            return False
        facts.update(new)
        print("Facts added:", show_facts(new))
        if query in facts:
            return True

print("Lowercase arguments are variables; capitalised arguments are constants.")
facts = {parse_atom(f) for f in ask("Facts (separate with ;): ").split(";") if f.strip()}
rules = [parse_rule(r) for r in ask("Rules (separate with ;): ").split(";") if r.strip()]
query = parse_atom(ask("Query: "))

if forward_chain(facts, rules, query):
    print(f"\\nSUCCESS: {show(query)} has been proven!")
else:
    print(f"\\nFAILURE: {show(query)} cannot be proven.")`,
    input:
      "Lowercase arguments are variables; capitalised arguments are constants.\nFacts: American(Robert); Owns(A, M1); Missile(M1); Enemy(A, America)\nRule 1: Missile(x) => Weapon(x)\nRule 2: Enemy(x, America) => Hostile(x)\nRule 3: Missile(x) & Owns(A, x) => Sells(Robert, x, A)\nRule 4: American(x) & Weapon(y) & Sells(x, y, z) & Hostile(z) => Criminal(x)\nQuery: Criminal(Robert)",
    output:
      "Lowercase arguments are variables; capitalised arguments are constants.\nFacts (separate with ;): American(Robert); Owns(A, M1); Missile(M1); Enemy(A, America)\nRules (separate with ;): Missile(x) => Weapon(x); Enemy(x, America) => Hostile(x); Missile(x) & Owns(A, x) => Sells(Robert, x, A); American(x) & Weapon(y) & Sells(x, y, z) & Hostile(z) => Criminal(x)\nQuery: Criminal(Robert)\n\n--- STARTING FORWARD CHAINING INFERENCE ---\nInitial Facts (KB): [American(Robert), Enemy(A, America), Missile(M1), Owns(A, M1)]\n\n--- Iteration 1 ---\nRule 1 {x=M1} => Weapon(M1)\nRule 2 {x=A} => Hostile(A)\nRule 3 {x=M1} => Sells(Robert, M1, A)\nFacts added: [Hostile(A), Sells(Robert, M1, A), Weapon(M1)]\n\n--- Iteration 2 ---\nRule 4 {x=Robert, y=M1, z=A} => Criminal(Robert)\nFacts added: [Criminal(Robert)]\n\nSUCCESS: Criminal(Robert) has been proven!",
    explanation: [
      "Start with the four stated facts. Each Horn rule has premises joined by AND and one conclusion.",
      "In each iteration, match every rule's premises against the known facts. The substitution θ must bind each variable consistently across all premises; SUBST(θ, conclusion) gives the new fact.",
      "Iteration 1 can fire Rules 1–3 because their premises are initial facts. Rule 4 needs Weapon(M1), Sells(Robert, M1, A) and Hostile(A), so it fires only in Iteration 2.",
      "Stop as soon as the query is known, or when an iteration adds no new facts.",
    ],
    complexity: { time: "O(I · R · F^k) in this simple matcher", space: "O(F + I) facts" },
    mistakes: [
      "Adding a conclusion when only some of its rule premises match.",
      "Allowing one variable to bind to different constants in different premises.",
      "Repeating without checking whether an inferred fact is already known.",
    ],
    viva: [
      {
        question: "What is forward chaining?",
        answer:
          "A data-driven inference method that starts from known facts and repeatedly applies rules to derive new facts.",
      },
      {
        question: "What is a Horn clause?",
        answer:
          "A clause with at most one positive literal; it can be written as premises implying one conclusion.",
      },
      {
        question: "When does this forward-chaining process stop?",
        answer: "When an iteration adds no new facts.",
      },
      {
        question: "Why is forward chaining called data-driven?",
        answer:
          "It begins with available facts and uses them to determine which rule conclusions can be derived.",
      },
      {
        question: "What is a substitution in a rule match?",
        answer:
          "A consistent assignment of variables to constants or terms that makes the rule premises match known facts.",
      },
      {
        question: "Why are inferred facts stored in a set?",
        answer:
          "To avoid adding duplicate facts and to make the no-new-facts stopping condition clear.",
      },
      {
        question: "Which fact directly makes A hostile in this example?",
        answer: "Enemy(A, America), together with the rule that enemies of America are hostile.",
      },
    ],
  },
  {
    slug: "first-order-resolution-john-likes-peanuts",
    title: "Resolution in First-Order Logic",
    seoTitle: "First-Order Logic Resolution",
    subject: "ai",
    number: "11",
    difficulty: "Challenge",
    time: "35 min",
    summary:
      "Convert the relevant knowledge to clauses and resolve the negated query to contradiction.",
    problem:
      "Use the reference knowledge base: John likes every food; apples and vegetables are food; anything Anil eats while Anil is alive is food; Anil eats peanuts and is alive; Harry eats what Anil eats; alive implies not killed; not killed implies alive. Prove Likes(John, Peanuts) by refutation.",
    pseudocode: `RESOLUTION-PROVE(KB, query)
    clauses ← CNF(KB) ∪ CNF(¬query)
    support ← clauses that came from ¬query
    while support is not empty:
        C ← remove first clause from support
        for each clause D in clauses:
            for each resolvent R of C and D:
                if R is the empty clause: return PROVED
                if R is new: add R to clauses and to support
    return NOT-PROVED`,
    language: "Python",
    code: `def negate(literal):
    return literal[1:] if literal.startswith("~") else "~" + literal

def resolvents(left, right):
    """All clauses formed by cancelling one complementary literal pair."""
    for literal in sorted(left):
        if negate(literal) in right:
            yield (left - {literal}) | (right - {negate(literal)})

def show(clause):
    return " v ".join(sorted(clause, key=lambda l: l.lstrip("~"))) if clause else "{} (empty clause)"

# Clause form. Universal rules are instantiated (x/Anil, y/Peanuts) for this proof.
kb = [
    ({"~Alive(Anil)", "~Killed(Anil)"},                         "Alive(x) -> ~Killed(x)"),
    ({"~Eats(Anil,Peanuts)", "Killed(Anil)", "Food(Peanuts)"},  "Eats(x,y) ^ ~Killed(x) -> Food(y)"),
    ({"~Food(Peanuts)", "Likes(John,Peanuts)"},                 "Food(x) -> Likes(John,x)"),
    ({"Eats(Anil,Peanuts)"},                                    "fact"),
    ({"Alive(Anil)"},                                           "fact"),
]
query = "Likes(John,Peanuts)"

clauses = [frozenset(c) for c, _ in kb] + [frozenset({negate(query)})]
parents = {}
print("Clauses:")
for i, (clause, source) in enumerate(kb, start=1):
    print(f"  C{i}: {show(clause)}    [{source}]")
print(f"  C{len(clauses)}: {show(clauses[-1])}    [negated query]")

# Set-of-support resolution: every step uses the negated query or a clause derived from it.
support = [len(clauses) - 1]
found = None
while support and found is None:
    i = support.pop(0)
    for j in range(len(clauses)):
        for new in resolvents(clauses[i], clauses[j]):
            if new in clauses:
                continue
            clauses.append(frozenset(new))
            parents[len(clauses) - 1] = (i, j)
            support.append(len(clauses) - 1)
            if not new:
                found = len(clauses) - 1
                break
        if found is not None:
            break

def proof(k):
    if k in parents:
        a, b = parents[k]
        yield from proof(a)
        yield from proof(b)
        yield k

if found is None:
    print("No contradiction: the query is not entailed.")
else:
    print("Resolution steps:")
    steps = list(dict.fromkeys(proof(found)))
    label = {k: k + 1 for k in range(len(kb) + 1)}  # original clauses keep C1..C6
    for n, k in enumerate(steps, start=len(kb) + 2):
        label[k] = n
    for k in steps:
        a, b = parents[k]
        print(f"  C{label[a]} + C{label[b]} => C{label[k]}: {show(clauses[k])}")
    print(f"Empty clause derived, so {query} is entailed.")`,
    input:
      "Proof-relevant facts: Eats(Anil, Peanuts), Alive(Anil)\nRules: Alive(x) → ¬Killed(x); Eats(x, y) ∧ ¬Killed(x) → Food(y); Food(x) → Likes(John, x)\nNegated query: ¬Likes(John, Peanuts)",
    output:
      "Clauses:\n  C1: ~Alive(Anil) v ~Killed(Anil)    [Alive(x) -> ~Killed(x)]\n  C2: ~Eats(Anil,Peanuts) v Food(Peanuts) v Killed(Anil)    [Eats(x,y) ^ ~Killed(x) -> Food(y)]\n  C3: ~Food(Peanuts) v Likes(John,Peanuts)    [Food(x) -> Likes(John,x)]\n  C4: Eats(Anil,Peanuts)    [fact]\n  C5: Alive(Anil)    [fact]\n  C6: ~Likes(John,Peanuts)    [negated query]\nResolution steps:\n  C6 + C3 => C7: ~Food(Peanuts)\n  C7 + C2 => C8: ~Eats(Anil,Peanuts) v Killed(Anil)\n  C8 + C1 => C9: ~Alive(Anil) v ~Eats(Anil,Peanuts)\n  C9 + C4 => C10: ~Alive(Anil)\n  C10 + C5 => C11: {} (empty clause)\nEmpty clause derived, so Likes(John,Peanuts) is entailed.",
    stateTree: `                ~Likes(John,Peanuts)    ~Food(Peanuts) v Likes(John,Peanuts)
                            \\                  /
                             ~Food(Peanuts)      ~Eats(Anil,Peanuts) v Food(Peanuts) v Killed(Anil)
                                     \\                /
                       ~Eats(Anil,Peanuts) v Killed(Anil)      ~Alive(Anil) v ~Killed(Anil)
                                          \\                    /
                              ~Alive(Anil) v ~Eats(Anil,Peanuts)      Eats(Anil,Peanuts)
                                                \\                     /
                                                   ~Alive(Anil)      Alive(Anil)
                                                          \\          /
                                                        {} empty clause

Each step cancels one complementary pair of literals.`,
    explanation: [
      "Convert each implication to a disjunction: A → B becomes ¬A ∨ B. Instantiate the universal variables with x/Anil and y/Peanuts, then add the negated query ¬Likes(John, Peanuts).",
      "Set-of-support resolution only resolves clauses that come from the negated query, which keeps the search focused on the goal.",
      "The proof runs ¬Likes → ¬Food(Peanuts) → ¬Eats ∨ Killed → ¬Alive ∨ ¬Eats → ¬Alive → empty clause. The contradiction shows that KB ∧ ¬query is unsatisfiable, so KB entails Likes(John, Peanuts).",
      "The apple, vegetable and Harry clauses are valid premises but are not needed for this proof, so they are left out to keep the trace readable.",
    ],
    complexity: {
      time: "Exponential in the number of clauses in the worst case",
      space: "O(number of generated clauses)",
    },
    mistakes: [
      "Forgetting to negate the query before beginning a refutation proof.",
      "Resolving literals with the same sign instead of complementary signs.",
      "Calling this small ground-clause demonstration a complete first-order resolution engine; general FOL resolution also needs variable standardization and unification.",
    ],
    viva: [
      {
        question: "How does proof by refutation establish a conclusion?",
        answer:
          "Add the negation of the conclusion to the premises and derive a contradiction, represented by the empty clause.",
      },
      {
        question: "What is a resolvent?",
        answer:
          "The clause formed by removing a pair of complementary literals from two clauses and combining the remaining literals.",
      },
      {
        question: "Why is unification needed in first-order resolution?",
        answer:
          "It finds substitutions that make complementary predicates match even when their arguments contain variables.",
      },
      {
        question: "Why do we add the negated query?",
        answer:
          "The proof tries to show that the premises together with the negated claim are inconsistent.",
      },
      {
        question: "What does the empty clause represent?",
        answer: "A contradiction: no literal remains that could make the clause true.",
      },
      {
        question: "What is clause form?",
        answer:
          "A knowledge-base representation as a conjunction of clauses, where each clause is a disjunction of literals.",
      },
      {
        question: "Is this sample a general first-order resolution engine?",
        answer:
          "No. It demonstrates the proof chain with ground clauses; a general engine must also standardize variables apart and unify literals.",
      },
    ],
  },
  {
    slug: "alpha-beta-pruning",
    title: "Alpha-Beta Pruning for the Minimax Game Tree",
    seoTitle: "Alpha-Beta Pruning Game Search",
    subject: "ai",
    number: "12",
    difficulty: "Core concept",
    time: "30 min",
    summary:
      "Compute the minimax value while skipping branches that cannot change the final decision.",
    problem:
      "Evaluate the supplied game tree with a MAX root, alternating MIN and MAX levels, and left-to-right traversal. Leaf utilities from left to right are 10, 9, 14, 18, 5, 4, 50, 3. Report the root value, selected first branch, and pruned leaves.",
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
    language: "Python",
    code: `def leaves(node):
    if isinstance(node, int): return [node]
    return [value for child in node for value in leaves(child)]

def show_pruned(node):
    """A single pruned leaf prints as 18; a pruned subtree as (50,3)."""
    if isinstance(node, int): return str(node)
    return "(" + ",".join(map(str, leaves(node))) + ")"

def alpha_beta(node, maximizing, alpha, beta, pruned):
    if isinstance(node, int):
        return node, []

    best = float("-inf") if maximizing else float("inf")
    best_path = []
    for index, child in enumerate(node):
        value, path = alpha_beta(child, not maximizing, alpha, beta, pruned)
        better = value > best if maximizing else value < best
        if better:
            best, best_path = value, [index] + path

        if maximizing:
            alpha = max(alpha, best)      # MAX updates alpha
        else:
            beta = min(beta, best)        # MIN updates beta
        if alpha >= beta:                 # cutoff: skip the remaining children
            pruned.extend(node[index + 1:])
            break
    return best, best_path

tree = (((10, 9), (14, 18)), ((5, 4), (50, 3)))  # MAX -> MIN -> MAX -> leaves
pruned = []
value, path = alpha_beta(tree, True, float("-inf"), float("inf"), pruned)
print("Root value:", value)
print("Best first branch:", "left" if path[0] == 0 else "right")
print("Pruned leaves: [" + ", ".join(show_pruned(p) for p in pruned) + "]")`,
    input:
      "Tree levels: MAX → MIN → MAX\nLeaf utilities, left to right: 10, 9, 14, 18, 5, 4, 50, 3",
    output: "Root value: 10\nBest first branch: left\nPruned leaves: [18, (50,3)]",
    stateTree:
      "                       MAX=10\n                   /             \\\n              MIN=10               MIN≤5  ══╳\n             /      \\              /      \\\n         MAX=10    MAX≥14          5,4      (50,3) ══╳\n          / \\      / ══╳\n        10   9    14   18 [pruned]\n\nDouble lines mark pruned branches.",
    explanation: [
      "Evaluate the left subtree first. At the second MAX node, 14 is already above the MIN node's bound of 10, so 18 is pruned.",
      "The root MAX obtains α = 10. In the right subtree, the first MAX node returns 5, so its parent MIN node has β = 5.",
      "Because β ≤ α, the remaining branch containing leaves 50 and 3 is pruned; the root value stays 10 and its best branch is left.",
    ],
    complexity: {
      time: "Best case O(b^(d/2)); worst case O(b^d)",
      space: "O(d) with depth-first traversal",
    },
    mistakes: [
      "Using the wrong cutoff condition: MAX cuts when α ≥ β; MIN cuts when β ≤ α.",
      "Updating α at a MIN node or β at a MAX node.",
      "Changing leaf traversal order without updating the expected pruned branch.",
    ],
    viva: [
      {
        question: "What does α represent?",
        answer: "The best value MAX can guarantee along the path explored so far.",
      },
      {
        question: "What does β represent?",
        answer: "The best value MIN can guarantee along the path explored so far.",
      },
      {
        question: "Does alpha-beta pruning change the minimax result?",
        answer:
          "No. It skips branches that cannot influence the result, so the selected move remains the same.",
      },
      {
        question: "When does a MAX node prune the rest of its children?",
        answer: "When α is greater than or equal to β.",
      },
      {
        question: "When does a MIN node prune the rest of its children?",
        answer: "When β is less than or equal to α.",
      },
      {
        question: "Why does leaf order affect pruning?",
        answer:
          "Good moves found early tighten the bounds sooner, allowing more branches to be skipped.",
      },
      {
        question: "What is the best-case time improvement for alpha-beta?",
        answer:
          "With ideal move ordering, it can reduce the effective search from O(b^d) to about O(b^(d/2)).",
      },
    ],
  },
  {
    slug: "tic-tac-toe-minimax-alpha-beta",
    title: "Tic Tac Toe with Minimax and Alpha-Beta Pruning",
    seoTitle: "Tic Tac Toe Minimax with Alpha-Beta",
    subject: "ai",
    number: "13",
    difficulty: "Challenge",
    time: "35 min",
    summary:
      "Search the full Tic Tac Toe game tree with minimax, then prune it with alpha-beta and compare the work.",
    problem:
      "Build a Tic Tac Toe agent that picks moves with minimax: X is MAX and O is MIN, with utility +1 for an X win, −1 for an O win and 0 for a draw. Show how alpha-beta pruning cuts the search by counting the nodes visited from the empty board with and without pruning. Then let two alpha-beta agents play a full game.",
    pseudocode: `ALPHA-BETA(board, maximizing, α, β)
    if board is terminal: return UTILITY(board)      // +1, −1 or 0
    if maximizing:
        value ← −∞
        for each empty cell:
            value ← max(value, ALPHA-BETA(board + X, false, α, β))
            α ← max(α, value)
            if α ≥ β: break                          // MIN will avoid this branch
    else:
        value ← +∞
        for each empty cell:
            value ← min(value, ALPHA-BETA(board + O, true, α, β))
            β ← min(β, value)
            if α ≥ β: break                          // MAX will avoid this branch
    return value

BEST-MOVE(board, player)
    return the empty cell whose ALPHA-BETA value is best for player`,
    language: "Python",
    code: `import math

LINES = ((0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),(2,5,8),(0,4,8),(2,4,6))

def winner(board):
    for a, b, c in LINES:
        if board[a] != "-" and board[a] == board[b] == board[c]:
            return board[a]
    return None

def utility(board):
    """+1 if X (MAX) wins, -1 if O (MIN) wins, 0 for a draw."""
    return {"X": 1, "O": -1}.get(winner(board), 0)

def terminal(board):
    return winner(board) is not None or "-" not in board

def minimax(board, maximizing, stats):
    stats["nodes"] += 1
    if terminal(board):
        return utility(board)
    values = []
    for i in range(9):
        if board[i] == "-":
            board[i] = "X" if maximizing else "O"
            values.append(minimax(board, not maximizing, stats))
            board[i] = "-"
    return max(values) if maximizing else min(values)

def alphabeta(board, maximizing, alpha, beta, stats):
    stats["nodes"] += 1
    if terminal(board):
        return utility(board)
    best = -math.inf if maximizing else math.inf
    for i in range(9):
        if board[i] != "-":
            continue
        board[i] = "X" if maximizing else "O"
        value = alphabeta(board, not maximizing, alpha, beta, stats)
        board[i] = "-"
        if maximizing:
            best = max(best, value); alpha = max(alpha, best)
        else:
            best = min(best, value); beta = min(beta, best)
        if alpha >= beta:
            break                      # prune the remaining moves
    return best

def best_move(board, player, stats):
    """Choose the first move with the best alpha-beta value for player."""
    maximizing = player == "X"
    best, choice = (-math.inf if maximizing else math.inf), None
    alpha, beta = -math.inf, math.inf
    for i in range(9):
        if board[i] != "-":
            continue
        board[i] = player
        value = alphabeta(board, not maximizing, alpha, beta, stats)
        board[i] = "-"
        if (maximizing and value > best) or (not maximizing and value < best):
            best, choice = value, i
        if maximizing: alpha = max(alpha, best)
        else: beta = min(beta, best)
    return choice, best

def show(board):
    for i in (0, 3, 6):
        print(" " + " | ".join(board[i:i + 3]))

# 1) Effect of pruning: evaluate the empty board both ways.
empty = ["-"] * 9
plain, pruned = {"nodes": 0}, {"nodes": 0}
value_plain = minimax(empty, True, plain)
value_pruned = alphabeta(empty, True, -math.inf, math.inf, pruned)
print(f"Minimax:    value {value_plain}, nodes visited {plain['nodes']}")
print(f"Alpha-beta: value {value_pruned}, nodes visited {pruned['nodes']}")

# 2) Play a full game: agent X (MAX) against agent O (MIN), both using alpha-beta.
board, player = ["-"] * 9, "X"
print("\\nGame: X = MAX agent, O = MIN agent")
while not terminal(board):
    stats = {"nodes": 0}
    move, value = best_move(board, player, stats)
    board[move] = player
    print(f"{player} plays ({move // 3 + 1},{move % 3 + 1})  value={value}  nodes={stats['nodes']}")
    player = "O" if player == "X" else "X"
show(board)
print("Result:", f"{winner(board)} wins" if winner(board) else "Draw")`,
    input:
      "Start: empty 3 × 3 board\nX = MAX agent (moves first), O = MIN agent\nUtility: X win = +1, O win = −1, draw = 0",
    output:
      "Minimax:    value 0, nodes visited 549946\nAlpha-beta: value 0, nodes visited 18297\n\nGame: X = MAX agent, O = MIN agent\nX plays (1,1)  value=0  nodes=18296\nO plays (2,2)  value=0  nodes=2337\nX plays (1,2)  value=0  nodes=843\nO plays (1,3)  value=0  nodes=74\nX plays (3,1)  value=0  nodes=63\nO plays (2,1)  value=0  nodes=16\nX plays (2,3)  value=0  nodes=9\nO plays (3,2)  value=0  nodes=4\nX plays (3,3)  value=0  nodes=1\n X | X | O\n O | O | X\n X | O | X\nResult: Draw",
    explanation: [
      "Minimax assumes both players play perfectly. MAX picks the child with the highest value and MIN the lowest, so values are backed up from the terminal boards.",
      "Alpha-beta keeps two bounds: α is the best value MAX can already guarantee, β the best for MIN. When α ≥ β, the remaining moves at that node cannot change the decision and are skipped.",
      "From the empty board, plain minimax visits 549,946 nodes and alpha-beta visits 18,297. Both return value 0, because pruning never changes the result.",
      "Two perfect agents always draw at Tic Tac Toe, which is why every move in the game shows value 0.",
    ],
    complexity: {
      time: "Minimax O(b^m); alpha-beta O(b^(m/2)) with ideal move ordering (b ≤ 9, m ≤ 9)",
      space: "O(m) recursion depth",
    },
    mistakes: [
      "Returning the best value instead of the best move from the root.",
      "Forgetting to undo the trial move after the recursive call.",
      "Swapping the α and β updates: MAX updates α, MIN updates β.",
      "Expecting alpha-beta to change the chosen value; it only reduces the number of nodes searched.",
    ],
    viva: [
      {
        question: "What is the utility function here?",
        answer:
          "+1 when X wins, −1 when O wins and 0 for a draw, evaluated only at terminal boards.",
      },
      {
        question: "Why is Tic Tac Toe suitable for full minimax?",
        answer:
          "Its game tree is small: under 550,000 nodes from the empty board, so every line can be searched to the end.",
      },
      {
        question: "How does alpha-beta optimize minimax for this game?",
        answer:
          "It skips moves that cannot affect the decision. Here the work drops from 549,946 nodes to 18,297 with the same result.",
      },
      {
        question: "What do α and β mean?",
        answer:
          "α is the best value MAX can guarantee so far on the path; β is the best (lowest) value MIN can guarantee.",
      },
      {
        question: "When is a branch pruned?",
        answer:
          "When α ≥ β at a node: the opponent already has a better option elsewhere, so this node will never be reached in perfect play.",
      },
      {
        question: "Why does move ordering matter?",
        answer:
          "If strong moves are tried first, the bounds tighten early and more branches are pruned, approaching O(b^(m/2)).",
      },
      {
        question: "What is the result of perfect play?",
        answer: "A draw, which is why the root value is 0.",
      },
    ],
  },
  {
    slug: "pyramid-tic-tac-toe-two-agents",
    title: "Pyramid Tic Tac Toe using Two Agents",
    seoTitle: "Pyramid Tic Tac Toe with Two AI Agents",
    subject: "ai",
    number: "14",
    difficulty: "Challenge",
    time: "35 min",
    summary:
      "Let a minimax agent and a rule-based agent play Tic Tac Toe on a 1-3-5 pyramid board.",
    problem:
      "The board is a pyramid: one square on top, three in the middle and five at the base. Two agents take turns marking X and O, and the first to get three in a row horizontally, vertically or diagonally wins. Agent X uses minimax with alpha-beta pruning; agent O uses rules (win, else block, else a fixed cell priority). Find the winning lines from the board's geometry and play a full game.",
    pseudocode: `PLACE cells on a 5-column grid: row 0 → column 2; row 1 → 1..3; row 2 → 0..4
LINES ← every 3 consecutive cells in direction (0,1), (1,0), (1,1) or (1,−1)

MINIMAX-AGENT(board, X):  return the cell with the highest ALPHA-BETA value
RULE-AGENT(board, O):
    if O can complete a line: take that cell
    else if X can complete a line: block that cell
    else take the first free cell in PRIORITY order

PLAY():
    player ← X
    while no winner and a cell is free:
        cell ← agent[player](board, player); mark it; show the board
        switch player
    report the winner or a draw`,
    language: "Python",
    code: `import math

# Pyramid board: 1 cell on top, 3 in the middle, 5 at the base.
# Cells are placed on a 5-column grid so that lines can be found geometrically.
CELLS = [(0, 2), (1, 1), (1, 2), (1, 3), (2, 0), (2, 1), (2, 2), (2, 3), (2, 4)]
INDEX = {pos: i for i, pos in enumerate(CELLS)}

def find_lines():
    """Every set of 3 cells in a row horizontally, vertically or diagonally."""
    lines = []
    for (r, c) in CELLS:
        for dr, dc in ((0, 1), (1, 0), (1, 1), (1, -1)):
            line = [(r + k * dr, c + k * dc) for k in range(3)]
            if all(p in INDEX for p in line):
                lines.append(tuple(INDEX[p] for p in line))
    return lines

LINES = find_lines()

def winner(board):
    for a, b, c in LINES:
        if board[a] != "." and board[a] == board[b] == board[c]:
            return board[a]
    return None

def terminal(board):
    return winner(board) is not None or "." not in board

def free(board):
    return [i for i, v in enumerate(board) if v == "."]

# Agent 1 (X): minimax with alpha-beta pruning.
def alphabeta(board, maximizing, alpha, beta):
    w = winner(board)
    if w or "." not in board:
        return {"X": 1, "O": -1}.get(w, 0)
    best = -math.inf if maximizing else math.inf
    for i in free(board):
        board[i] = "X" if maximizing else "O"
        value = alphabeta(board, not maximizing, alpha, beta)
        board[i] = "."
        if maximizing:
            best = max(best, value); alpha = max(alpha, best)
        else:
            best = min(best, value); beta = min(beta, best)
        if alpha >= beta:
            break
    return best

def minimax_agent(board, mark):
    scores = []
    for i in free(board):
        board[i] = mark
        scores.append((alphabeta(board, mark == "O", -math.inf, math.inf), i))
        board[i] = "."
    return max(scores)[1] if mark == "X" else min(scores)[1]

# Agent 2 (O): simple rule-based agent: win, else block, else cell priority.
PRIORITY = (2, 6, 1, 3, 5, 7, 0, 4, 8)

def completing_move(board, mark):
    for i in free(board):
        board[i] = mark
        won = winner(board) == mark
        board[i] = "."
        if won:
            return i
    return None

def rule_agent(board, mark):
    other = "X" if mark == "O" else "O"
    for move in (completing_move(board, mark), completing_move(board, other)):
        if move is not None:
            return move
    return next(i for i in PRIORITY if board[i] == ".")

def show(board):
    rows = [board[0:1], board[1:4], board[4:9]]
    for depth, row in enumerate(rows):
        print("      " * (2 - depth) + "   ".join(f"[{v}]" for v in row))

print("Winning lines (cells numbered 1-9, top to bottom):")
print(", ".join("-".join(str(i + 1) for i in line) for line in LINES))

board = ["."] * 9
agents = {"X": ("Minimax agent", minimax_agent), "O": ("Rule agent", rule_agent)}
player = "X"
while not terminal(board):
    name, agent = agents[player]
    move = agent(board, player)
    board[move] = player
    print(f"\\n{name} {player} marks cell {move + 1}")
    show(board)
    player = "O" if player == "X" else "X"
print("\\nResult:", f"{winner(board)} wins" if winner(board) else "Draw")`,
    input:
      "Board: 1-3-5 pyramid, cells numbered 1-9 from top to bottom\nAgent X: minimax with alpha-beta (moves first)\nAgent O: win, else block, else priority 3, 7, 2, 4, 6, 8, 1, 5, 9",
    output:
      "Winning lines (cells numbered 1-9, top to bottom):\n1-3-7, 1-4-9, 1-2-5, 2-3-4, 5-6-7, 6-7-8, 7-8-9\n\nMinimax agent X marks cell 7\n            [.]\n      [.]   [.]   [.]\n[.]   [.]   [X]   [.]   [.]\n\nRule agent O marks cell 3\n            [.]\n      [.]   [O]   [.]\n[.]   [.]   [X]   [.]   [.]\n\nMinimax agent X marks cell 9\n            [.]\n      [.]   [O]   [.]\n[.]   [.]   [X]   [.]   [X]\n\nRule agent O marks cell 8\n            [.]\n      [.]   [O]   [.]\n[.]   [.]   [X]   [O]   [X]\n\nMinimax agent X marks cell 5\n            [.]\n      [.]   [O]   [.]\n[X]   [.]   [X]   [O]   [X]\n\nRule agent O marks cell 6\n            [.]\n      [.]   [O]   [.]\n[X]   [O]   [X]   [O]   [X]\n\nMinimax agent X marks cell 1\n            [X]\n      [.]   [O]   [.]\n[X]   [O]   [X]   [O]   [X]\n\nRule agent O marks cell 2\n            [X]\n      [O]   [O]   [.]\n[X]   [O]   [X]   [O]   [X]\n\nMinimax agent X marks cell 4\n            [X]\n      [O]   [O]   [X]\n[X]   [O]   [X]   [O]   [X]\n\nResult: X wins",
    stateTree: `Board and cell numbers
            [1]
      [2]   [3]   [4]
[5]   [6]   [7]   [8]   [9]

Winning lines
  Horizontal: 2-3-4, 5-6-7, 6-7-8, 7-8-9
  Vertical:   1-3-7
  Diagonal:   1-2-5, 1-4-9

Move 7: X takes cell 1 and threatens both 1-2-5 and 1-4-9 (a fork).
O can block only one line, so X completes the other at move 9.`,
    explanation: [
      "Placing the pyramid on a 5-column grid turns rows, columns and diagonals into simple coordinate steps. find_lines() keeps every run of three cells that are all on the board, which gives 7 winning lines.",
      "The two agents are separate functions with the same interface (board, mark) → cell, so the game loop does not care how each one decides.",
      "The minimax agent searches to the end of the game. The rule agent only looks one move ahead, so it cannot see a fork coming.",
      "At move 7, X takes cell 1 and threatens lines 1-2-5 and 1-4-9 at once. O blocks one and X wins on the other.",
    ],
    complexity: {
      time: "Minimax agent: at most 9! board orderings, reduced by pruning; rule agent: O(c · L) per move",
      space: "O(9) recursion depth",
    },
    mistakes: [
      "Copying the 3 × 3 win list; the pyramid has a different set of 7 lines.",
      "Laying the rows out left-aligned, which breaks the vertical and diagonal lines.",
      "Letting the rule agent block before checking its own winning move.",
      "Forgetting to stop the game as soon as a player wins.",
    ],
    viva: [
      {
        question: "How many winning lines does the pyramid board have?",
        answer: "Seven: four horizontal, one vertical and two diagonal.",
      },
      {
        question: "Why put the cells on a 5-column grid?",
        answer:
          "It gives each cell coordinates, so lines can be found by stepping in fixed directions instead of being listed by hand.",
      },
      {
        question: "How do the two agents differ?",
        answer:
          "X searches the whole game tree with minimax and alpha-beta. O uses fixed rules that look only one move ahead.",
      },
      {
        question: "Why does the rule-based agent lose?",
        answer:
          "It cannot see a fork. Once X threatens two lines at once, blocking one still leaves the other open.",
      },
      {
        question: "What is a fork?",
        answer: "A move that creates two winning threats at the same time.",
      },
      {
        question: "What makes this a multi-agent environment?",
        answer:
          "Two agents act in turn on a shared board, and each one's best action depends on the other's moves.",
      },
      {
        question: "Is the environment deterministic and fully observable?",
        answer: "Yes. Both agents see the whole board, and every move has a single certain result.",
      },
    ],
  },
  {
    slug: "water-jug-dfs",
    title: "Water Jug Problem using Depth-First Search",
    seoTitle: "Water Jug Problem Depth-First Search",
    subject: "ai",
    number: "15",
    difficulty: "Core concept",
    time: "25 min",
    summary:
      "Search jug states with DFS to measure exactly 2 litres using a 4-litre and a 3-litre jug.",
    problem:
      "You have a 4-litre jug A and a 3-litre jug B with no markings, and a pump to fill them. Starting with both empty, use Depth-First Search to reach a state where jug A holds exactly 2 litres. The actions are: fill a jug, empty a jug, or pour one jug into the other until the source is empty or the target is full.",
    pseudocode: `DFS(start)
    stack ← [(start, [])]; visited ← ∅
    while stack is not empty:
        (state, path) ← POP(stack)
        if state ∈ visited: continue
        add state to visited
        if A(state) = 2: return path
        for each (action, next) in SUCCESSORS(state), in reverse order:
            if next ∉ visited: PUSH(stack, (next, path + action))
    return failure

SUCCESSORS((a, b)):
    Fill A → (4, b)          Fill B → (a, 3)
    Empty A → (0, b)         Empty B → (a, 0)
    Pour A→B: t = min(a, 3−b) → (a−t, b+t)
    Pour B→A: t = min(b, 4−a) → (a+t, b−t)`,
    language: "Python",
    code: `CAP_A, CAP_B, TARGET = 4, 3, 2      # jug A holds 4 L, jug B holds 3 L

def successors(state):
    """All states reachable in one action, in a fixed order."""
    a, b = state
    pour_ab = min(a, CAP_B - b)      # amount that fits from A into B
    pour_ba = min(b, CAP_A - a)      # amount that fits from B into A
    return [
        ("Fill A",       (CAP_A, b)),
        ("Fill B",       (a, CAP_B)),
        ("Empty A",      (0, b)),
        ("Empty B",      (a, 0)),
        ("Pour A -> B",  (a - pour_ab, b + pour_ab)),
        ("Pour B -> A",  (a + pour_ba, b - pour_ba)),
    ]

def dfs(start):
    stack = [(start, [])]            # (state, actions taken to reach it)
    visited = set()
    order = []
    while stack:
        state, path = stack.pop()
        if state in visited:
            continue
        visited.add(state)
        order.append(state)
        if state[0] == TARGET:
            return path, order
        # push in reverse so the first listed action is explored first
        for action, nxt in reversed(successors(state)):
            if nxt not in visited:
                stack.append((nxt, path + [(action, nxt)]))
    return None, order

path, order = dfs((0, 0))
print("States visited:", " ".join(f"({a},{b})" for a, b in order))
if path is None:
    print("No solution")
else:
    print(f"\\nSolution in {len(path)} steps (jug A, jug B):")
    print("Start        (0, 0)")
    for action, (a, b) in path:
        print(f"{action:<12} ({a}, {b})")
    print(f"\\nJug A now holds exactly {TARGET} litres.")`,
    input:
      "Jug A capacity: 4 L, jug B capacity: 3 L\nStart state: (0, 0)\nGoal: jug A holds 2 L\nAction order: Fill A, Fill B, Empty A, Empty B, Pour A -> B, Pour B -> A",
    output:
      "States visited: (0,0) (4,0) (4,3) (0,3) (3,0) (3,3) (4,2) (0,2) (2,0)\n\nSolution in 8 steps (jug A, jug B):\nStart        (0, 0)\nFill A       (4, 0)\nFill B       (4, 3)\nEmpty A      (0, 3)\nPour B -> A  (3, 0)\nFill B       (3, 3)\nPour B -> A  (4, 2)\nEmpty A      (0, 2)\nPour B -> A  (2, 0)\n\nJug A now holds exactly 2 litres.",
    stateTree: `Start (0, 0)  ← popped #1
├── Fill A (4, 0)  ← popped #2
│   ├── Fill B (4, 3)  ← popped #3
│   │   └── Empty A (0, 3)  ← popped #4
│   │       └── Pour B -> A (3, 0)  ← popped #5
│   │           └── Fill B (3, 3)  ← popped #6
│   │               └── Pour B -> A (4, 2)  ← popped #7
│   │                   └── Empty A (0, 2)  ← popped #8
│   │                       └── Pour B -> A (2, 0)  ← popped #9  GOAL
│   └── Pour A -> B (1, 3)  (left on stack)
└── Fill B (0, 3)  (left on stack)

States are (litres in A, litres in B). Moves that lead to an
already-visited state are not pushed again. The shortest
solution has 6 steps: Fill B, Pour B -> A, Fill B, Pour B -> A,
Empty A, Pour B -> A. DFS returns the first path it reaches.`,
    explanation: [
      "A state is the pair (litres in A, litres in B), so there are at most 5 × 4 = 20 states.",
      "A pour moves t = min(source amount, space left in the target) litres. It stops when the source is empty or the target is full.",
      "The stack is LIFO, and successors are pushed in reverse so the first listed action is tried first. DFS follows Fill A, then Fill B, and keeps going deeper.",
      "A visited set stops DFS from looping between states such as (0,0) and (4,0). DFS finds an 8-step solution, but the shortest needs 6, so DFS is complete here but not optimal.",
    ],
    complexity: {
      time: "O(V + E): at most 20 states and 6 actions each",
      space: "O(V) for the stack and visited set",
    },
    mistakes: [
      "Pouring the full source amount without checking the space left in the target jug.",
      "Leaving out the visited check, so DFS cycles between fill and empty forever.",
      "Checking the goal on the wrong jug, or as A + B = 2.",
      "Claiming DFS gives the shortest sequence of actions.",
    ],
    viva: [
      {
        question: "How is a state represented?",
        answer: "As (a, b): the litres in the 4-litre jug and in the 3-litre jug.",
      },
      {
        question: "What are the possible actions?",
        answer: "Fill A, fill B, empty A, empty B, pour A into B, and pour B into A.",
      },
      {
        question: "How much water moves in a pour from A to B?",
        answer: "min(a, 3 − b): either all of A, or just enough to fill B.",
      },
      {
        question: "Why is a visited set needed?",
        answer:
          "Actions are reversible, so without it DFS can loop between the same states forever.",
      },
      {
        question: "Is DFS optimal for this problem?",
        answer: "No. It returns an 8-step solution, while BFS would find the 6-step one.",
      },
      {
        question: "What is the goal test?",
        answer: "Jug A holds exactly 2 litres; jug B can hold any amount.",
      },
      {
        question: "Why is DFS complete here?",
        answer:
          "The state space is finite (at most 20 states) and the visited set prevents repeats.",
      },
    ],
  },
  {
    slug: "maze-dfs",
    title: "Maze Pathfinding using Depth-First Search",
    seoTitle: "Maze Pathfinding with Depth-First Search",
    subject: "ai",
    number: "16",
    difficulty: "Warm-up",
    time: "20 min",
    summary: "Find a path through a grid maze with DFS, using a stack and parent links.",
    problem:
      "A maze is a grid where 1 is a wall and 0 is free space. Starting at (0, 0), use Depth-First Search to find a path to the goal (3, 3). You may move one cell up, down, left or right at a time. Print the path and mark it on the grid.",
    pseudocode: `DFS-MAZE(maze, start, goal)
    stack ← [start]; parent[start] ← none
    while stack is not empty:
        cell ← POP(stack)
        if cell = goal: return path rebuilt from parent links
        for each move in reverse of (Down, Right, Up, Left):
            next ← cell + move
            if next is inside the grid, next is 0, and next has no parent:
                parent[next] ← cell
                PUSH(stack, next)
    return no path`,
    language: "Python",
    code: `MAZE = [
    [0, 1, 0, 0],
    [0, 1, 0, 1],
    [0, 0, 0, 0],
    [1, 1, 1, 0],
]
START, GOAL = (0, 0), (3, 3)
MOVES = (("Down", 1, 0), ("Right", 0, 1), ("Up", -1, 0), ("Left", 0, -1))

def neighbors(cell):
    r, c = cell
    for name, dr, dc in MOVES:
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(MAZE) and 0 <= nc < len(MAZE[0]) and MAZE[nr][nc] == 0:
            yield (nr, nc)

def dfs(start, goal):
    stack = [start]
    parent = {start: None}
    order = []
    while stack:
        cell = stack.pop()
        order.append(cell)
        if cell == goal:
            path = []
            while cell is not None:
                path.append(cell)
                cell = parent[cell]
            return path[::-1], order
        # push in reverse so Down is tried first, then Right, Up, Left
        for nxt in reversed(list(neighbors(cell))):
            if nxt not in parent:
                parent[nxt] = cell
                stack.append(nxt)
    return None, order

path, order = dfs(START, GOAL)
print("Visit order:", " ".join(f"({r},{c})" for r, c in order))
if path is None:
    print("No path from start to goal")
else:
    print("Path found:", " -> ".join(f"({r},{c})" for r, c in path))
    print("Path length:", len(path) - 1, "moves")
    on_path = set(path)
    for r, row in enumerate(MAZE):
        print(" ".join("#" if v else ("*" if (r, c) in on_path else ".")
                       for c, v in enumerate(row)))`,
    input:
      "Maze (1 = wall, 0 = free):\n0 1 0 0\n0 1 0 1\n0 0 0 0\n1 1 1 0\nStart: (0, 0)   Goal: (3, 3)\nMove order: Down, Right, Up, Left",
    output:
      "Visit order: (0,0) (1,0) (2,0) (2,1) (2,2) (2,3) (3,3)\nPath found: (0,0) -> (1,0) -> (2,0) -> (2,1) -> (2,2) -> (2,3) -> (3,3)\nPath length: 6 moves\n* # . .\n* # . #\n* * * *\n# # # *",
    stateTree: `(0,0) start  ← popped #1      (Right is a wall)
└── Down (1,0)  ← popped #2
    └── Down (2,0)  ← popped #3     (Down is a wall)
        └── Right (2,1)  ← popped #4
            └── Right (2,2)  ← popped #5
                ├── Right (2,3)  ← popped #6
                │   └── Down (3,3)  ← popped #7  GOAL
                └── Up (1,2)  (left on stack)

Moves are tried Down, Right, Up, Left. A cell is marked when it is
first pushed, so it is never pushed twice.`,
    explanation: [
      "Each free cell (row, column) is a state. Its neighbours are the free cells one step up, down, left or right that lie inside the grid.",
      "A cell gets a parent link when it is first pushed. This acts as the visited marker and lets the path be rebuilt backwards from the goal.",
      "DFS goes Down to (2,0), then Right along row 2 to (2,3), then Down to the goal. The branch through (1,2) is left on the stack.",
      "In the output grid, * marks the path, # a wall and . an unused free cell.",
    ],
    complexity: {
      time: "O(R · C): each cell is pushed at most once",
      space: "O(R · C) for the stack and parent map",
    },
    mistakes: [
      "Mixing up (row, column) with (x, y) and moving in the wrong direction.",
      "Forgetting the bounds check before reading the grid.",
      "Not marking cells, which lets DFS loop between two free cells.",
      "Treating 1 as free space instead of a wall.",
    ],
    viva: [
      {
        question: "What data structure does DFS use?",
        answer: "A stack (LIFO). The most recently pushed cell is explored next.",
      },
      {
        question: "How is the path recovered?",
        answer:
          "Each cell stores the cell it was reached from, so we follow parent links back from the goal and reverse the list.",
      },
      {
        question: "Does DFS find the shortest path in a maze?",
        answer:
          "Not in general. It returns the first path it reaches; BFS finds the shortest in an unweighted grid.",
      },
      {
        question: "Why mark a cell when it is pushed?",
        answer: "So it is never pushed twice, which avoids loops and repeated work.",
      },
      {
        question: "What is the branching factor here?",
        answer: "At most 4, one for each direction.",
      },
      {
        question: "What does the move order change?",
        answer: "Which branch DFS tries first, and so possibly which path it returns.",
      },
      {
        question: "What happens if the goal is walled off?",
        answer:
          "The stack empties without reaching the goal, and the program reports that no path exists.",
      },
    ],
  },
];
