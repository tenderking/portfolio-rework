<script setup lang="ts">
const { data: about } = await useAsyncData("about", () => queryCollection("about").first());

const { data: allPosts } = await useAsyncData("home-latest-posts", () =>
  queryCollection("blog").all(),
);

const latestPosts = computed(() => {
  if (!allPosts.value?.length) return [];
  return [...allPosts.value]
    .sort((a, b) => parseBlogDate(b.date) - parseBlogDate(a.date))
    .slice(0, 3);
});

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
      <!-- Asymmetric Editorial Hero with Carved Bantu Mask Centerpiece -->
      <section class="hero-section">
        <div class="hero-copy">
          <div class="hero-badge">
            <span class="pulse-dot"></span>
            <span>Software · UX · Curiosity</span>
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
        </div>

        <div class="hero-totem">
          <BantuMaskShowcase />
        </div>
      </section>

      <PatternDivider label="Background and philosophy" />

      <!-- Main Two-Column Section: Intro & Philosophy + Curiosities Widget -->
      <div class="grid-layout">
        <div class="main-column">
          <!-- Bio Section -->
          <div class="glass-panel intro-panel">
            <h2 class="panel-heading">
              <Icon name="lucide:user" class="w-5 h-5 text-terracotta" />
              <span>Background &amp; Focus</span>
            </h2>
            <p class="intro-text">{{ about.description }}</p>
          </div>

          <!-- Philosophy Card -->
          <div class="glass-panel philosophy-panel">
            <div class="philosophy-indicator" aria-hidden="true"></div>
            <div class="philosophy-content">
              <h2 class="panel-heading">
                <Icon name="lucide:compass" class="w-5 h-5 text-teal" />
                <span>Guiding Philosophy</span>
              </h2>
              <blockquote class="philosophy-quote">“{{ about.philosophy }}”</blockquote>
            </div>
          </div>
        </div>

        <!-- Curiosities Widget Column -->
        <div v-if="about.questionsThatPopInMyHead?.length" class="side-column">
          <div class="sticky-wrapper">
            <div class="section-label">
              <span class="label-diamond" aria-hidden="true"></span>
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
            <span class="label-diamond" aria-hidden="true"></span>
            <span>WHAT DRIVES ME</span>
          </div>
          <h2 class="section-title">Core Passions &amp; Craft</h2>
        </div>

        <div class="passions-grid">
          <div
            v-for="(passion, idx) in about.passions"
            :key="idx"
            class="passion-card"
            :class="{ 'passion-card-teal': idx % 2 === 1 }"
          >
            <div class="passion-icon-wrapper">
              <Icon :name="passion.icon || 'lucide:sparkles'" class="passion-icon" />
            </div>
            <div class="passion-info">
              <div class="passion-top-row">
                <h3 class="passion-title">{{ passion.title }}</h3>
                <span class="passion-index">0{{ idx + 1 }}</span>
              </div>
              <p class="passion-desc">{{ passion.description }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Latest Writing Section -->
      <section v-if="latestPosts.length" class="writing-section">
        <PatternDivider label="Latest writing" />

        <div class="section-header-row">
          <div>
            <div class="section-label">
              <span class="label-diamond label-diamond-teal" aria-hidden="true"></span>
              <span>NOTEBOOK</span>
            </div>
            <h2 class="section-title">Latest Writing</h2>
          </div>

          <NuxtLink to="/blog" class="view-all-link">
            <span>All articles</span>
            <Icon name="lucide:arrow-right" class="w-4 h-4 link-arrow" />
          </NuxtLink>
        </div>

        <div class="writing-grid">
          <NuxtLink
            v-for="post in latestPosts"
            :key="post.path"
            :to="post.path"
            class="writing-card"
          >
            <div class="writing-meta">
              <time v-if="post.date" class="writing-date">
                {{ formatBlogDate(post.date) }}
              </time>
              <span class="writing-read-time">{{ estimateReadingTime(post) }} min read</span>
            </div>

            <h3 class="writing-title">{{ post.title }}</h3>
            <p v-if="post.description" class="writing-desc">{{ post.description }}</p>

            <div class="writing-footer">
              <div v-if="post.tags?.length" class="writing-tags">
                <span v-for="tag in post.tags.slice(0, 2)" :key="tag" class="mini-tag">
                  #{{ tag }}
                </span>
              </div>
              <Icon name="lucide:arrow-up-right" class="writing-arrow" />
            </div>
          </NuxtLink>
        </div>
      </section>

      <!-- Interactive Connect CTA Banner -->
      <section class="cta-banner">
        <span class="cta-corner cta-corner-tl" aria-hidden="true"></span>
        <span class="cta-corner cta-corner-br" aria-hidden="true"></span>

        <div class="cta-content">
          <div class="cta-eyebrow">
            <span class="label-diamond" aria-hidden="true"></span>
            <span>LET'S CONNECT</span>
            <span class="label-diamond label-diamond-teal" aria-hidden="true"></span>
          </div>
          <h2 class="cta-title">Interested in building something together?</h2>
          <p class="cta-desc">
            Whether you have an idea to collaborate on, need engineering expertise, or just want to
            chat tech, music, and physics.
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
              <span>LinkedIn</span>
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
  max-width: 1120px;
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

/* Asymmetric Hero Section */
.hero-section {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 3rem;
  align-items: center;
  padding: 1.75rem 0 1.25rem;
}

.hero-copy {
  max-width: 600px;
}

.hero-totem {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.4rem 0.95rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--text-soft);
  backdrop-filter: blur(10px);
  margin-bottom: 1.6rem;
}

