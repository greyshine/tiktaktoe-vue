import { describe, expect, it } from 'vitest'

import type { Board, Cell, Player, WinningLine } from '../ticTacToe'
import {
  CELL_COUNT,
  WINNING_LINES,
  createEmptyBoard,
  getNextPlayer,
  getWinner,
  isDraw,
} from '../ticTacToe'

/**
 * Build a board from a nine-character pattern in reading order.
 * "X" and "O" are marks; every other character is an empty cell.
 */
function boardFrom(pattern: string): Board {
  if (pattern.length !== CELL_COUNT) {
    throw new Error(`Expected ${CELL_COUNT} cells, received ${pattern.length}`)
  }

  return Array.from(pattern, (character): Cell =>
    character === 'X' || character === 'O' ? character : null,
  )
}

/** Build a board whose only marks are the given player's marks on one line. */
function boardWithLine(line: WinningLine, player: Player): Board {
  const board = [...createEmptyBoard()]

  for (const index of line) {
    board[index] = player
  }

  return board
}

// Written out separately from WINNING_LINES so the tests check the real rules,
// not just the implementation against itself.
const expectedLines: ReadonlyArray<{ name: string; line: WinningLine }> = [
  { name: 'top row', line: [0, 1, 2] },
  { name: 'middle row', line: [3, 4, 5] },
  { name: 'bottom row', line: [6, 7, 8] },
  { name: 'left column', line: [0, 3, 6] },
  { name: 'middle column', line: [1, 4, 7] },
  { name: 'right column', line: [2, 5, 8] },
  { name: 'top-left to bottom-right diagonal', line: [0, 4, 8] },
  { name: 'top-right to bottom-left diagonal', line: [2, 4, 6] },
]

describe('createEmptyBoard', () => {
  it('creates nine empty cells', () => {
    const board = createEmptyBoard()

    expect(board).toHaveLength(CELL_COUNT)
    expect(board.every((cell) => cell === null)).toBe(true)
  })

  it('returns a fresh board on every call', () => {
    const first = createEmptyBoard()
    const second = createEmptyBoard()

    expect(first).not.toBe(second)
  })
})

describe('WINNING_LINES', () => {
  it('contains exactly the eight ways to win, once each', () => {
    expect(WINNING_LINES).toEqual(expectedLines.map(({ line }) => line))
  })
})

describe('getNextPlayer', () => {
  it('alternates between X and O', () => {
    expect(getNextPlayer('X')).toBe('O')
    expect(getNextPlayer('O')).toBe('X')
  })
})

describe('getWinner', () => {
  it('returns null for an empty board', () => {
    expect(getWinner(createEmptyBoard())).toBeNull()
  })

  it('returns null when marks exist but nobody has three in a row', () => {
    expect(getWinner(boardFrom('XOXXOO...'))).toBeNull()
  })

  it('returns null when a line only has two marks', () => {
    expect(getWinner(boardFrom('XX.......'))).toBeNull()
  })

  it('returns null when a line mixes X, O and empty cells', () => {
    expect(getWinner(boardFrom('XXO......'))).toBeNull()
  })

  it('returns null for a full board with no winner', () => {
    expect(getWinner(boardFrom('XOXXOOOXX'))).toBeNull()
  })

  it('finds a win even when other marks are elsewhere on the board', () => {
    const board = boardFrom('XXOOOXOOO')

    expect(getWinner(board)).toEqual({ winner: 'O', line: [6, 7, 8] })
  })

  for (const { name, line } of expectedLines) {
    describe(`${name}: ${line.join(', ')}`, () => {
      it.each(['X', 'O'] as const)(
        'detects a win for %s and returns the winning line',
        (player) => {
          const board = boardWithLine(line, player)

          expect(getWinner(board)).toEqual({ winner: player, line })
        },
      )
    })
  }

  it('does not modify the board it inspects', () => {
    const board = Object.freeze(boardWithLine([0, 1, 2], 'X'))
    const before = [...board]

    expect(getWinner(board)).toEqual({ winner: 'X', line: [0, 1, 2] })
    expect(board).toEqual(before)
  })
})

describe('isDraw', () => {
  it('is false for an empty board', () => {
    expect(isDraw(createEmptyBoard())).toBe(false)
  })

  it('is false when the board is partly filled and nobody has won', () => {
    expect(isDraw(boardFrom('XOXXOO...'))).toBe(false)
  })

  it('is false when only one cell is still empty', () => {
    expect(isDraw(boardFrom('XOXXOOOX.'))).toBe(false)
  })

  it('is true for a full board with no winner', () => {
    expect(isDraw(boardFrom('XOXXOOOXX'))).toBe(true)
  })

  it('is false for a full board where somebody has won', () => {
    const board = boardFrom('XXXOOXOXO')

    expect(getWinner(board)?.winner).toBe('X')
    expect(isDraw(board)).toBe(false)
  })

  it('does not modify the board it inspects', () => {
    const board = Object.freeze(boardFrom('XOXXOOOXX'))
    const before = [...board]

    expect(isDraw(board)).toBe(true)
    expect(board).toEqual(before)
  })
})
