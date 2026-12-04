import type { LabProgram } from "./labs";

export const ticTacToeProgram: LabProgram = {
  slug: "tic-tac-toe-game",
  title: "Tic Tac Toe Game Implementation",
  subject: "ai",
  number: "01",
  difficulty: "Core concept",
  time: "30 min",
  summary:
    "Play Tic Tac Toe with a simple rule-based agent that checks wins, blocks, and preferred cells.",
  problem:
    "Use the supplied initial board with Human = X and Agent = O. X moves next. After the human move, the agent checks for an immediate win, blocks an immediate human win, then selects a preferred available cell.",
  pseudocode: `SIMPLE-TTT-AGENT(board, human, agent)
    validate board and player marks
    if board is terminal: report result and stop
    wins ← all legal moves that make agent win immediately
    if wins is not empty: choose first move in wins
    else:
        threats ← all legal moves that let human win immediately
        if threats is not empty: choose first move in threats
        else choose first available cell by priority:
             center, corners, then edges
    place agent mark and display updated board
    report every immediate winning move found`,
  language: "Python",
  code: `WIN_LINES = ((0,1,2),(3,4,5),(6,7,8),(0,3,6),(1,4,7),
             (2,5,8),(0,4,8),(2,4,6))
PRIORITY = (4,0,2,6,8,1,3,5,7)

def has_won(board, mark):
    return any(all(board[i] == mark for i in line) for line in WIN_LINES)

def winning_moves(board, mark):
    result = []
    for i, cell in enumerate(board):
        if cell == "-":
            board[i] = mark
            if has_won(board, mark): result.append(i)
            board[i] = "-"
    return result

def choose_move(board, human, agent):
    wins = winning_moves(board, agent)
    if wins: return wins[0], wins
    threats = winning_moves(board, human)
    if threats: return threats[0], wins
    return next(i for i in PRIORITY if board[i] == "-"), wins

board = ["O","-","X", "X","-","-", "X","O","O"]
human, agent = "X", "O"
human_move = 1  # X plays at row 1, column 2
board[human_move] = human
move, wins = choose_move(board, human, agent)
print("Immediate winning moves:", [(i//3+1, i%3+1) for i in wins])
board[move] = agent
print("Agent move:", (move//3+1, move%3+1))
for i in range(0, 9, 3): print(" | ".join(board[i:i+3]))`,
  input:
    "Initial state: (O,-,X),(X,-,-),(X,O,O)\nBoard:\nO | - | X\nX | - | -\nX | O | O\nHuman: X\nAgent: O\nNext turn: X",
  output:
    "Human X moves at (1,2).\nImmediate winning moves for Agent O: [(2,2)]\nAgent O chooses (2,2) to complete the diagonal.\nO | X | X\nX | O | -\nX | O | O\nResult: Agent O wins.",
  stateTree: `Initial X turn; value = −1 (O's perspective)
             (O,-,X),(X,-,-),(X,O,O)
          /             |              \\
 X@(1,2) → 0      X@(2,2) → −1      X@(2,3) → +1
 (O X X /          (O - X /          (O - X /
  X - - /           X X - /           X - X /
  X O O)            X O O)            X O O)
       /     \\
 O@(2,2)   O@(2,3)
    0          −1
 (O X X /   (O X X /
  X O - /    X - O /
  X O O)     X O O)
    |           |
 X@(2,3)     X@(2,2)
    0          −1
 Draw       X wins

Leaf values are utilities from Agent O's perspective.`,
  explanation: [
    "Represent the board as nine cells and store the Human and Agent marks separately.",
    "For each empty cell, temporarily place a mark and test the eight rows, columns, and diagonals. Restore the cell after each test.",
    "The agent first takes an immediate win, then blocks an immediate human win, and otherwise follows a fixed center-corner-edge priority.",
  ],
  complexity: { time: "O(9!) game-tree search", space: "O(9) recursion depth" },
  mistakes: [
    "Leaving a temporarily tested mark on the board before checking the next cell.",
    "Checking fewer than all eight possible winning lines.",
    "Describing this rule-based one-ply agent as a minimax or optimal-search agent.",
  ],
  viva: [
    {
      question: "How does this simple agent choose a move?",
      answer:
        "It takes an immediate win if available, otherwise blocks an immediate human win, then uses a fixed cell priority.",
    },
    {
      question: "Does the agent use minimax or search a game tree?",
      answer:
        "No. It tests only immediate one-move wins and threats, then applies a fixed priority rule.",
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
      question: "What is a one-ply decision?",
      answer:
        "Evaluating candidate moves one move ahead without recursively exploring later turns.",
    },
    {
      question: "What happens if no win or threat is found?",
      answer:
        "The agent chooses the first available cell in its priority order: center, corners, then edges.",
    },
  ],
};
