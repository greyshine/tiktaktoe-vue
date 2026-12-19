<script setup lang="ts">
import GameBoard from '@/components/GameBoard.vue'
import GameStatus from '@/components/GameStatus.vue'
import { useTicTacToe } from '@/composables/useTicTacToe'

const { board, winningLine, isGameOver, statusText, play, reset } = useTicTacToe()
</script>

<template>
  <div class="page">
    <header class="hero">
      <p class="hero__eyebrow">
        <span class="hero__pair" aria-hidden="true">
          <span class="hero__pair-x">X</span>
          <span class="hero__pair-o">O</span>
        </span>
        Two players, one device
      </p>

      <h1 class="hero__title">Tic-Tac-Toe</h1>

      <p class="hero__subtitle">
        Take turns with a friend. Line up three in a row — across, down, or diagonally — to win.
      </p>
    </header>

    <main class="game" aria-label="Tic-Tac-Toe game">
      <div class="game__card">
        <GameStatus :status-text="statusText" :is-game-over="isGameOver" @restart="reset" />
        <GameBoard
          :board="board"
          :winning-line="winningLine"
          :disabled="isGameOver"
          @select="play"
        />
      </div>

      <p class="game__hint">
        <span class="game__hint-x">X</span> starts each round
        <span class="game__dot" aria-hidden="true">·</span>
        <span class="game__hint-o">O</span> goes second
      </p>
    </main>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(1.25rem, 4vw, 1.9rem);
  width: min(100% - 2rem, 32rem);
  min-height: 100vh;
  min-height: 100dvh;
  margin-inline: auto;
  padding-block: clamp(1.5rem, 4vh, 2.75rem);
}

.hero {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  text-align: center;
}

.hero__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0;
  padding: 0.38rem 0.85rem 0.38rem 0.55rem;
  border: 1px solid rgba(24, 34, 53, 0.1);
  border-radius: 999px;
  background: rgba(255, 253, 249, 0.78);
  box-shadow: 0 8px 20px -16px rgba(24, 34, 53, 0.5);
  color: var(--color-muted);
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  line-height: 1.2;
  text-transform: uppercase;
  backdrop-filter: blur(8px);
}

.hero__pair {
  display: inline-flex;
  align-items: center;
  gap: 0.12rem;
  font-size: 0.95rem;
  font-weight: 900;
  letter-spacing: 0;
  line-height: 1;
}

.hero__pair-x {
  color: var(--color-x);
}

.hero__pair-o {
  color: var(--color-o);
}

.hero__title {
  margin: 0;
  color: var(--color-ink);
  font-size: clamp(2.9rem, 11.5vw, 4.65rem);
  font-weight: 900;
  letter-spacing: -0.055em;
  line-height: 0.95;
  text-wrap: balance;
}

.hero__subtitle {
  max-width: 29rem;
  margin: 0;
  color: var(--color-muted);
  font-size: clamp(0.97rem, 2.7vw, 1.06rem);
  line-height: 1.6;
  text-wrap: pretty;
}

.game {
  display: grid;
  gap: 0.9rem;
}

.game__card {
  padding: clamp(1.05rem, 4.5vw, 1.9rem);
  border: 1px solid rgba(24, 34, 53, 0.08);
  border-radius: clamp(1.4rem, 5vw, 2rem);
  background: var(--color-surface);
  box-shadow: var(--shadow-card);
}

.game__hint {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  margin: 0;
  color: var(--color-muted);
  font-size: 0.86rem;
  font-weight: 600;
  line-height: 1.4;
}

.game__hint-x,
.game__hint-o {
  font-weight: 900;
}

.game__hint-x {
  color: var(--color-x);
}

.game__hint-o {
  color: var(--color-o);
}

.game__dot {
  margin-inline: 0.25rem;
  color: #b0a48f;
}

@media (min-width: 860px) {
  .page {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(21rem, 25rem);
    align-items: center;
    align-content: center;
    column-gap: clamp(2.25rem, 5.5vw, 4.5rem);
    width: min(100% - 4rem, 62rem);
    padding-block: clamp(1.25rem, 4vh, 2.5rem);
  }

  .hero {
    justify-items: start;
    gap: 0.9rem;
    text-align: left;
  }

  .hero__title {
    font-size: clamp(3.6rem, 6.6vw, 5rem);
  }

  .hero__subtitle {
    max-width: 26rem;
  }

  .game__card {
    padding: clamp(1.25rem, 2.4vw, 1.75rem);
  }

  .game__hint {
    justify-content: flex-start;
    padding-left: 0.35rem;
  }
}

@media (max-width: 859px) and (max-height: 720px) {
  .page {
    justify-content: flex-start;
  }
}
</style>
