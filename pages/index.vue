<script setup lang="ts">
const { data: about } = await useAsyncData("about", () => queryCollection("about").first());

useHead({
  title: "About Me",
  meta: [
    {
      name: "description",
      content: about.value?.description || "About George Mushore - Software and UX Engineer",
    },
  ],
});
</script>

<template>
  <div class="about-container">
    <div v-if="about" class="about-content">
      <!-- Hero Header Section -->
      <section class="hero-section">
        <div class="hero-badge">
          <span class="pulse-dot"></span>
          <span>Available for new projects & opportunities</span>
        </div>

        <h1 class="hero-title">
          {{ about.title }}
        </h1>

        <p class="hero-catchphrase">
          {{ about.catchphrase }}
        </p>

        <div class="hero-actions">
          <NuxtLink to="/blog" class="btn btn-primary">
            <span>Read My Blog</span>
            <Icon name="lucide:arrow-right" class="w-4 h-4" />
          </NuxtLink>

          <a href="mailto:gmu003@gmail.com" class="btn btn-secondary">
            <Icon name="lucide:coffee" class="w-4 h-4" />
            <span>Grab a Coffee</span>
          </a>
        </div>
      </section>

      <!-- Main Two-Column Section: Intro & Philosophy + Curiosities Widget -->
      <div class="grid-layout">
        <div class="main-column">
          <!-- Bio Section -->
          <div class="glass-panel intro-panel">
            <h2 class="panel-heading">
              <Icon name="lucide:user" class="w-5 h-5 text-orange" />
              <span>Background & Focus</span>
            </h2>
            <p class="intro-text">{{ about.description }}</p>
          </div>

          <!-- Philosophy Card -->
          <div class="glass-panel philosophy-panel">
            <div class="philosophy-indicator"></div>
            <div class="philosophy-content">
              <h2 class="panel-heading">
                <Icon name="lucide:compass" class="w-5 h-5 text-orange" />
                <span>Guiding Philosophy</span>
              </h2>
              <blockquote class="philosophy-quote">"{{ about.philosophy }}"</blockquote>
            </div>
          </div>
        </div>

        <!-- Curiosities Widget Column -->
        <div v-if="about.questionsThatPopInMyHead?.length" class="side-column">
          <div class="sticky-wrapper">
            <div class="section-label">
              <span>EXPLORATION</span>
            </div>
            <QuestionsBubbles :questions="about.questionsThatPopInMyHead" />
          </div>
        </div>
      </div>

      <!-- Passions & Focus Areas Grid -->
      <section class="passions-section">
        <div class="section-header">
          <div class="section-label">
            <span>WHAT DRIVES ME</span>
          </div>
          <h2 class="section-title">Core Passions & Expertise</h2>
        </div>

        <div class="passions-grid">
          <div v-for="(passion, idx) in about.passions" :key="idx" class="passion-card">
            <div class="passion-icon-wrapper">
              <Icon :name="passion.icon || 'lucide:sparkles'" class="passion-icon" />
            </div>
            <div class="passion-info">
              <h3 class="passion-title">{{ passion.title }}</h3>
              <p class="passion-desc">{{ passion.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Interactive Connect CTA Banner -->
      <section class="cta-banner">
        <div class="cta-content">
          <h2 class="cta-title">Interested in building something together?</h2>
          <p class="cta-desc">
            Whether you have an idea to collaborate on, need engineering expertise, or just want to
            chat tech and physics.
          </p>
          <div class="cta-buttons">
            <a href="mailto:gmu003@gmail.com" class="btn btn-primary">
              <Icon name="lucide:mail" class="w-4 h-4" />
              <span>Get in Touch</span>
            </a>
            <a
              href="https://www.linkedin.com/in/george-mushore-b17927a2/"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary"
            >
              <Icon name="simple-icons:linkedin" class="w-4 h-4" />
              <span>Connect on LinkedIn</span>
            </a>
            <a
              href="https://github.com/tenderking"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary"
            >
              <Icon name="simple-icons:github" class="w-4 h-4" />
              <span>GitHub</span>
            </a>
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
  animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Hero Section */
.hero-section {
  padding: 2.5rem 0 3.5rem;
  max-width: 800px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-soft);
  backdrop-filter: blur(10px);
  margin-bottom: 1.5rem;
}

.hero-title {
  font-size: clamp(2.5rem, 5vw, 3.75rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.15;
  margin-bottom: 1.25rem;
  background: linear-gradient(135deg, var(--text) 40%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-catchphrase {
  font-size: clamp(1.125rem, 2.5vw, 1.35rem);
  color: var(--text-soft);
  line-height: 1.6;
  font-weight: 400;
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Two Column Layout */
.grid-layout {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 2rem;
  align-items: start;
  margin-bottom: 4rem;
}

.main-column {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.side-column {
  position: relative;
}

.sticky-wrapper {
  position: sticky;
  top: 5.5rem;
}

.section-label {
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--color-primary);
  text-transform: uppercase;
  margin-bottom: 0.75rem;
}

/* Glass Panels */
.glass-panel {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 1.25rem;
  padding: 1.75rem;
  box-shadow: var(--glass-shadow);
  transition: all 0.3s ease;
}

.glass-panel:hover {
  border-color: var(--glass-border-hover);
}

.panel-heading {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--text);
}

.text-orange {
  color: var(--color-primary);
}

.intro-text {
  font-size: var(--text-base);
  line-height: 1.75;
  color: var(--text-soft);
  margin: 0;
}

/* Philosophy Panel */
.philosophy-panel {
  display: flex;
  position: relative;
  overflow: hidden;
}

.philosophy-indicator {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-primary-2) 100%);
}

.philosophy-content {
  width: 100%;
}

.philosophy-quote {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--text);
  font-style: italic;
  margin: 0;
}

/* Passions Section */
.passions-section {
  margin-bottom: 4rem;
}

.section-header {
  margin-bottom: 2rem;
}

.section-title {
  font-size: clamp(1.75rem, 3vw, 2.25rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--text);
}

.passions-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.passion-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 1.25rem;
  padding: 1.75rem;
  box-shadow: var(--glass-shadow);
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

.passion-card:hover {
  transform: translateY(-4px);
  border-color: var(--glass-border-hover);
  box-shadow: var(--glass-shadow-hover);
}

.passion-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(var(--color-primary-rgb), 0.1);
  color: var(--color-primary);
  border: 1px solid rgba(var(--color-primary-rgb), 0.2);
  flex-shrink: 0;
  transition: transform 0.3s ease;
}

