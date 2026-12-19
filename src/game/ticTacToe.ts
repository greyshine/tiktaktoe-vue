/**
 * Pure Tic-Tac-Toe rules. This module has no Vue or DOM dependencies.
 *
 * Board cells are numbered like this:
 *
 *   0 | 1 | 2
 *  ---+---+---
 *   3 | 4 | 5
 *  ---+---+---
 *   6 | 7 | 8
 */

export const BOARD_SIZE = 3
export const CELL_COUNT = BOARD_SIZE * BOARD_SIZE

export type Player = 'X' | 'O'
export type Cell = Player | null

/** Nine cells in row-major order. Use createEmptyBoard() to make one. */
export type Board = readonly Cell[]

export type BoardIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
export type WinningLine = readonly [BoardIndex, BoardIndex, BoardIndex]

export interface WinResult {
  winner: Player
  line: WinningLine
}

/** All eight ways to win: three rows, three columns and two diagonals. */
export const WINNING_LINES: readonly WinningLine[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

/** Create a fresh board with all nine cells empty. */
export function createEmptyBoard(): Board {
  return Array.from({ length: CELL_COUNT }, () => null)
}

/** Return the other player. */
export function getNextPlayer(player: Player): Player {
  return player === 'X' ? 'O' : 'X'
}

/**
 * Return the winner and the three winning cells, or null if nobody has won.
 * Lines are checked in WINNING_LINES order; a legal game can never have both
 * X and O win.
 */
export function getWinner(board: Board): WinResult | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line
    const first = board[a]

    if (first !== null && first !== undefined && first === board[b] && first === board[c]) {
      return { winner: first, line }
    }
  }

  return null
}

/** A draw is a full board with no winner. */
export function isDraw(board: Board): boolean {
  return getWinner(board) === null && board.every((cell) => cell !== null)
}
