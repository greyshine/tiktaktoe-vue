import { describe, expect, it } from 'vitest'

import { useTicTacToe } from '../useTicTacToe'

function playMoves(play: (index: number) => void, moves: readonly number[]): void {
  for (const move of moves) {
    play(move)
  }
}

describe('useTicTacToe', () => {
  it('starts with an empty board and X to move', () => {
    const game = useTicTacToe()

    expect(game.board.value).toHaveLength(9)
    expect(game.board.value.every((cell) => cell === null)).toBe(true)
    expect(game.currentPlayer.value).toBe('X')
    expect(game.winner.value).toBeNull()
    expect(game.winningLine.value).toBeNull()
    expect(game.isDraw.value).toBe(false)
    expect(game.isGameOver.value).toBe(false)
    expect(game.statusText.value).toBe("Player X's turn")
  })

  it('alternates X and O and replaces the board without mutating the old one', () => {
    const game = useTicTacToe()
    const firstBoard = game.board.value

    game.play(0)

    expect(game.board.value[0]).toBe('X')
    expect(firstBoard[0]).toBeNull()
    expect(game.board.value).not.toBe(firstBoard)
    expect(game.currentPlayer.value).toBe('O')
    expect(game.statusText.value).toBe("Player O's turn")

    game.play(4)

    expect(game.board.value[0]).toBe('X')
    expect(game.board.value[4]).toBe('O')
    expect(game.currentPlayer.value).toBe('X')
    expect(game.statusText.value).toBe("Player X's turn")
  })

  it('ignores a move on an occupied cell and keeps the current player', () => {
    const game = useTicTacToe()

    game.play(0)
    const boardAfterFirstMove = game.board.value
    game.play(0)

    expect(game.board.value).toBe(boardAfterFirstMove)
    expect(game.board.value[0]).toBe('X')
    expect(game.currentPlayer.value).toBe('O')
    expect(game.statusText.value).toBe("Player O's turn")
  })

  it.each([-1, 9, 1.5, Number.NaN, Number.POSITIVE_INFINITY])(
    'ignores the invalid cell index %s',
    (index) => {
      const game = useTicTacToe()
      const boardBefore = game.board.value

      game.play(index)

      expect(game.board.value).toBe(boardBefore)
      expect(game.board.value.every((cell) => cell === null)).toBe(true)
      expect(game.currentPlayer.value).toBe('X')
      expect(game.statusText.value).toBe("Player X's turn")
    },
  )

  it('ends the game when X completes the top row', () => {
    const game = useTicTacToe()

    playMoves(game.play, [0, 3, 1, 4, 2])

    expect(game.board.value.slice(0, 3)).toEqual(['X', 'X', 'X'])
    expect(game.winner.value).toEqual({ winner: 'X', line: [0, 1, 2] })
    expect(game.winningLine.value).toEqual([0, 1, 2])
    expect(game.isDraw.value).toBe(false)
    expect(game.isGameOver.value).toBe(true)
    expect(game.currentPlayer.value).toBe('X')
    expect(game.statusText.value).toBe('Player X wins!')
  })

  it('declares O the winner on a diagonal', () => {
    const game = useTicTacToe()

    playMoves(game.play, [0, 4, 1, 2, 8, 6])

    expect(game.winner.value).toEqual({ winner: 'O', line: [2, 4, 6] })
    expect(game.winningLine.value).toEqual([2, 4, 6])
    expect(game.isGameOver.value).toBe(true)
    expect(game.currentPlayer.value).toBe('O')
    expect(game.statusText.value).toBe('Player O wins!')
  })

  it('ignores moves after somebody has won', () => {
    const game = useTicTacToe()

    playMoves(game.play, [0, 3, 1, 4, 2])
    const finishedBoard = game.board.value
    game.play(5)

    expect(game.board.value).toBe(finishedBoard)
    expect(game.board.value[5]).toBeNull()
    expect(game.winner.value).toEqual({ winner: 'X', line: [0, 1, 2] })
    expect(game.statusText.value).toBe('Player X wins!')
  })

  it('detects a draw after a full board with no winner', () => {
    const game = useTicTacToe()

    // Final board: X O X / X O O / O X X
    playMoves(game.play, [0, 1, 2, 4, 3, 5, 7, 6, 8])

    expect(game.board.value).toEqual(['X', 'O', 'X', 'X', 'O', 'O', 'O', 'X', 'X'])
    expect(game.winner.value).toBeNull()
    expect(game.winningLine.value).toBeNull()
    expect(game.isDraw.value).toBe(true)
    expect(game.isGameOver.value).toBe(true)
    expect(game.currentPlayer.value).toBe('X')
    expect(game.statusText.value).toBe("It's a draw!")
  })

  it('resets to an empty board with X to move', () => {
    const game = useTicTacToe()

    playMoves(game.play, [0, 3, 1, 4, 2])
    const finishedBoard = game.board.value
    game.reset()

    expect(game.board.value).not.toBe(finishedBoard)
    expect(finishedBoard.slice(0, 3)).toEqual(['X', 'X', 'X'])
    expect(game.board.value).toHaveLength(9)
    expect(game.board.value.every((cell) => cell === null)).toBe(true)
    expect(game.currentPlayer.value).toBe('X')
    expect(game.winner.value).toBeNull()
    expect(game.winningLine.value).toBeNull()
    expect(game.isDraw.value).toBe(false)
    expect(game.isGameOver.value).toBe(false)
    expect(game.statusText.value).toBe("Player X's turn")
  })

  it('resets in the middle of a round', () => {
    const game = useTicTacToe()

    playMoves(game.play, [4, 0])
    game.reset()
    game.play(8)

    expect(game.board.value[8]).toBe('X')
    expect(game.board.value[4]).toBeNull()
    expect(game.currentPlayer.value).toBe('O')
    expect(game.statusText.value).toBe("Player O's turn")
  })
})
