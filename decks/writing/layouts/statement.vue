<template>
  <div class="slidev-layout statement">
    <slot />
  </div>
</template>

<style scoped>
.statement {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.statement :deep(h1) {
  max-width: 18em;
  font-size: 4.25rem;
  line-height: 1.2;
}
.statement :deep(p) {
  max-width: 32em;
  font-size: 1.6rem;
  color: var(--muted);
}
</style>
