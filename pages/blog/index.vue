<script setup lang="ts">
const route = useRoute();
const router = useRouter();

const { data: rawPosts } = await useAsyncData("blog-index", () => queryCollection("blog").all());

const sortedPosts = computed(() => {
  if (!rawPosts.value?.length) return [];
  return [...rawPosts.value].sort((a, b) => parseBlogDate(b.date) - parseBlogDate(a.date));
});

const selectedTag = ref<string>(typeof route.query.tag === "string" ? route.query.tag : "");
const searchQuery = ref("");

watch(
  () => route.query.tag,
  (val) => {
    selectedTag.value = typeof val === "string" ? val : "";
  },
);

const selectTag = (tag: string) => {
  const next = selectedTag.value === tag ? "" : tag;
  selectedTag.value = next;
  router.replace({ query: next ? { tag: next } : {} });
};

const clearFilters = () => {
  selectedTag.value = "";
  searchQuery.value = "";
  router.replace({ query: {} });
};

const tagCounts = computed(() => {
  const counts = new Map<string, number>();
  for (const post of sortedPosts.value) {
    for (const tag of post.tags || []) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries()).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
});

const filteredPosts = computed(() => {
  const q = searchQuery.value.trim().toLowerCase();
  return sortedPosts.value.filter((post) => {
    const matchesTag = !selectedTag.value || (post.tags || []).includes(selectedTag.value);
    if (!matchesTag) return false;
    if (!q) return true;
    const hay = [post.title, post.description, ...(post.tags || [])].join(" ").toLowerCase();
    return hay.includes(q);
  });
});

const hasActiveFilter = computed(() => Boolean(selectedTag.value || searchQuery.value.trim()));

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
        <Icon name="lucide:book-open" class="w-4 h-4" />
        <span>Writing &amp; Insights</span>
      </div>
      <h1 class="title">Thoughts, Learnings &amp; Experiments</h1>
      <p class="subtitle">
        Deep dives into systems engineering, frontend craft, AI leverage, and observations on tech.
      </p>
    </header>

    <!-- Search & Interactive Tag Filter Controls -->
    <section v-if="sortedPosts.length" class="filter-bar" aria-label="Filter articles">
      <div class="search-row">
        <div class="search-input-wrap">
          <Icon name="lucide:search" class="search-icon" />
          <input
            v-model="searchQuery"
            type="search"
            class="search-input"
            placeholder="Search articles or topics..."
            aria-label="Search articles"
          />
        </div>

        <button
          v-if="hasActiveFilter"
          type="button"
          class="reset-filter-btn"
          @click="clearFilters"
        >
          <Icon name="lucide:rotate-ccw" class="w-3.5 h-3.5" />
          <span>Show all ({{ sortedPosts.length }})</span>
        </button>
      </div>

      <div v-if="tagCounts.length" class="tag-filter-list" role="group" aria-label="Filter by tag">
        <button
          type="button"
          class="filter-pill"
          :class="{ 'filter-pill-active': !selectedTag }"
          @click="selectTag('')"
        >
          <span>All</span>
          <span class="pill-count">{{ sortedPosts.length }}</span>
        </button>

        <button
          v-for="[tag, count] in tagCounts"
          :key="tag"
          type="button"
          class="filter-pill"
          :class="{ 'filter-pill-active': selectedTag === tag }"
          @click="selectTag(tag)"
        >
          <span>#{{ tag }}</span>
          <span class="pill-count">{{ count }}</span>
        </button>
      </div>
    </section>

    <div v-if="filteredPosts.length" class="posts-grid">
      <NuxtLink v-for="post in filteredPosts" :key="post.path" :to="post.path" class="post-card">
        <div class="card-inner">
          <div class="post-meta-top">
            <div class="meta-left">
              <time v-if="post.date" class="post-date">
                <Icon name="lucide:calendar" class="w-3.5 h-3.5" />
                <span>{{ formatBlogDate(post.date) }}</span>
              </time>
              <span class="meta-dot" aria-hidden="true">◆</span>
              <span class="read-time">{{ estimateReadingTime(post) }} min read</span>
            </div>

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
            <button
              v-for="tag in post.tags"
              :key="tag"
              type="button"
              class="tag"
              :class="{ 'tag-selected': selectedTag === tag }"
              @click.prevent.stop="selectTag(tag)"
            >
              #{{ tag }}
            </button>
          </div>
        </div>
      </NuxtLink>
    </div>

    <div v-else class="empty-state">
      <div class="empty-icon-wrapper">
        <Icon name="lucide:filter-x" class="w-7 h-7" />
      </div>
      <h3>{{ hasActiveFilter ? "No matching articles" : "No articles published yet" }}</h3>
      <p>
        {{
          hasActiveFilter
            ? "Try clearing your active tag or search filter to browse every post."
            : "Check back soon for new writing and tutorials."
        }}
      </p>
      <button v-if="hasActiveFilter" type="button" class="btn btn-primary empty-reset" @click="clearFilters">
        <Icon name="lucide:rotate-ccw" class="w-4 h-4" />
        <span>Reset filters</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.blog-container {
  max-width: 920px;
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
  padding: 0.75rem 0 2.25rem;
}

