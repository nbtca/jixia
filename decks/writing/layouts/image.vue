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
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 0;
  text-align: center;
}
.head :deep(h1) {
  margin-bottom: 0.5rem;
}
.head :deep(p) {
  color: var(--muted);
}
.shot {
  margin-top: auto;
  width: 82%;
  border-radius: 16px 16px 0 0;
}
</style>