.hero-title {
  font-size: clamp(2.6rem, 5.2vw, 4rem);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.12;
  margin-bottom: 1.35rem;
  background: linear-gradient(135deg, var(--text) 30%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-catchphrase {
  font-size: clamp(1.15rem, 2.2vw, 1.38rem);
  color: var(--text-soft);
  line-height: 1.65;
  font-weight: 400;
  margin-bottom: 2.1rem;
}

.hero-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Section Labels with Carved Diamond Glyph */
.section-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--color-primary);
  text-transform: uppercase;
  margin-bottom: 0.7rem;
}

.label-diamond {
  width: 6px;
  height: 6px;
  background: var(--color-primary);
  transform: rotate(45deg);
  display: inline-block;
  flex-shrink: 0;
}

.label-diamond-teal {
  background: var(--color-teal);
}

/* Two Column Layout */
.grid-layout {
  display: grid;
  grid-template-columns: 1.2fr 0.9fr;
  gap: 2rem;
  align-items: start;
  margin-bottom: 4.25rem;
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

/* Glass Panels */
.glass-panel {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-radius: 1.25rem;
  padding: 1.85rem;
  box-shadow: var(--glass-shadow);
  transition: all 0.3s ease;
}

.glass-panel:hover {
  border-color: var(--glass-border-hover);
}

.panel-heading {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font-size: 1.15rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--text);
}

.text-terracotta {
  color: var(--color-primary);
}

.text-teal {
  color: var(--color-teal);
}

.intro-text {
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--text-soft);
  margin: 0;
}

/* Philosophy Panel */
.philosophy-panel {
  display: flex;
  position: relative;
  overflow: hidden;
  padding-left: 2.1rem;
}

.philosophy-indicator {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, var(--color-primary) 0%, var(--color-teal) 100%);
}

.philosophy-content {
  width: 100%;
}

.philosophy-quote {
  font-family: var(--font-heading);
  font-size: 1.05rem;
  line-height: 1.7;
  color: var(--text);
  font-style: italic;
  margin: 0;
}

/* Passions Section */
.passions-section {
  margin-bottom: 1rem;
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

.passion-card-teal:hover {
  border-color: rgba(var(--color-teal-rgb), 0.45);
}

.passion-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: rgba(var(--color-primary-rgb), 0.12);
  color: var(--color-primary);
  border: 1px solid rgba(var(--color-primary-rgb), 0.24);
  flex-shrink: 0;
  transition: all 0.3s ease;
}

.passion-card-teal .passion-icon-wrapper {
  background: rgba(var(--color-teal-rgb), 0.12);
  color: var(--color-teal);
  border-color: rgba(var(--color-teal-rgb), 0.26);
}

.passion-card:hover .passion-icon-wrapper {
  transform: scale(1.08);
  background: var(--color-primary);
  color: #fffdf9;
}

.passion-card-teal:hover .passion-icon-wrapper {
  background: var(--color-teal);
  color: #fffdf9;
}

.passion-icon {
  width: 22px;
  height: 22px;
}

.passion-info {
  flex: 1;
}

.passion-top-row {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.45rem;
}

.passion-title {
  font-size: 1.12rem;
  font-weight: 700;
  color: var(--text);
}

.passion-index {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
  opacity: 0.7;
}

.passion-desc {
  font-size: var(--text-sm);
  line-height: 1.65;
  color: var(--text-soft);
  margin: 0;
}

