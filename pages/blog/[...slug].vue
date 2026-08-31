<script setup lang="ts">
const route = useRoute();

// Fetch exactly this post based on route path
const { data: post } = await useAsyncData(`blog-${route.path}`, () =>
  queryCollection("blog").path(route.path).first(),
);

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
    <div v-if="post" class="post-wrapper">
      <!-- Post Navigation & Header -->
      <header class="post-header">
        <NuxtLink to="/blog" class="back-link">
          <Icon name="lucide:arrow-left" class="w-4 h-4 back-icon" />
          <span>Back to all articles</span>
        </NuxtLink>

        <div class="post-meta">
          <time class="meta-item">
            <Icon name="lucide:calendar" class="w-3.5 h-3.5" />
            <span>{{ post.date }}</span>
          </time>
          <span class="meta-item" v-if="post.author">
            <Icon name="lucide:user" class="w-3.5 h-3.5" />
            <span>{{ post.author }}</span>
          </span>
        </div>

        <h1 class="post-title">{{ post.title }}</h1>

        <p v-if="post.description" class="post-lead">
          {{ post.description }}
        </p>

        <div class="post-tags" v-if="post.tags && post.tags.length">
          <span v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</span>
        </div>
      </header>

      <!-- Markdown Body -->
      <section class="post-body">
        <ContentRenderer v-if="post" :value="post" />
      </section>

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
  padding-bottom: 2.5rem;
  border-bottom: 1px solid var(--border);
}

.back-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-primary);
  font-size: var(--text-sm);
  font-weight: 600;
  margin-bottom: 2rem;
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
  margin-bottom: 1rem;
  color: var(--text-soft);
  font-size: var(--text-sm);
}

.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.post-title {
  font-size: clamp(2.25rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  margin: 0 0 1.25rem;
  color: var(--text);
}

.post-lead {
  font-size: 1.15rem;
  line-height: 1.6;
  color: var(--text-soft);
  margin-bottom: 1.5rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: rgba(var(--color-primary-rgb), 0.08);
  color: var(--color-primary);
  border: 1px solid rgba(var(--color-primary-rgb), 0.2);
  padding: 0.2rem 0.75rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
}

/* Post Body */
.post-body {
  font-size: 1.0625rem;
  line-height: 1.8;
  color: var(--text);
}

:deep(.post-body) h2 {
  font-size: 1.75rem;
  margin: 3rem 0 1rem;
  color: var(--text);
  letter-spacing: -0.01em;
}

:deep(.post-body) h3 {
  font-size: 1.35rem;
  margin: 2.25rem 0 0.75rem;
  color: var(--text);
}

:deep(.post-body) p {
  margin-bottom: 1.6rem;
  color: var(--text-soft);
  line-height: 1.8;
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
  background: #0f172a !important;
  color: #f8fafc !important;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 1rem;
  padding: 1.5rem;
  overflow-x: auto;
  margin: 2rem 0;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.3);
}

:deep(.post-body) code {
  font-family: var(--font-mono);
  background: rgba(var(--color-primary-rgb), 0.1);
  color: var(--color-primary);
  padding: 0.15rem 0.4rem;
  border-radius: 4px;
  font-size: 0.88em;
}

:deep(.post-body) pre code {
  background: transparent;
  padding: 0;
  color: inherit;
  font-size: 0.9em;
}

:deep(.post-body) img {
  max-width: 100%;
  border-radius: 1rem;
  margin: 2rem 0;
  border: 1px solid var(--border);
  box-shadow: var(--glass-shadow);
}

/* Post Footer */
.post-footer {
  margin-top: 4rem;
  padding-top: 3rem;
  border-top: 1px solid var(--border);
}

.footer-cta-card {
  background: var(--glass-bg);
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
</style>
