<script setup lang="ts">
const { theme, toggleTheme } = useTheme();
</script>

<template>
  <button
    type="button"
    class="theme-toggle"
    :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
    :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="toggleTheme"
  >
    <ClientOnly>
      <Icon
        :name="theme === 'dark' ? 'lucide:sun' : 'lucide:moon'"
        class="toggle-icon"
      />
      <template #fallback>
        <Icon name="lucide:sun-moon" class="toggle-icon" />
      </template>
    </ClientOnly>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  color: var(--text);
  background: var(--bg-muted);
  border: 1px solid var(--border);
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease,
    color 0.2s ease;
}

.theme-toggle:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  background: var(--bg-surface);
  transform: translateY(-2px);
}

.toggle-icon {
  width: 17px;
  height: 17px;
  color: currentColor;
}
</style>
