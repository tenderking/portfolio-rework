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
  <article class="post-layout">
    <div v-if="post">
      <header class="post-header">
        <NuxtLink to="/blog" class="back-link">&larr; Back to Blog</NuxtLink>
        <div class="post-meta">
          <time class="meta-item">{{ post.date }}</time>
          <span class="meta-item" v-if="post.author">by {{ post.author }}</span>
        </div>
        <h1 class="post-title">{{ post.title }}</h1>
        <div class="post-tags" v-if="post.tags && post.tags.length">
          <span v-for="tag in post.tags" :key="tag" class="tag">{{ tag }}</span>
        </div>
      </header>

      <section class="post-body">
        <ContentRenderer v-if="post" :value="post" />
      </section>
    </div>

    <div v-else class="not-found">
      <h1>Post not found</h1>
      <NuxtLink to="/blog" class="back-link">Return to blog</NuxtLink>
    </div>
  </article>
</template>

<style scoped>
.post-layout {
  max-width: 800px;
  margin: 0 auto;
  animation: fadeIn 0.6s ease-out forwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(15px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.post-header {
  margin-bottom: 3rem;
  text-align: left;
  border-bottom: 1px solid rgba(var(--color-primary-rgb), 0.1);
  padding-bottom: 2rem;
}

.back-link {
  display: inline-block;
  color: var(--color-primary);
  font-weight: 400;
  margin-bottom: 1.5rem;
  transition: transform 0.2s ease;
  text-decoration: none;
  font-size: var(--text-sm);
}
.back-link:hover {
  transform: translateX(-5px);
  text-decoration: underline;
}

.post-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.75rem;
  color: var(--text-soft);
  font-size: var(--text-sm);
  font-weight: 400;
}

.meta-item {
  position: relative;
}

.meta-item + .meta-item::before {
  content: "•";
  position: absolute;
  left: -12px;
  color: var(--text-soft);
  opacity: 0.5;
}

.post-title {
  font-size: var(--text-xl);
  line-height: 1.3;
  margin: 0 0 1rem;
  color: var(--text);
  font-weight: 400;
  font-style: normal;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  color: var(--color-primary);
  padding: 0.2rem 0;
  font-size: var(--text-xs);
  font-weight: 400;
}

.tag::before {
  content: "#";
}

.post-body {
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--text);
  padding: 0;
}

/* Base styles for markdown content rendered by ContentRenderer */
:deep(.post-body) h2 {
  font-size: var(--text-lg);
  margin: 2.5rem 0 1rem;
  color: var(--text);
  font-weight: 400;
}

:deep(.post-body) h3 {
  font-size: var(--text-base);
  margin: 2rem 0 1rem;
  font-weight: 400;
}

:deep(.post-body) p {
  margin-bottom: 1.5rem;
  color: inherit;
  font-weight: 400;
}

:deep(.post-body) a {
  color: var(--color-primary);
  text-decoration: underline;
  font-weight: 400;
}

:deep(.post-body) a:hover {
  color: var(--color-primary-2);
}

:deep(.post-body) ul,
:deep(.post-body) ol {
  margin-bottom: 1.5rem;
  padding-left: 2rem;
}

:deep(.post-body) li {
  margin-bottom: 0.5rem;
}

:deep(.post-body) blockquote {
  border-left: 2px solid var(--color-primary);
  padding-left: 1.25rem;
  margin: 2rem 0;
  font-style: normal;
  color: var(--text-soft);
  padding: 0.75rem 1.25rem;
}

:deep(.post-body) pre {
  background: rgba(0, 0, 0, 0.15) !important;
  border-radius: 6px;
  padding: 1.25rem;
  overflow-x: auto;
  margin: 1.5rem 0;
}

:deep(.post-body) code {
  font-family: monospace;
  background: rgba(var(--color-primary-rgb), 0.08);
  padding: 0.15rem 0.35rem;
  border-radius: 3px;
  font-size: 0.9em;
  color: var(--color-primary);
}

:deep(.post-body) pre code {
  background: transparent;
  padding: 0;
  color: inherit;
}

.not-found {
  text-align: left;
  padding: 3rem 0;
}

.not-found h1 {
  font-weight: 400;
}

@media (max-width: 768px) {
  .post-title {
    font-size: var(--text-lg);
  }
  .post-body {
    padding: 0;
  }
}
</style>
