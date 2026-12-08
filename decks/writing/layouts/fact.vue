<template>
  <div class="slidev-layout fact">
    <slot />
  </div>
</template>

<style scoped>
.fact {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.fact :deep(h1) {
  margin: 0;
  font-size: 9rem;
  font-weight: 750;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.fact :deep(p) {
  margin-top: 1.5rem;
  font-size: 1.6rem;
  color: var(--muted);
}
</style>