.header-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0.9rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  color: var(--color-teal);
  margin-bottom: 1.2rem;
}

.title {
  font-size: clamp(2rem, 4vw, 2.85rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.2;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, var(--text) 35%, var(--color-primary) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  font-size: var(--text-base);
  color: var(--text-soft);
  line-height: 1.65;
  max-width: 620px;
  margin: 0;
}

/* Filter Bar */
.filter-bar {
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  backdrop-filter: blur(14px);
  border-radius: 1.25rem;
  padding: 1.15rem 1.25rem;
  margin-bottom: 2rem;
  box-shadow: var(--glass-shadow);
  display: flex;
  flex-direction: column;
  gap: 0.95rem;
}

.search-row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.search-input-wrap {
  position: relative;
  flex: 1;
  min-width: 220px;
}

.search-icon {
  position: absolute;
  left: 0.9rem;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: var(--text-muted);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 0.6rem 0.9rem 0.6rem 2.45rem;
  border-radius: 9999px;
  border: 1px solid var(--border);
  background: var(--bg-surface);
  color: var(--text);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(var(--color-primary-rgb), 0.14);
}

.search-input::placeholder {
  color: var(--text-muted);
}

.reset-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.55rem 0.95rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--color-primary);
  background: rgba(var(--color-primary-rgb), 0.1);
  border: 1px solid rgba(var(--color-primary-rgb), 0.28);
  transition: all 0.2s ease;
}

.reset-filter-btn:hover {
  background: var(--color-primary);
  color: #fffdf9;
}

.tag-filter-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.filter-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.32rem 0.78rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-soft);
  background: var(--bg-muted);
  border: 1px solid var(--border-subtle);
  transition: all 0.2s ease;
}

.filter-pill:hover {
  color: var(--text);
  border-color: rgba(var(--color-primary-rgb), 0.35);
}

.filter-pill-active {
  background: var(--color-primary);
  color: #fffdf9;
  border-color: var(--color-primary);
}

.filter-pill-active:hover {
  color: #fffdf9;
}

.pill-count {
  font-family: var(--font-mono);
  font-size: 0.68rem;
  opacity: 0.75;
}

/* Posts Grid */
.posts-grid {
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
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
  background: linear-gradient(180deg, var(--color-primary), var(--color-teal));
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
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  flex-wrap: wrap;
}

.meta-left {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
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

.meta-dot {
  font-size: 0.45rem;
  color: var(--color-teal);
  opacity: 0.8;
}

.read-time {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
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
  line-height: 1.65;
  color: var(--text-soft);
  margin-bottom: 1.25rem;
}

.post-tags {
  display: flex;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.tag {
  background: rgba(var(--color-teal-rgb), 0.1);
  color: var(--color-teal);
  border: 1px solid rgba(var(--color-teal-rgb), 0.22);
  padding: 0.2rem 0.65rem;
  border-radius: 9999px;
  font-size: var(--text-xs);
  font-weight: 600;
  transition: all 0.2s ease;
}

.tag:hover,
.tag-selected {
  background: var(--color-teal);
  color: #fffdf9;
  border-color: var(--color-teal);
}

.empty-state {
  text-align: center;
  padding: 4.5rem 1.5rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 1.5rem;
}

.empty-icon-wrapper {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(var(--color-primary-rgb), 0.1);
  color: var(--color-primary);
  margin-bottom: 1.15rem;
}

.empty-state h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
}

.empty-state p {
  color: var(--text-soft);
  margin: 0 auto 1.5rem;
  max-width: 420px;
}

.empty-reset {
  margin-top: 0.25rem;
}
</style>
