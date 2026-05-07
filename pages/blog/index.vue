<script setup lang="ts">
const { data: posts } = await useAsyncData("blog-index", () =>
  queryCollection("blog").all(),
);

useHead({
  title: "Blog",
  meta: [{ name: "description", content: "Read my thoughts and tutorials." }],
});
</script>

<template>
  <div class="blog-container">
    <header class="blog-header">
      <h1 class="title">Blog</h1>
      <p class="subtitle">Thoughts, learnings, and creative experiments.</p>
    </header>

    <div v-if="posts && posts.length" class="posts-grid">
      <NuxtLink
        v-for="post in posts"
        :key="post.path"
        :to="post.path"
        class="post-card"
      >
        <div class="post-content">
          <time class="post-date" v-if="post.date">{{ post.date }}</time>
          <h2 class="post-title">{{ post.title }}</h2>
          <p class="post-desc" v-if="post.description">
            {{ post.description }}
          </p>
          <div class="post-tags" v-if="post.tags && post.tags.length">
            <span v-for="tag in post.tags" :key="tag" class="tag">{{
              tag
            }}</span>
          </div>
        </div>
      </NuxtLink>
    </div>

    <div v-else class="empty-state">
      <p>No posts published yet. Check back later!</p>
    </div>
  </div>
</template>

<style scoped>
.blog-container {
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

.blog-header {
  text-align: left;
  margin-bottom: 3rem;
}

.title {
  font-size: var(--text-xl);
  margin-bottom: 0.5rem;
  color: var(--text);
  font-weight: 400;
  font-style: normal;
}

.subtitle {
  font-size: var(--text-base);
  color: var(--text-soft);
  font-weight: 400;
  font-style: normal;
}

.posts-grid {
  display: flex;
  flex-direction: column;
  gap: 0;
}

.post-card {
  display: block;
  padding: 1.5rem 0;
  border-bottom: 1px solid rgba(var(--color-primary-rgb), 0.1);
  transition: border-color 0.3s ease;
  text-decoration: none;
  cursor: pointer;
}

.post-card:hover {
  border-color: var(--color-primary);
}

.post-date {
  display: block;
  color: var(--color-primary);
  font-size: var(--text-xs);
  font-weight: 400;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 0.5rem;
}

.post-title {
  color: var(--text);
  font-size: var(--text-lg);
  font-weight: 400;
  font-style: normal;
  margin-bottom: 0.5rem;
  transition: color 0.3s ease;
}

.post-card:hover .post-title {
  color: var(--color-primary);
}

.post-desc {
  color: var(--text-soft);
  font-size: var(--text-sm);
  line-height: 1.6;
  margin-bottom: 0.75rem;
  font-weight: 400;
  font-style: normal;
  max-width: 55ch;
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

.empty-state {
  padding: 3rem 0;
}

.empty-state p {
  color: var(--text-soft);
  font-size: var(--text-base);
  font-weight: 400;
}

@media (max-width: 768px) {
  .title {
    font-size: var(--text-lg);
  }
  .post-title {
    font-size: var(--text-base);
  }
}
</style>
