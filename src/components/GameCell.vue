<script setup lang="ts">
import { computed } from 'vue'

import type { BoardIndex, Cell } from '@/game/ticTacToe'
import { BOARD_SIZE } from '@/game/ticTacToe'

const props = defineProps<{
  value: Cell
  index: BoardIndex
  winning: boolean
  disabled: boolean
}>()

const emit = defineEmits<{
  select: []
}>()

const accessibleLabel = computed(() => {
  const row = Math.floor(props.index / BOARD_SIZE) + 1
  const column = (props.index % BOARD_SIZE) + 1
  const parts = [`Row ${row}, column ${column}`, props.value ?? 'empty']

  if (props.winning) {
    parts.push('winning cell')
  }

  return parts.join(', ')
})

function handleClick(): void {
  if (!props.disabled) {
    emit('select')
  }
}
</script>

<template>
  <button
    type="button"
    class="cell"
    :class="{
      'cell--x': value === 'X',
      'cell--o': value === 'O',
      'cell--winning': winning,
    }"
    :aria-label="accessibleLabel"
    :aria-disabled="disabled ? 'true' : 'false'"
    @click="handleClick"
  >
    <span v-if="value" class="cell__mark" aria-hidden="true">{{ value }}</span>
    <span v-if="winning" class="cell__win-badge" aria-hidden="true">
      <svg viewBox="0 0 12 12" focusable="false">
        <path
          d="M2.5 6.2 4.9 8.6 9.5 3.6"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </span>
  </button>
</template>

<style scoped>
.cell {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 1;
  padding: 0;
  border: 2px solid var(--color-cell-border);
  border-radius: clamp(0.9rem, 4vw, 1.35rem);
  background: var(--color-cell-bg);
  color: var(--color-ink);
  cursor: pointer;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    background-color 160ms ease,
    box-shadow 160ms ease;
}

.cell:hover:not([aria-disabled='true']) {
  border-color: var(--color-cell-hover-border);
  background: #ffffff;
  transform: translateY(-2px);
  box-shadow: 0 12px 22px -16px rgba(24, 34, 53, 0.5);
}

.cell:active:not([aria-disabled='true']) {
  transform: translateY(0) scale(0.97);
}

.cell[aria-disabled='true'] {
  cursor: default;
}

.cell__mark {
  display: block;
  font-size: clamp(3.25rem, 14vw, 5.25rem);
  font-weight: 800;
  line-height: 1;
  animation: mark-in 180ms cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

.cell--x .cell__mark {
  color: var(--color-x);
}

.cell--o .cell__mark {
  color: var(--color-o);
}

.cell--winning {
  border-color: var(--color-win-border);
  background: var(--color-win-bg);
  box-shadow:
    inset 0 0 0 1px var(--color-win-border),
    0 14px 24px -18px rgba(180, 83, 9, 0.65);
}

.cell--winning .cell__mark {
  animation: win-pop 360ms ease both;
}

.cell__win-badge {
  position: absolute;
  top: clamp(0.15rem, 0.8vw, 0.35rem);
  right: clamp(0.15rem, 0.8vw, 0.35rem);
  display: grid;
  place-items: center;
  width: clamp(0.85rem, 2.1vw, 1.2rem);
  height: clamp(0.85rem, 2.1vw, 1.2rem);
  border-radius: 999px;
  background: var(--color-win-border);
  color: #ffffff;
  box-shadow: 0 2px 5px rgba(120, 53, 15, 0.25);
}

.cell__win-badge svg {
  width: clamp(0.55rem, 1.3vw, 0.75rem);
  height: clamp(0.55rem, 1.3vw, 0.75rem);
}

@keyframes mark-in {
  from {
    opacity: 0;
    transform: scale(0.6) rotate(-6deg);
  }
  to {
    opacity: 1;
    transform: scale(1) rotate(0deg);
  }
}

@keyframes win-pop {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.12);
  }
  100% {
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .cell {
    transition: none;
  }

  .cell__mark,
  .cell--winning .cell__mark {
    animation: none;
  }
}
</style>
