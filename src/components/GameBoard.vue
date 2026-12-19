<script setup lang="ts">
import { computed } from 'vue'

import GameCell from '@/components/GameCell.vue'
import type { Board, BoardIndex, Cell, WinningLine } from '@/game/ticTacToe'
import { CELL_COUNT } from '@/game/ticTacToe'

const props = defineProps<{
  board: Board
  winningLine: WinningLine | null
  disabled: boolean
}>()

const emit = defineEmits<{
  select: [index: BoardIndex]
}>()

interface BoardCell {
  index: BoardIndex
  value: Cell
  winning: boolean
  disabled: boolean
}

const cells = computed<BoardCell[]>(() =>
  Array.from({ length: CELL_COUNT }, (_, position) => {
    const index = position as BoardIndex
    const value = props.board[index] ?? null

    return {
      index,
      value,
      winning: props.winningLine?.includes(index) ?? false,
      disabled: props.disabled || value !== null,
    }
  }),
)

function handleSelect(index: BoardIndex): void {
  if (!props.disabled) {
    emit('select', index)
  }
}
</script>

<template>
  <div class="board" role="group" aria-label="Game board">
    <GameCell
      v-for="cell in cells"
      :key="cell.index"
      :value="cell.value"
      :index="cell.index"
      :winning="cell.winning"
      :disabled="cell.disabled"
      @select="handleSelect(cell.index)"
    />
  </div>
</template>

<style scoped>
.board {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(0.5rem, 2.2vw, 0.8rem);
  width: 100%;
}
</style>