.passion-card:hover .passion-icon-wrapper {
  transform: scale(1.1);
  background: var(--color-primary);
  color: #ffffff;
}

.passion-icon {
  width: 24px;
  height: 24px;
}

.passion-info {
  flex: 1;
}

.passion-title {
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 0.4rem;
  color: var(--text);
}

.passion-desc {
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--text-soft);
  margin: 0;
}

/* CTA Banner */
.cta-banner {
  background:
    radial-gradient(circle at top right, rgba(var(--color-primary-rgb), 0.12), transparent 70%),
    var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  border-radius: 1.5rem;
  padding: 3rem 2rem;
  box-shadow: var(--glass-shadow);
  margin-bottom: 2rem;
  text-align: center;
}

.cta-content {
  max-width: 650px;
  margin: 0 auto;
}

.cta-title {
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.cta-desc {
  font-size: var(--text-base);
  color: var(--text-soft);
  line-height: 1.6;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 860px) {
  .grid-layout {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  .sticky-wrapper {
    position: static;
  }
  .passions-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .hero-section {
    padding: 1.5rem 0 2.5rem;
  }
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .cta-banner {
    padding: 2rem 1.25rem;
  }
  .cta-buttons {
    flex-direction: column;
    align-items: stretch;
  }
  .passion-card {
    flex-direction: column;
  }
}
</style>
