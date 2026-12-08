<script setup lang="ts">
import { computed } from "vue";

// `image` is a path under the deck's public/; Slidev does not rewrite paths in layout props.
const props = defineProps<{ image: string; alt: string }>();
const src = computed(() => import.meta.env.BASE_URL + props.image.replace(/^\//, ""));
</script>

<template>
  <div class="slidev-layout image">
    <div class="head"><slot /></div>
    <img :src="src" :alt="alt" class="shot">
  </div>
</template>

<style scoped>
.image {
  display: grid;
  grid-template-columns: 20rem 1fr;
  gap: 3rem;
  align-items: center;
}
.head :deep(p) {
  color: var(--muted);
}
.shot {
  max-height: 32rem;
  justify-self: end;
}
</style>
