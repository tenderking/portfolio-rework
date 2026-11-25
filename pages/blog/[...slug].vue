<script setup lang="ts">
const route = useRoute();

const { data: post } = await useAsyncData(`blog-${route.path}`, () =>
  queryCollection("blog").path(route.path).first(),
);

const { data: allPosts } = await useAsyncData("blog-nav-list", () =>
  queryCollection("blog").all(),
);

const adjacentPosts = computed(() => {
  if (!allPosts.value?.length || !post.value) return { prev: null, next: null };
  const sorted = [...allPosts.value].sort((a, b) => parseBlogDate(b.date) - parseBlogDate(a.date));
  const idx = sorted.findIndex((p) => p.path === post.value?.path);
  return {
    newer: idx > 0 ? sorted[idx - 1] : null,
    older: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null,
  };
});

const readProgress = ref(0);

const updateProgress = () => {
  if (!import.meta.client) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  readProgress.value = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
};

onMounted(() => {
  updateProgress();
  window.addEventListener("scroll", updateProgress, { passive: true });
});

onUnmounted(() => {
  if (import.meta.client) {
    window.removeEventListener("scroll", updateProgress);
  }
});

useHead({
  title: post.value?.title || "Blog Post",
  meta: [
    {
      name: "description",
      content: post.value?.description || "A blog post by George Mushore",
    },
  ],
});
</script>

<template>
  <article class="post-container">
    <!-- Reading Progress Bar -->
    <div class="reading-progress-track" aria-hidden="true">
      <div class="reading-progress-fill" :style="{ width: `${readProgress}%` }"></div>
    </div>

    <div v-if="post" class="post-wrapper">
      <!-- Post Navigation & Header -->
      <header class="post-header">
        <NuxtLink to="/blog" class="back-link">
          <Icon name="lucide:arrow-left" class="w-4 h-4 back-icon" />
          <span>Back to all articles</span>
        </NuxtLink>

        <div class="post-meta">
          <time v-if="post.date" class="meta-item">
            <Icon name="lucide:calendar" class="w-3.5 h-3.5 text-terracotta" />
            <span>{{ formatBlogDate(post.date) }}</span>
          </time>
          <span class="meta-item">
            <Icon name="lucide:clock" class="w-3.5 h-3.5 text-teal" />
            <span>{{ estimateReadingTime(post) }} min read</span>
          </span>
          <span v-if="post.author" class="meta-item">
            <Icon name="lucide:user" class="w-3.5 h-3.5" />
            <span>{{ post.author }}</span>
          </span>
        </div>

        <h1 class="post-title">{{ post.title }}</h1>

        <p v-if="post.description" class="post-lead">
          {{ post.description }}
        </p>

        <div v-if="post.tags && post.tags.length" class="post-tags">
          <NuxtLink
            v-for="tag in post.tags"
            :key="tag"
            :to="{ path: '/blog', query: { tag } }"
            class="tag"
          >
            #{{ tag }}
          </NuxtLink>
        </div>
      </header>

      <!-- Markdown Body -->
      <section class="post-body">
        <ContentRenderer v-if="post" :value="post" />
      </section>

      <!-- Adjacent Articles Navigation -->
      <nav
        v-if="adjacentPosts.newer || adjacentPosts.older"
        class="adjacent-nav"
        aria-label="More articles"
      >
        <NuxtLink v-if="adjacentPosts.newer" :to="adjacentPosts.newer.path" class="adjacent-card">
          <span class="adjacent-label">
            <Icon name="lucide:arrow-left" class="w-3.5 h-3.5" />
            <span>Newer article</span>
          </span>
          <span class="adjacent-title">{{ adjacentPosts.newer.title }}</span>
        </NuxtLink>
        <div v-else></div>

        <NuxtLink
          v-if="adjacentPosts.older"
          :to="adjacentPosts.older.path"
          class="adjacent-card adjacent-card-right"
        >
          <span class="adjacent-label">
            <span>Older article</span>
            <Icon name="lucide:arrow-right" class="w-3.5 h-3.5" />
          </span>
          <span class="adjacent-title">{{ adjacentPosts.older.title }}</span>
        </NuxtLink>
      </nav>

      <!-- Article Footer -->
      <footer class="post-footer">
        <div class="footer-cta-card">
          <h3>Thanks for reading!</h3>
          <p>Have thoughts or want to discuss this topic further? Feel free to reach out.</p>
          <div class="footer-actions">
            <a href="mailto:gmu003@gmail.com" class="btn btn-primary">
              <Icon name="lucide:mail" class="w-4 h-4" />
              <span>Send a message</span>
            </a>
            <NuxtLink to="/blog" class="btn btn-secondary">
              <span>More articles</span>
              <Icon name="lucide:arrow-right" class="w-4 h-4" />
            </NuxtLink>
          </div>
        </div>
      </footer>
    </div>

    <div v-else class="not-found">
      <div class="not-found-card">
        <h1>Post not found</h1>
        <p>The requested article doesn't seem to exist or may have moved.</p>
        <NuxtLink to="/blog" class="btn btn-primary">
          <Icon name="lucide:arrow-left" class="w-4 h-4" />
          <span>Return to Blog</span>
        </NuxtLink>
      </div>
    </div>
  </article>
