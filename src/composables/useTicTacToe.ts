import { computed, readonly, ref } from 'vue'

import type { Board, BoardIndex, Player } from '@/game/ticTacToe'
import {
  CELL_COUNT,
  createEmptyBoard,
  getNextPlayer,
  getWinner,
  isDraw as isBoardDraw,
} from '@/game/ticTacToe'

function isBoardIndex(value: number): value is BoardIndex {
  return Number.isInteger(value) && value >= 0 && value < CELL_COUNT
}

/**
 * Reactive Tic-Tac-Toe game state and actions.
 *
 * The rules live in src/game/ticTacToe.ts; this composable only coordinates
 * state changes and exposes readable values for components.
 */
export function useTicTacToe() {
  const board = ref<Board>(createEmptyBoard())
  const currentPlayer = ref<Player>('X')

  const winner = computed(() => getWinner(board.value))
  const winningLine = computed(() => winner.value?.line ?? null)
  const isDraw = computed(() => isBoardDraw(board.value))
  const isGameOver = computed(() => winner.value !== null || isDraw.value)

  const statusText = computed(() => {
    if (winner.value !== null) {
      return `Player ${winner.value.winner} wins!`
    }

    if (isDraw.value) {
      return "It's a draw!"
    }

    return `Player ${currentPlayer.value}'s turn`
  })

  /**
   * Place the current player's mark on an empty cell. Invalid indexes,
   * occupied cells and moves after the game has ended are ignored.
   */
  function play(index: number): void {
    if (isGameOver.value || !isBoardIndex(index) || board.value[index] !== null) {
      return
    }

    const nextBoard = [...board.value]
    nextBoard[index] = currentPlayer.value
    board.value = nextBoard

    if (!isGameOver.value) {
      currentPlayer.value = getNextPlayer(currentPlayer.value)
    }
  }

  /** Clear the board and let X start the next round. */
  function reset(): void {
    board.value = createEmptyBoard()
    currentPlayer.value = 'X'
  }

  return {
    board: readonly(board),
    currentPlayer: readonly(currentPlayer),
    winner,
    winningLine,
    isDraw,
    isGameOver,
    statusText,
    play,
    reset,
  }
}
