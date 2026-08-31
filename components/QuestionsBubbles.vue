<script setup lang="ts">
const props = defineProps<{
  questions: string[];
}>();

const currentIndex = ref(0);
const isPaused = ref(false);

const currentQuestion = computed(() => {
  if (!props.questions || props.questions.length === 0) return "";
  return props.questions[currentIndex.value % props.questions.length];
});

let timer: ReturnType<typeof setInterval> | null = null;

const startAutoCycle = () => {
  stopAutoCycle();
  timer = setInterval(() => {
    if (!isPaused.value && props.questions?.length) {
      nextQuestion();
    }
  }, 6000);
};

const stopAutoCycle = () => {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
};

const nextQuestion = () => {
  if (!props.questions?.length) return;
  currentIndex.value = (currentIndex.value + 1) % props.questions.length;
};

const prevQuestion = () => {
  if (!props.questions?.length) return;
  currentIndex.value = (currentIndex.value - 1 + props.questions.length) % props.questions.length;
};

const selectQuestion = (index: number) => {
  currentIndex.value = index;
};

onMounted(() => {
  startAutoCycle();
});

onUnmounted(() => {
  stopAutoCycle();
});
</script>

<template>
  <div class="questions-card" @mouseenter="isPaused = true" @mouseleave="isPaused = false">
    <div class="card-header">
      <div class="spark-badge">
        <Icon name="lucide:sparkles" class="w-4 h-4 text-orange-500" />
        <span>Curiosities</span>
      </div>
      <div class="question-counter">
        <span>{{ (currentIndex % questions.length) + 1 }}</span>
        <span class="text-muted">/</span>
        <span>{{ questions.length }}</span>
      </div>
    </div>

    <!-- Active Question Display -->
    <div class="question-body">
      <Transition name="fade-slide" mode="out-in">
        <div :key="currentIndex" class="active-question-wrapper">
          <span class="quote-mark">“</span>
          <p class="question-quote">{{ currentQuestion }}</p>
        </div>
      </Transition>
    </div>

    <!-- Navigation & Dots -->
    <div class="card-footer">
      <div class="dots-list">
        <button
          v-for="(_, idx) in questions"
          :key="idx"
          class="dot-btn"
          :class="{ 'dot-active': idx === currentIndex % questions.length }"
          :aria-label="`Go to question ${idx + 1}`"
          @click="selectQuestion(idx)"
        ></button>
      </div>

      <div class="nav-buttons">
        <button class="nav-btn" aria-label="Previous question" @click="prevQuestion">
          <Icon name="lucide:chevron-left" class="w-4 h-4" />
        </button>
        <button class="nav-btn" aria-label="Next question" @click="nextQuestion">
          <Icon name="lucide:chevron-right" class="w-4 h-4" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.questions-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 1.25rem;
  padding: 1.75rem;
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.questions-card:hover {
  border-color: var(--glass-border-hover);
  box-shadow: var(--glass-shadow-hover);
}

.questions-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-primary-2), transparent);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.spark-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-primary);
}

.question-counter {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  font-weight: 600;
  color: var(--text-soft);
  background: var(--bg-muted);
  padding: 0.2rem 0.6rem;
  border-radius: 9999px;
  border: 1px solid var(--border-subtle);
}

.text-muted {
  color: var(--text-muted);
  margin: 0 0.15rem;
}

.question-body {
  min-height: 120px;
  display: flex;
  align-items: center;
  position: relative;
  margin-bottom: 1.5rem;
}

.active-question-wrapper {
  position: relative;
  width: 100%;
}

.quote-mark {
  font-family: var(--font-heading);
  font-size: 3rem;
  line-height: 1;
  color: var(--color-primary);
  opacity: 0.3;
  position: absolute;
  top: -1.25rem;
  left: -0.5rem;
  pointer-events: none;
}

.question-quote {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  line-height: 1.5;
  color: var(--text);
  margin: 0;
  font-weight: 400;
  position: relative;
  z-index: 1;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid var(--border-subtle);
}

.dots-list {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.dot-btn {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: var(--text-muted);
  opacity: 0.35;
  padding: 0;
  transition: all 0.25s ease;
}

.dot-btn:hover {
  opacity: 0.7;
}

.dot-active {
  width: 20px;
  background: var(--color-primary);
  opacity: 1;
}

.nav-buttons {
  display: flex;
  align-items: center;
  gap: 0.35rem;
}

.nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: var(--bg-muted);
  color: var(--text-soft);
  border: 1px solid var(--border-subtle);
  transition: all 0.2s ease;
}

.nav-btn:hover {
  background: var(--color-primary);
  color: #ffffff;
  border-color: var(--color-primary);
  transform: scale(1.05);
}

/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(12px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>
