<script setup lang="ts">
const { data: posts } = await useAsyncData("blog-index", () => queryCollection("blog").all());

useHead({
  title: "Blog",
  meta: [
    {
      name: "description",
      content: "Articles, learnings, and experiments by George Mushore",
    },
  ],
});
</script>

<template>
  <div class="blog-container">
    <header class="blog-header">
      <div class="header-badge">
        <Icon name="lucide:book-open" class="w-4 h-4 text-orange-500" />
        <span>Writing & Insights</span>
      </div>
      <h1 class="title">Thoughts, Learnings & Experiments</h1>
      <p class="subtitle">
        Deep dives into frontend engineering, creative coding, systems, and observations on tech.
      </p>
    </header>

    <div v-if="posts && posts.length" class="posts-grid">
      <NuxtLink v-for="post in posts" :key="post.path" :to="post.path" class="post-card">
        <div class="card-inner">
          <div class="post-meta-top">
            <time v-if="post.date" class="post-date">
              <Icon name="lucide:calendar" class="w-3.5 h-3.5" />
              <span>{{ post.date }}</span>
            </time>
            <span class="read-more-label">
              <span>Read article</span>
              <Icon name="lucide:arrow-right" class="arrow-icon" />
            </span>
          </div>

          <h2 class="post-title">{{ post.title }}</h2>

          <p v-if="post.description" class="post-desc">
            {{ post.description }}
          </p>

          <div v-if="post.tags && post.tags.length" class="post-tags">
            <span v-for="tag in post.tags" :key="tag" class="tag"> #{{ tag }} </span>
          </div>
        </div>
      </NuxtLink>
    </div>

    <div v-else class="empty-state">
      <div class="empty-icon-wrapper">
        <Icon name="lucide:pen-tool" class="w-8 h-8" />
      </div>
      <h3>No articles published yet</h3>
      <p>Check back soon for new writing and tutorials.</p>
    </div>
  </div>
</template>

<style scoped>
.blog-container {
  max-width: 900px;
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

.blog-header {
  padding: 1rem 0 3rem;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.85rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--color-primary);
  margin-bottom: 1.25rem;
}

.title {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, var(--text) 40%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  font-size: var(--text-base);
  color: var(--text-soft);
  line-height: 1.6;
  max-width: 600px;
  margin: 0;
}

/* Posts Grid */
.posts-grid {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.post-card {
  display: block;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-radius: 1.25rem;
  padding: 1.75rem;
  box-shadow: var(--glass-shadow);
  transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  text-decoration: none;
  position: relative;
  overflow: hidden;
}

.post-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--color-primary);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.post-card:hover {
  transform: translateY(-3px);
  border-color: var(--glass-border-hover);
  box-shadow: var(--glass-shadow-hover);
}

.post-card:hover::before {
  opacity: 1;
}

.post-meta-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.post-date {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  color: var(--color-primary);
  font-size: var(--text-xs);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.read-more-label {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-muted);
  transition: color 0.2s ease;
}

.arrow-icon {
  width: 14px;
  height: 14px;
  transition: transform 0.2s ease;
}

.post-card:hover .read-more-label {
  color: var(--color-primary);
}

.post-card:hover .arrow-icon {
  transform: translateX(4px);
}

.post-title {
  font-size: 1.35rem;
  font-weight: 700;
  line-height: 1.35;
  color: var(--text);
  margin-bottom: 0.6rem;
  transition: color 0.2s ease;
}

.post-card:hover .post-title {
  color: var(--color-primary);
}

.post-desc {
  font-size: var(--text-sm);
  line-height: 1.6;
  color: var(--text-soft);
  margin-bottom: 1.25rem;
}

.post-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  background: var(--bg-muted);
  color: var(--text-soft);
  border: 1px solid var(--border-subtle);
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 500;
  transition: all 0.2s ease;
}

.post-card:hover .tag {
  color: var(--color-primary);
  border-color: rgba(var(--color-primary-rgb), 0.2);
}

.empty-state {
  text-align: center;
  padding: 5rem 1.5rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 1.5rem;
}

.empty-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(var(--color-primary-rgb), 0.1);
  color: var(--color-primary);
  margin-bottom: 1.25rem;
}

.empty-state h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: var(--text-soft);
  margin: 0;
}
</style>
