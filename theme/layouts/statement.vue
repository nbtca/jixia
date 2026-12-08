<template>
  <div class="slidev-layout statement">
    <slot />
  </div>
</template>

<style scoped>
.statement {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 9rem;
  padding-right: 9rem;
}
.statement :deep(h1) {
  font-size: 4rem;
  line-height: 1.35;
}
.statement :deep(p) {
  max-width: 32em;
  font-size: 1.5rem;
  color: var(--muted);
}
</style>
