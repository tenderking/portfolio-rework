<script setup lang="ts">
defineProps<{
  label?: string;
}>();
</script>

<template>
  <div class="pattern-divider" role="separator" :aria-label="label || 'Section divider'">
    <span class="divider-line divider-line-left"></span>
    <svg class="divider-motif" viewBox="0 0 120 20" fill="none" aria-hidden="true">
      <!-- Left chevron triangles -->
      <polygon points="18,10 25,5 25,15" fill="var(--color-teal)" opacity="0.65" />
      <polygon points="32,10 38,6 38,14" fill="var(--color-primary)" opacity="0.7" />
      <!-- Central carved Bantu diamond -->
      <polygon
        points="60,2 69,10 60,18 51,10"
        stroke="var(--color-primary)"
        stroke-width="1.5"
        fill="rgba(var(--color-primary-rgb), 0.12)"
      />
      <polygon points="60,6.5 63.5,10 60,13.5 56.5,10" fill="var(--color-bone)" />
      <!-- Right chevron triangles -->
      <polygon points="88,10 82,6 82,14" fill="var(--color-primary)" opacity="0.7" />
      <polygon points="102,10 95,5 95,15" fill="var(--color-teal)" opacity="0.65" />
    </svg>
    <span class="divider-line divider-line-right"></span>
  </div>
</template>

<style scoped>
.pattern-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin: 3.5rem 0;
  opacity: 0.9;
}

.divider-line {
  flex: 1;
  height: 1px;
}

.divider-line-left {
  background: linear-gradient(90deg, transparent 0%, var(--border) 65%, rgba(var(--color-primary-rgb), 0.35) 100%);
}

.divider-line-right {
  background: linear-gradient(90deg, rgba(var(--color-primary-rgb), 0.35) 0%, var(--border) 35%, transparent 100%);
}

.divider-motif {
  width: 112px;
  height: 18px;
  flex-shrink: 0;
}
</style>
