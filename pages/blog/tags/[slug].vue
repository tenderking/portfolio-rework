<script setup lang="ts">
// Get the current tag from route params
const route = useRoute();

// Get all blogs with the specified tag using IN operator for array values
const { data: blogs } = await useAsyncData( () =>
  queryCollection('blog')
  // Use array-contains for single tag
    .where('tags', 'LIKE', `%${route.params.slug}%`)
    .all()

);

</script>

<template>
  <h1># {{ route.params.slug }}</h1>
  
  <div class="filter-controls">
    <NuxtLink to="/blog" class="clear-filter-btn">
      <Icon name="mdi:close-circle-outline" /> Clear Filter
    </NuxtLink>
  </div>

  <div v-if="blogs && blogs.length > 0" class="blog-cards_container">
    <BlogCard v-for="article in blogs" :key="article.path" :article="article" />
  </div>
  <div v-else class="no-posts">
    <p>No posts found with this tag.</p>
  </div>


</template>
<style lang="scss" scoped>
h1 {
  text-align: center;
}

h1 {
  background: -webkit-linear-gradient(
    355deg,
    var(--color-primary) 15%,
    var(--color-accent)
  );
  background-clip: border-box;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 900;
  font-size: 3rem;
  margin-bottom: 0.5rem;
}

.filter-controls {
  display: flex;
  justify-content: center;
  margin-bottom: 2rem;
}

.clear-filter-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  background-color: rgba(var(--color-neutral-rgb), 0.1);
  color: var(--text-soft);
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.2s ease;
  border: 1px solid transparent;

  &:hover {
    background-color: rgba(var(--color-primary-rgb), 0.1);
    color: var(--color-primary);
    border-color: var(--color-primary);
    transform: translateY(-2px);
  }
}

.blog-cards_container {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  grid-gap: 20px;
  max-width: 80rem;
  width: 100%;
  justify-items: center;

  margin-left: auto;
  margin-right: auto;
  padding: 1rem;
}
</style>
