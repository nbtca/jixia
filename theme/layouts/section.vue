<script setup lang="ts">
// `no` is the part number, shown large beside the title.
defineProps<{ no?: string }>();
</script>

<template>
  <div class="slidev-layout section">
    <div class="slips" />
    <span v-if="no" class="no">第{{ no }}讲</span>
    <div class="body"><slot /></div>
  </div>
</template>

<style scoped>
.section {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  column-gap: 3.5rem;
}
.no {
  position: relative;
  writing-mode: vertical-rl;
  font-family: var(--serif);
  font-size: 3rem;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.15em;
  color: var(--zhu);
}
.body {
  position: relative;
  padding-left: 3.5rem;
  border-left: 1px solid var(--line);
}
.body :deep(h1) {
  margin: 0 0 1rem;
  font-size: 4rem;
}
.body :deep(p) {
  margin: 0;
  font-size: 1.5rem;
  color: var(--muted);
}
</style>