/* Latest Writing Section */
.writing-section {
  margin-bottom: 4.25rem;
}

.section-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.view-all-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--color-primary);
  padding: 0.45rem 0.95rem;
  border-radius: 9999px;
  background: rgba(var(--color-primary-rgb), 0.08);
  border: 1px solid rgba(var(--color-primary-rgb), 0.2);
  transition: all 0.25s ease;
}

.view-all-link:hover {
  background: var(--color-primary);
  color: #fffdf9;
}

.view-all-link:hover .link-arrow {
  transform: translateX(3px);
}

.link-arrow {
  transition: transform 0.25s ease;
}

.writing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.4rem;
}

.writing-card {
  display: flex;
  flex-direction: column;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 1.25rem;
  padding: 1.5rem;
  box-shadow: var(--glass-shadow);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  position: relative;
  overflow: hidden;
}

.writing-card::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-teal));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.writing-card:hover {
  transform: translateY(-4px);
  border-color: var(--glass-border-hover);
  box-shadow: var(--glass-shadow-hover);
}

.writing-card:hover::after {
  transform: scaleX(1);
}

.writing-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin-bottom: 0.85rem;
  font-size: var(--text-xs);
}

.writing-date {
  color: var(--color-primary);
  font-weight: 600;
  letter-spacing: 0.03em;
}

.writing-read-time {
  font-family: var(--font-mono);
  color: var(--text-muted);
}

.writing-title {
  font-size: 1.12rem;
  line-height: 1.4;
  color: var(--text);
  margin-bottom: 0.65rem;
  transition: color 0.2s ease;
}

.writing-card:hover .writing-title {
  color: var(--color-primary);
}

.writing-desc {
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--text-soft);
  margin-bottom: 1.25rem;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.writing-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding-top: 0.85rem;
  border-top: 1px solid var(--border-subtle);
}

.writing-tags {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.mini-tag {
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-teal);
  background: rgba(var(--color-teal-rgb), 0.1);
  border: 1px solid rgba(var(--color-teal-rgb), 0.22);
  padding: 0.15rem 0.55rem;
  border-radius: 9999px;
}

.writing-arrow {
  width: 16px;
  height: 16px;
  color: var(--text-muted);
  flex-shrink: 0;
  transition: all 0.25s ease;
}

.writing-card:hover .writing-arrow {
  color: var(--color-primary);
  transform: translate(2px, -2px);
}

/* CTA Banner */
.cta-banner {
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(circle at top right, rgba(var(--color-primary-rgb), 0.14), transparent 60%),
    radial-gradient(circle at bottom left, rgba(var(--color-teal-rgb), 0.13), transparent 60%),
    var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(16px);
  border-radius: 1.5rem;
  padding: 3.25rem 2rem;
  box-shadow: var(--glass-shadow);
  margin-bottom: 1.5rem;
  text-align: center;
}

.cta-corner {
  position: absolute;
  width: 24px;
  height: 24px;
  border-color: rgba(var(--color-primary-rgb), 0.45);
  border-style: solid;
  pointer-events: none;
}

.cta-corner-tl {
  top: 14px;
  left: 14px;
  border-width: 2px 0 0 2px;
  border-radius: 4px 0 0 0;
}

.cta-corner-br {
  bottom: 14px;
  right: 14px;
  border-width: 0 2px 2px 0;
  border-color: rgba(var(--color-teal-rgb), 0.45);
  border-radius: 0 0 4px 0;
}

.cta-content {
  max-width: 650px;
  margin: 0 auto;
}

.cta-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--text-soft);
  margin-bottom: 0.85rem;
}

.cta-title {
  font-size: clamp(1.5rem, 3vw, 2.05rem);
  font-weight: 700;
  margin-bottom: 0.75rem;
  letter-spacing: -0.02em;
}

.cta-desc {
  font-size: var(--text-base);
  color: var(--text-soft);
  line-height: 1.65;
  margin-bottom: 2rem;
}

.cta-buttons {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 0.9rem;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 960px) {
  .writing-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 860px) {
  .hero-section {
    grid-template-columns: 1fr;
    gap: 2.25rem;
    text-align: center;
    padding-top: 0.5rem;
  }
  .hero-copy {
    margin: 0 auto;
  }
  .hero-actions {
    justify-content: center;
  }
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
  .hero-actions {
    flex-direction: column;
    align-items: stretch;
  }
  .cta-banner {
    padding: 2.25rem 1.25rem;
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
