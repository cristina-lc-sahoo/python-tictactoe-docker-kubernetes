
class TicTacToe:
    def __init__(self):
        self.board = [" "] * 9
        self.current_player = "X"
        self.winner = None

    def make_move(self, position):
        if self.winner:
            return False, "Game is already over"

        if position < 0 or position > 8:
            return False, "Invalid position"

        if self.board[position] != " ":
            return False, "Position already occupied"

        self.board[position] = self.current_player

        if self.check_winner():
            self.winner = self.current_player
            return True, f"Player {self.winner} wins!"

        if " " not in self.board:
            self.winner = "Draw"
            return True, "It's a draw!"

        self.current_player = "O" if self.current_player == "X" else "X"

        return True, "Move successful"

    def check_winner(self):
        winning_combinations = [
            (0, 1, 2), (3, 4, 5), (6, 7, 8),
            (0, 3, 6), (1, 4, 7), (2, 5, 8),
            (0, 4, 8), (2, 4, 6)
        ]

        for a, b, c in winning_combinations:
            if (
                self.board[a] == self.board[b] == self.board[c]
                and self.board[a] != " "
            ):
                return True

        return False

    def reset(self):
        self.__init__()

    def get_state(self):
        return {
            "board": self.board,
            "current_player": self.current_player,
            "winner": self.winner
        }

