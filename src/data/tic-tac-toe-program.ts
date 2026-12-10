import type { LabProgram } from "./labs";

export const ticTacToeProgram: LabProgram = {
  slug: "tic-tac-toe-game",
  title: "Tic Tac Toe Game Implementation",
  seoTitle: "Tic Tac Toe Agent Lab Program",
  subject: "ai",
  number: "01",
  difficulty: "Core concept",
  time: "30 min",
  summary:
    "Explore every legal continuation from the supplied board, count X wins, O wins, and draws, and show the simple agent's available replies.",
  problem:
    "Use the supplied initial board with Human = X and Agent = O. Recursively enumerate legal moves from the state, alternate turns, stop at wins or a full board, and count the terminal outcomes. At each agent turn, list legal replies and their outcome counts; the agent does not use minimax to select an optimal move.",
  pseudocode: `COUNT-OUTCOMES(board, player)
    if X has won: return (1, 0, 0)
    if O has won: return (0, 1, 0)
    if board is full: return (0, 0, 1)

    totals ← (0, 0, 0)
    for each empty cell in row-major order:
        place player in the cell
        next ← other mark (X ↔ O)
        result ← COUNT-OUTCOMES(board, next)
        add result component-wise to totals
        restore the cell to empty
    return totals

EVALUATE-TTT(board, human = X, agent = O)
    validate board and marks
    result ← COUNT-OUTCOMES(board, player-to-move)
    for each legal human move:
        apply the move to a copied board
        if game is not over, list each legal agent reply
        count each reply's subtree with COUNT-OUTCOMES
    display board, move branches, and outcome totals`,
  language: "Python",
  code: `WIN_LINES = ((0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),
             (2,5,8),(0,4,8),(2,4,6))

def has_won(board, mark):
    return any(all(board[i] == mark for i in line) for line in WIN_LINES)

def count_outcomes(board, player):
    if has_won(board, "X"): return (1, 0, 0)
    if has_won(board, "O"): return (0, 1, 0)
    if "-" not in board: return (0, 0, 1)

    totals = [0, 0, 0]  # X wins, O wins, draws
    next_player = "O" if player == "X" else "X"
    for i, cell in enumerate(board):
        if cell == "-":
            board[i] = player
            result = count_outcomes(board, next_player)
            totals = [a + b for a, b in zip(totals, result)]
            board[i] = "-"  # backtrack before testing the next move
    return tuple(totals)

def cell(i):
    return f"({i // 3 + 1},{i % 3 + 1})"

def show(board):
    for i in range(0, 9, 3): print(" | ".join(board[i:i + 3]))

board = ["O","-","X", "X","-","-", "X","O","O"]
human, agent = "X", "O"
print("Initial board:")
show(board)
print(f"Human: {human}; Agent: {agent}; next turn: {human}")

x_wins, o_wins, draws = count_outcomes(board[:], human)
print(f"All legal continuations: X wins={x_wins}, O wins={o_wins}, draws={draws}")
print("\nPossible first moves and Agent O replies:")
for x_move, value in enumerate(board):
    if value != "-": continue
    after_x = board[:]
    after_x[x_move] = human
    print(f"\nIf Human X plays {cell(x_move)}:")
    if has_won(after_x, human):
        print("  X wins immediately; Agent O has no move.")
        continue
    for o_move, slot in enumerate(after_x):
        if slot != "-": continue
        after_o = after_x[:]
        after_o[o_move] = agent
        outcomes = count_outcomes(after_o, human)
        label = "O wins immediately" if has_won(after_o, agent) else "continued game"
        print(f"  Agent O can play {cell(o_move)} ({label}); "
              f"remaining outcomes X/O/draw={outcomes}.")`,
  input:
    "Initial state: (O,-,X),(X,-,-),(X,O,O)\nBoard:\nO | - | X\nX | - | -\nX | O | O\nHuman: X\nAgent: O\nNext turn: X",
  output:
    "Initial board:\nO | - | X\nX | - | -\nX | O | O\nHuman: X; Agent: O; next turn: X\nAll legal continuations: X wins=3, O wins=2, draws=0\n\nPossible first moves and Agent O replies:\n\nIf Human X plays (1,2):\n  Agent O can play (2,2) (O wins immediately); remaining outcomes X/O/draw=(0, 1, 0).\n  Agent O can play (2,3) (continued game); remaining outcomes X/O/draw=(1, 0, 0).\n\nIf Human X plays (2,2):\n  X wins immediately; Agent O has no move.\n\nIf Human X plays (2,3):\n  Agent O can play (1,2) (continued game); remaining outcomes X/O/draw=(1, 0, 0).\n  Agent O can play (2,2) (O wins immediately); remaining outcomes X/O/draw=(0, 1, 0).",
  stateTree: `Board after Human X plays (1,2); Agent O to move
                O | X | X
                X | - | -
                X | O | O
              /           \\
       O@(2,2)             O@(2,3)
       O | X | X           O | X | X
       X | O | -           X | - | O
       X | O | O           X | O | O
   Diagonal O-O-O       No line completed
   WIN → terminal       (enumerated)

Each terminal branch contributes to the X-win, O-win, or draw count.
The nonterminal branch is recursively explored and then backtracked.`,
  explanation: [
    "Represent the board as nine cells and store Human = X and Agent = O explicitly.",
    "Recursively try each legal move, alternate the player, and stop a branch when X wins, O wins, or the board is full.",
    "Return a three-value count for X wins, O wins, and draws. Restore each temporary move before exploring the next branch.",
    "The program enumerates possible agent replies and outcome counts; it does not use minimax or claim an optimal move.",
  ],
  complexity: {
    time: "O(e!) in the worst case, where e is the number of empty cells, because legal move orders are recursively enumerated",
    space: "O(e) recursion depth; the board is updated and restored in place",
  },
  mistakes: [
    "Leaving a temporarily tested mark on the board before checking the next cell.",
    "Checking fewer than all eight possible winning lines.",
    "Counting a branch more than once or continuing after a win has already ended that branch.",
  ],
  viva: [
    {
      question: "How does this simple agent choose a move?",
      answer:
        "It enumerates the legal replies and counts terminal outcomes recursively; it does not optimize with minimax.",
    },
    {
      question: "Does the agent use minimax or search a game tree?",
      answer:
        "No. It recursively enumerates legal continuations to count outcomes, but does not compare utilities or select an optimal move with minimax.",
    },
    {
      question: "How many winning lines are checked on a 3×3 board?",
      answer: "Eight: three rows, three columns, and two diagonals.",
    },
    {
      question: "Why restore a cell after testing it?",
      answer: "So each candidate move is tested against the same original board state.",
    },
    {
      question: "What does the recursive function return?",
      answer:
        "A tuple containing the number of terminal X wins, O wins, and draws below the current board state.",
    },
    {
      question: "Why does the program backtrack after trying a move?",
      answer:
        "It restores the board so the next legal move is explored from the same parent state.",
    },
  ],
};
