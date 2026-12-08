<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";

// Follows the clicks of a code block's highlight steps on the same slide instead of adding its own.
const props = defineProps<{ notes: { tag: string; text: string }[] }>();
const { $clicks } = useSlideContext();
const note = computed(() => props.notes[Math.min($clicks.value, props.notes.length - 1)]);
</script>

<template>
  <div class="explain">
    <Transition name="swap" mode="out-in">
      <div :key="note.tag">
        <span class="tag">{{ note.tag }}</span>
        <p v-html="note.text" />
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.explain {
  padding: 0.25rem 0 0.25rem 1.5rem;
  border-left: 2px solid var(--zhu);
}
.tag {
  display: block;
  margin-bottom: 0.5rem;
  font-family: var(--serif);
  font-size: 1.4rem;
  font-weight: 600;
  color: var(--paper);
}
p {
  margin: 0;
  font-size: 1.2rem;
  line-height: 1.7;
  color: var(--muted);
}
.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.25s, transform 0.25s;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