</template>

<style scoped>
.reading-progress-track {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  z-index: 200;
  background: transparent;
  pointer-events: none;
}

.reading-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-primary), var(--color-teal));
  transition: width 0.08s linear;
}

.post-container {
  max-width: 820px;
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

.post-header {
  margin-bottom: 3rem;
  padding-bottom: 2.25rem;
  border-bottom: 1px solid var(--border);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-primary);
  font-size: var(--text-sm);
  font-weight: 600;
  margin-bottom: 1.75rem;
  transition: all 0.2s ease;
}

.back-link:hover .back-icon {
  transform: translateX(-4px);
}

.back-icon {
  transition: transform 0.2s ease;
}

.post-meta {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
  color: var(--text-soft);
  font-size: var(--text-sm);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}

.text-terracotta {
  color: var(--color-primary);
}

.text-teal {
  color: var(--color-teal);
}

.post-title {
  font-size: clamp(2.15rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0 0 1.25rem;
  color: var(--text);
}

.post-lead {
  font-size: 1.15rem;
  line-height: 1.65;
  color: var(--text-soft);
  margin-bottom: 1.5rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: rgba(var(--color-teal-rgb), 0.1);
  color: var(--color-teal);
  border: 1px solid rgba(var(--color-teal-rgb), 0.24);
  padding: 0.22rem 0.75rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  transition: all 0.2s ease;
}

.tag:hover {
  background: var(--color-teal);
  color: #fffdf9;
  border-color: var(--color-teal);
}

/* Post Body */
.post-body {
  font-size: 1.0625rem;
  line-height: 1.82;
  color: var(--text);
}

/* Hide redundant H1 inside markdown body when already shown in .post-header */
:deep(.post-body > div > h1:first-child),
:deep(.post-body > h1:first-child) {
  display: none;
}

:deep(.post-body) h2 {
  font-size: 1.7rem;
  margin: 2.75rem 0 1rem;
  color: var(--text);
  letter-spacing: -0.01em;
}

:deep(.post-body) h3 {
  font-size: 1.32rem;
  margin: 2.25rem 0 0.75rem;
  color: var(--text);
}

:deep(.post-body) h4 {
  font-size: 1.12rem;
  margin: 1.75rem 0 0.6rem;
  color: var(--text);
}

:deep(.post-body) p {
  margin-bottom: 1.55rem;
  color: var(--text-soft);
  line-height: 1.82;
}

:deep(.post-body) strong {
  color: var(--text);
}

:deep(.post-body) hr {
  border: none;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(var(--color-primary-rgb), 0.35),
    rgba(var(--color-teal-rgb), 0.35),
    transparent
  );
  margin: 2.5rem 0;
}

