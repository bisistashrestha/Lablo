import type { LabProgram } from "./labs";

export const ticTacToeProgram: LabProgram = {
  slug: "tic-tac-toe-game",
  title: "Tic Tac Toe Game Implementation",
  subject: "ai",
  number: "01",
  difficulty: "Core concept",
  time: "30 min",
  summary: "Build a two-player game with turn-taking, move validation, and win or draw detection.",
  problem: "Implement a playable 3 × 3 Tic-Tac-Toe game for two people sharing the keyboard. Players enter a row and column from 1 to 3. Reject invalid or occupied squares, and end the game when a player wins or the board is full.",
  pseudocode: `TIC-TAC-TOE()
    create an empty 3 × 3 board
    player = X

    repeat:
        read row and column from the current player
        if the input is invalid or the square is occupied:
            show an error and ask again
        else:
            place the player's mark
            if the player has three marks in a row, column, or diagonal:
                display the board and announce the winner
                stop
            if the board is full:
                display the board and announce a draw
                stop
            switch to the other player`,
  language: "Python",
  code: `def print_board(board):
    for row in board:
        print(" | ".join(row))
    print("---------")

def has_won(board, mark):
    lines = board + list(zip(*board))
    lines += [[board[i][i] for i in range(3)],
              [board[i][2 - i] for i in range(3)]]
    return any(all(cell == mark for cell in line) for line in lines)

def play():
    board = [["-"] * 3 for _ in range(3)]
    player = "X"
    print_board(board)

    while True:
        try:
            row, col = map(int, input(
                f"Player {player}, enter row and column (1-3): "
            ).split())
            if not (1 <= row <= 3 and 1 <= col <= 3):
                raise ValueError
        except ValueError:
            print("Enter two numbers from 1 to 3.")
            continue

        if board[row - 1][col - 1] != "-":
            print("That square is occupied.")
            continue

        board[row - 1][col - 1] = player
        print_board(board)
        if has_won(board, player):
            print(f"Player {player} wins!")
            break
        if all(cell != "-" for line in board for cell in line):
            print("It's a draw!")
            break
        player = "O" if player == "X" else "X"

play()`,
  input: "Moves: X → (1,1), O → (2,1), X → (1,2), O → (2,2), X → (1,3)",
  output: "- | - | -\n- | - | -\n- | - | -\n---------\nPlayer X, enter row and column (1-3): 1 1\nX | - | -\n- | - | -\n- | - | -\n---------\nPlayer O, enter row and column (1-3): 2 1\nX | - | -\nO | - | -\n- | - | -\n---------\nPlayer X, enter row and column (1-3): 1 2\nX | X | -\nO | - | -\n- | - | -\n---------\nPlayer O, enter row and column (1-3): 2 2\nX | X | -\nO | O | -\n- | - | -\n---------\nPlayer X, enter row and column (1-3): 1 3\nX | X | X\nO | O | -\n- | - | -\n---------\nPlayer X wins!",
  explanation: [
    "Store each square in a 3 × 3 list. The dash marks an empty square, and the game starts with X.",
    "Read a row and column, check that both are in range, and reject a square that already contains a mark.",
    "After each valid move, check the three rows, three columns, and two diagonals for a win. If none wins and no squares remain, the game is a draw; otherwise pass the turn.",
  ],
  complexity: { time: "O(1) per move on a fixed 3 × 3 board", space: "O(1) for the board" },
  mistakes: [
    "Using 0-based positions when players enter 1-based row and column numbers.",
    "Allowing a player to overwrite a mark in an occupied square.",
    "Forgetting to check the two diagonals or to stop after a win.",
  ],
  viva: [
    { question: "How is the board represented?", answer: "As a 3 × 3 list of lists, with a dash representing an empty square." },
    { question: "How does the program decide whose turn comes next?", answer: "It switches the current mark from X to O or from O to X after a valid move." },
    { question: "Which lines are checked for a win?", answer: "All three rows, all three columns, and both diagonals." },
    { question: "Why are row and column inputs checked before indexing the board?", answer: "The range check prevents invalid positions from causing an index error." },
    { question: "How does the game detect a draw?", answer: "After checking for a win, it checks whether every square is occupied. If so, the game ends in a draw." },
    { question: "Why should an occupied square be rejected?", answer: "A move must not overwrite the mark that was placed on an earlier turn." },
    { question: "What is the time complexity of checking for a win here?", answer: "O(1), because the board has a fixed size and only eight possible winning lines are checked." },
  ],
};
