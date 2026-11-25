<script setup lang="ts">
const props = defineProps<{
  questions: string[];
}>();

const currentIndex = ref(0);
const isPaused = ref(false);
const cycleTick = ref(0);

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
  }, 6500);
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
  cycleTick.value++;
};

const prevQuestion = () => {
  if (!props.questions?.length) return;
  currentIndex.value = (currentIndex.value - 1 + props.questions.length) % props.questions.length;
  cycleTick.value++;
};

const selectQuestion = (index: number) => {
  currentIndex.value = index;
  cycleTick.value++;
};

onMounted(() => {
  startAutoCycle();
});

onUnmounted(() => {
  stopAutoCycle();
});
</script>

<template>
  <div
    class="questions-card"
    :class="{ 'is-paused': isPaused }"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
  >
    <div class="card-header">
      <div class="spark-badge">
        <Icon name="lucide:sparkles" class="w-4 h-4" />
        <span>Questions in my head</span>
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
          <span class="quote-mark" aria-hidden="true">“</span>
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
          type="button"
          class="dot-btn"
          :class="{ 'dot-active': idx === currentIndex % questions.length }"
          :aria-label="`Go to question ${idx + 1}`"
          @click="selectQuestion(idx)"
        ></button>
      </div>

      <div class="nav-buttons">
        <button type="button" class="nav-btn" aria-label="Previous question" @click="prevQuestion">
          <Icon name="lucide:chevron-left" class="w-4 h-4" />
        </button>
        <button type="button" class="nav-btn" aria-label="Next question" @click="nextQuestion">
          <Icon name="lucide:chevron-right" class="w-4 h-4" />
        </button>
      </div>
    </div>

    <!-- Subtle auto-cycle progress bar -->
    <div class="cycle-progress" aria-hidden="true">
      <div :key="cycleTick" class="cycle-progress-fill"></div>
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
  background: linear-gradient(
    90deg,
    var(--color-primary) 0%,
    var(--color-teal) 70%,
    transparent 100%
  );
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  gap: 0.75rem;
}

.spark-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: var(--text-xs);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--color-teal);
}

.question-counter {
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  font-weight: 600;
  color: var(--text-soft);
  background: var(--bg-muted);
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  border: 1px solid var(--border-subtle);
}

.text-muted {
  color: var(--text-muted);
  margin: 0 0.15rem;
}

.question-body {
  min-height: 124px;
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
  font-size: 3.25rem;
  line-height: 1;
  color: var(--color-primary);
  opacity: 0.32;
  position: absolute;
  top: -1.35rem;
  left: -0.45rem;
  pointer-events: none;
}

.question-quote {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  line-height: 1.58;
  font-style: italic;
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
  gap: 0.4rem;
}

.dot-btn {
  width: 7px;
  height: 7px;
  border-radius: 9999px;
  background: var(--text-muted);
  opacity: 0.35;
  padding: 0;
  transition: all 0.25s ease;
}

.dot-btn:hover {
  opacity: 0.75;
}

.dot-active {
  width: 22px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-teal));
  opacity: 1;
}

.nav-buttons {
  display: flex;
  align-items: center;
  gap: 0.4rem;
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
  color: #fffdf9;
  border-color: var(--color-primary);
  transform: scale(1.06);
}

.cycle-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--border-subtle);
}

.cycle-progress-fill {
  height: 100%;
  width: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-teal));
  transform-origin: left center;
  animation: progressSweep 6.5s linear forwards;
}

.questions-card.is-paused .cycle-progress-fill {
  animation-play-state: paused;
}

@keyframes progressSweep {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

/* Transitions */
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
