<script setup lang="ts">
import { useNav } from "@slidev/client";
import { computed } from "vue";

// A folio in the corner, like the leaf number on a bound book; cover and end slides stay clean.
const { currentSlideNo, total, currentLayout } = useNav();
const hidden = computed(() => ["cover", "end"].includes(currentLayout.value));
</script>

<template>
  <div v-if="!hidden" class="folio">
    <span>{{ currentSlideNo }}</span><span class="of">/ {{ total }}</span>
  </div>
</template>

<style scoped>
.folio {
  position: absolute;
  right: 6rem;
  bottom: 2.75rem;
  display: flex;
  gap: 0.4rem;
  font-family: var(--serif);
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
  color: var(--muted);
  pointer-events: none;
}
.of {
  color: var(--faint);
}
</style>
