<script setup lang="ts">
defineProps<{
  statusText: string
  isGameOver: boolean
}>()

const emit = defineEmits<{
  restart: []
}>()
</script>

<template>
  <div class="status">
    <div class="status__readout">
      <span
        class="status__pulse"
        :class="{ 'status__pulse--over': isGameOver }"
        aria-hidden="true"
      />
      <p class="status__text" role="status" aria-live="polite" aria-atomic="true">
        {{ statusText }}
      </p>
    </div>

    <button type="button" class="status__button" @click="emit('restart')">
      <svg class="status__icon" viewBox="0 0 20 20" aria-hidden="true" focusable="false">
        <path
          d="M15.8 6.7A6.5 6.5 0 1 0 16.5 10"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
        <path
          d="M13 3.8l3.2 3.1-3.9 2.1"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
      <span>New round</span>
    </button>
  </div>
</template>

<style scoped>
.status {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem 1rem;
  margin-bottom: clamp(1rem, 3.5vw, 1.5rem);
}

.status__readout {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  min-width: 0;
}

.status__pulse {
  flex: none;
  width: 0.65rem;
  height: 0.65rem;
  border-radius: 999px;
  background: var(--color-x);
  box-shadow: 0 0 0 5px rgba(29, 78, 216, 0.14);
  animation: status-pulse 1.8s ease-in-out infinite;
}

.status__pulse--over {
  background: var(--color-win-border);
  box-shadow: 0 0 0 5px rgba(217, 119, 6, 0.16);
  animation: none;
}

.status__text {
  margin: 0;
  font-size: clamp(1.05rem, 3.6vw, 1.3rem);
  font-weight: 750;
  letter-spacing: -0.015em;
  line-height: 1.25;
  color: var(--color-ink);
}

.status__button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  min-height: 2.75rem;
  padding: 0.6rem 1.05rem;
  border: 0;
  border-radius: 999px;
  background: var(--color-ink);
  color: #ffffff;
  font-size: 0.94rem;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  box-shadow: 0 12px 20px -14px rgba(24, 34, 53, 0.8);
  transition:
    transform 140ms ease,
    background-color 140ms ease,
    box-shadow 140ms ease;
}

.status__button:hover {
  background: #273650;
  transform: translateY(-1px);
  box-shadow: 0 14px 22px -14px rgba(24, 34, 53, 0.85);
}

.status__button:active {
  transform: translateY(0) scale(0.98);
}

.status__icon {
  flex: none;
  width: 1.05rem;
  height: 1.05rem;
}

@keyframes status-pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(0.72);
    opacity: 0.65;
  }
}

@media (max-width: 360px) {
  .status {
    align-items: stretch;
  }

  .status__button {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .status__pulse {
    animation: none;
  }

  .status__button {
    transition: none;
  }
}
</style>
