<template>
  <div class="slidev-layout fact">
    <slot />
  </div>
</template>

<style scoped>
.fact {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 9rem;
}
.fact :deep(h1) {
  margin: 0;
  font-family: var(--serif);
  font-size: 10rem;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: lining-nums tabular-nums;
}
.fact :deep(p) {
  max-width: 30em;
  margin-top: 2rem;
  font-size: 1.5rem;
  color: var(--muted);
}
</style>
