<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";

// Click k highlights step k and shows its picture; set the slide's `clicks` to items.length - 1.
const props = defineProps<{ items: { text: string; img: string; alt: string; caption?: string }[] }>();
const { $clicks } = useSlideContext();
const at = computed(() => Math.min($clicks.value, props.items.length - 1));
// Slidev only rewrites public paths in templates and Markdown, not inside prop strings.
const src = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, "");
</script>

<template>
  <div class="steps">
    <ol>
      <li v-for="(s, i) in items" :key="i" :class="{ on: i === at, done: i < at }">
        <span class="n">{{ i + 1 }}</span>
        <span v-html="s.text" />
      </li>
    </ol>
    <div class="stage">
      <figure v-for="(s, i) in items" :key="i" :class="{ off: i !== at }">
        <img :src="src(s.img)" :alt="s.alt" class="shot">
        <figcaption v-if="s.caption">{{ s.caption }}</figcaption>
      </figure>
    </div>
  </div>
</template>

<style scoped>
.steps {
  display: grid;
  grid-template-columns: 22rem 1fr;
  gap: 3rem;
  height: 30rem;
}
ol {
  list-style: none;
  margin: 0;
  padding: 0;
  align-self: center;
}
li {
  position: relative;
  padding: 0.6rem 0 0.6rem 2.75rem;
  font-size: 1.2rem;
  line-height: 1.5;
  color: var(--faint);
  transition: color 0.4s var(--ease);
}
li.done {
  color: var(--muted);
}
li.on {
  color: var(--paper);
}
.n {
  position: absolute;
  left: 0;
  top: 0.7rem;
  width: 1.75rem;
  height: 1.75rem;
  display: grid;
  place-items: center;
  border-radius: 3px;
  background: var(--panel);
  font-family: var(--serif);
  font-size: 0.95rem;
  font-weight: 650;
  transition: background 0.4s var(--ease);
}
li.on .n {
  background: var(--zhu);
  color: #f6eee2;
}
.stage {
  display: grid;
  place-items: center;
}
figure {
  grid-area: 1 / 1;
  margin: 0;
  display: grid;
  justify-items: center;
  gap: 1rem;
  transition: opacity 0.5s var(--ease), transform 0.5s var(--ease);
}
figure.off {
  opacity: 0;
  transform: scale(0.97);
  pointer-events: none;
}
.shot {
  max-height: 25rem;
  object-fit: contain;
  background: #fff;
}
figcaption {
  font-size: 1rem;
  color: var(--muted);
}
</style>
