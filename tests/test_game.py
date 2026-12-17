
from game import TicTacToe

game = TicTacToe()

print(game.get_state())

# X wins across the top row
moves = [0, 3, 1, 4, 2]

for position in moves:
    success, message = game.make_move(position)
    print(message)

print(game.get_state())

