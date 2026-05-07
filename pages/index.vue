<script setup lang="ts">
const { data: about } = await useAsyncData("about", () =>
  queryCollection("about").first(),
);

useHead({
  title: "About Me",
  meta: [
    {
      name: "description",
      content: about.value?.description || "About George Mushore",
    },
  ],
});
</script>

<template>
  <div class="about-container">
    <div v-if="about" class="about-content">
      <!-- Split layout: left = intro content, right = questions -->
      <!-- Mobile: questions appear before passions -->
      <div class="split-layout">
        <div class="split-left">
          <header class="about-header">
            <h1 class="title">{{ about.title }}</h1>
            <p class="catchphrase">{{ about.catchphrase }}</p>
          </header>

          <section class="intro-section">
            <p class="description">{{ about.description }}</p>
          </section>

          <section class="philosophy-section">
            <h2 class="section-title">Philosophy</h2>
            <div class="philosophy-card">
              <p>{{ about.philosophy }}</p>
            </div>
          </section>
        </div>

        <div v-if="about.questionsThatPopInMyHead?.length" class="split-right">
          <section class="questions-section">
            <h2 class="section-title">Questions that pop in my head</h2>
            <QuestionsBubbles :questions="about.questionsThatPopInMyHead" />
          </section>
        </div>
      </div>

      <!-- Passions below split, full width -->
      <section class="passions-section">
        <h2 class="section-title">My Passions</h2>
        <div class="passions-grid">
          <div
            v-for="(passion, idx) in about.passions"
            :key="idx"
            class="passion-card"
          >
            <h3 class="passion-title">{{ passion.title }}</h3>
            <p class="passion-desc">{{ passion.description }}</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.about-container {
  max-width: 1100px;
  margin: 0 auto;
  animation: fadeIn 0.8s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Split layout: header+intro+philosophy left, questions right */
.split-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
  margin-bottom: 3rem;
}

.split-left {
  order: 1;
}

.split-right {
  order: 2;
  position: sticky;
  top: 6rem;
}

.about-header {
  text-align: left;
  margin-bottom: 2rem;
}

.title {
  font-size: var(--text-xl);
  margin-bottom: 0.5rem;
  color: var(--text);
  font-weight: 400;
  font-style: normal;
}

.catchphrase {
  font-family: var(--font-heading);
  font-size: var(--text-base);
  color: var(--text-soft);
  font-style: normal;
  font-weight: 400;
}

.intro-section {
  padding: 0;
  margin-bottom: 2rem;
}

.description {
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--text);
  font-weight: 400;
  font-style: normal;
}

.section-title {
  font-size: var(--text-lg);
  margin-bottom: 1.25rem;
  font-weight: 400;
  font-style: normal;
  color: var(--text);
  position: relative;
  padding-bottom: 0.6rem;
}

.section-title::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  width: 30px;
  height: 2px;
  background: var(--color-primary);
  border-radius: 2px;
}

.philosophy-section {
  margin-bottom: 0;
}

.philosophy-card {
  padding: 0;
  border-left: 2px solid var(--color-primary);
  padding-left: 1.25rem;
}

.philosophy-card p {
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--text);
  font-weight: 400;
  font-style: normal;
}

.questions-section {
  margin-bottom: 0;
}

/* Passions — full width below split */
.passions-section {
  margin-bottom: 3rem;
}

.passions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0 2rem;
}

.passion-card {
  padding: 1.25rem 0;
  border-bottom: 1px solid rgba(var(--color-primary-rgb), 0.1);
  transition: border-color 0.3s ease;
}

.passion-card:hover {
  border-color: var(--color-primary);
}

.passion-title {
  color: var(--color-primary);
  font-size: var(--text-base);
  margin-bottom: 0.35rem;
  font-weight: 400;
  font-style: normal;
}

.passion-desc {
  color: var(--text-soft);
  line-height: 1.6;
  font-weight: 400;
  font-style: normal;
}

/* Mobile: questions before passions, single column */
@media (max-width: 768px) {
  .split-layout {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .split-left {
    order: 1;
  }

  .split-right {
    order: 2;
    position: static;
    margin-top: 2rem;
    margin-bottom: 0;
  }

  .title {
    font-size: var(--text-lg);
  }

  .passions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