:deep(.post-body) a {
  color: var(--color-primary);
  text-decoration: underline;
  text-underline-offset: 3px;
  font-weight: 500;
}

:deep(.post-body) a:hover {
  color: var(--color-primary-hover);
}

:deep(.post-body) ul,
:deep(.post-body) ol {
  margin-bottom: 1.75rem;
  padding-left: 1.5rem;
  color: var(--text-soft);
}

:deep(.post-body) li {
  margin-bottom: 0.6rem;
}

:deep(.post-body) blockquote {
  border-left: 3px solid var(--color-primary);
  background: var(--glass-bg);
  border-radius: 0 0.75rem 0.75rem 0;
  padding: 1.25rem 1.5rem;
  margin: 2.5rem 0;
  font-style: italic;
  color: var(--text);
}

:deep(.post-body) pre {
  background: #17120e !important;
  color: #f5efe6 !important;
  border: 1px solid rgba(235, 212, 185, 0.14);
  border-radius: 1rem;
  padding: 1.5rem;
  overflow-x: auto;
  margin: 2rem 0;
  box-shadow: 0 12px 28px -6px rgba(0, 0, 0, 0.35);
}

:deep(.post-body) code {
  font-family: var(--font-mono);
  background: rgba(var(--color-primary-rgb), 0.12);
  color: var(--color-primary);
  padding: 0.15rem 0.42rem;
  border-radius: 5px;
  font-size: 0.88em;
}

:deep(.post-body) pre code {
  background: transparent;
  padding: 0;
  color: inherit;
  font-size: 0.9em;
}

:deep(.post-body)::after {
  content: "";
  display: table;
  clear: both;
}

:deep(.post-body) img {
  max-width: 100%;
  border-radius: 1rem;
  margin-top: 1.5rem;
  margin-bottom: 1.5rem;
  border: 1px solid var(--border);
  box-shadow: var(--glass-shadow);
}

:deep(.post-body) img.article-img {
  margin-right: 1.5rem;
  margin-bottom: 1rem;
  object-fit: cover;
}

/* Adjacent Navigation */
.adjacent-nav {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
  margin-top: 3.5rem;
  padding-top: 2.25rem;
  border-top: 1px solid var(--border);
}

.adjacent-card {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  padding: 1.25rem;
  border-radius: 1rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  transition: all 0.25s ease;
}

.adjacent-card:hover {
  border-color: var(--glass-border-hover);
  transform: translateY(-2px);
}

.adjacent-card-right {
  text-align: right;
  align-items: flex-end;
}

.adjacent-label {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--color-primary);
}

.adjacent-title {
  font-family: var(--font-heading);
  font-size: 0.98rem;
  font-weight: 700;
  color: var(--text);
  line-height: 1.4;
}

/* Post Footer */
.post-footer {
  margin-top: 2.5rem;
}

.footer-cta-card {
  background:
    radial-gradient(circle at top right, rgba(var(--color-primary-rgb), 0.1), transparent 60%),
    radial-gradient(circle at bottom left, rgba(var(--color-teal-rgb), 0.1), transparent 60%),
    var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(12px);
  border-radius: 1.25rem;
  padding: 2.5rem 2rem;
  text-align: center;
  box-shadow: var(--glass-shadow);
}

.footer-cta-card h3 {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.footer-cta-card p {
  color: var(--text-soft);
  max-width: 500px;
  margin: 0 auto 1.75rem;
}

.footer-actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  flex-wrap: wrap;
}

/* Not Found */
.not-found {
  text-align: center;
  padding: 4rem 1rem;
}

.not-found-card {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 1.5rem;
  padding: 3rem 2rem;
  max-width: 500px;
  margin: 0 auto;
}

.not-found h1 {
  margin-bottom: 1rem;
}

.not-found p {
  margin-bottom: 2rem;
}

@media (max-width: 640px) {
  .adjacent-nav {
    grid-template-columns: 1fr;
  }
  .adjacent-card-right {
    text-align: left;
    align-items: flex-start;
  }
}
</style>
