<template>
  <div class="slidev-layout section">
    <slot />
  </div>
</template>

<style scoped>
.section {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.section :deep(h1) {
  font-size: 5.5rem;
  margin: 0 0 1.25rem;
  line-height: 1.15;
}
.section :deep(p) {
  font-size: 1.75rem;
  color: var(--muted);
}
</style>
