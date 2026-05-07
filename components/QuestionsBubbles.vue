<script setup lang="ts">
const props = defineProps<{
  questions: string[];
}>();

const currentIndex = ref(0);

const visibleQuestions = computed(() => {
  const len = props.questions.length;
  return [
    props.questions[currentIndex.value % len],
    props.questions[(currentIndex.value + 1) % len],
  ];
});

let interval: ReturnType<typeof setInterval>;

onMounted(() => {
  interval = setInterval(() => {
    currentIndex.value++;
  }, 5000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<template>
  <div class="questions-container">
    <TransitionGroup name="question" tag="ul" class="questions-list">
      <li
        v-for="q in visibleQuestions"
        :key="q"
        class="question-item"
      >
        <span class="question-mark">?</span>
        <span class="question-text">{{ q }}</span>
      </li>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.questions-container {
  overflow: hidden;
}

.questions-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0;
  position: relative;
}

.question-item {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(var(--color-primary-rgb), 0.1);
}

.question-mark {
  font-family: var(--font-heading);
  font-size: var(--text-xl);
  color: var(--color-primary);
  flex-shrink: 0;
  font-weight: 400;
  line-height: 1;
}

.question-text {
  font-size: var(--text-sm);
  color: var(--text-soft);
  font-style: normal;
  font-weight: 400;
  line-height: 1.5;
}

/* Slide in from bottom, slide out to top */
.question-enter-active,
.question-leave-active {
  transition:
    opacity 0.6s ease,
    transform 0.6s ease;
}

.question-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.question-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.question-leave-active {
  position: absolute;
  width: 100%;
}

@media (max-width: 768px) {
  .question-item {
    padding: 0.5rem 0;
  }
}
</style>
