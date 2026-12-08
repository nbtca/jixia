<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import logo from "../assets/nbtca-logo.svg";

const { $slidev } = useSlideContext();
</script>

<template>
  <div class="slidev-layout cover">
    <div class="halo" />
    <img :src="logo" alt="" class="mark">
    <div class="body"><slot /></div>
    <footer>
      <span>{{ $slidev.configs.author }}</span>
      <span>{{ $slidev.configs.date }}</span>
    </footer>
  </div>
</template>

<style scoped>
.cover {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.halo {
  position: absolute;
  inset: auto 0 -55% 0;
  height: 100%;
  background: radial-gradient(closest-side, rgb(59 141 255 / 0.35), transparent);
  pointer-events: none;
}
.mark {
  width: 5.5rem;
  margin-bottom: 2.5rem;
  filter: brightness(0) invert(1);
  opacity: 0.9;
}
.body {
  position: relative;
}
.body :deep(h1) {
  font-size: 4.75rem;
  line-height: 1.1;
}
.body :deep(p) {
  font-size: 1.6rem;
  color: var(--muted);
}
footer {
  position: absolute;
  bottom: 3rem;
  display: flex;
  gap: 2rem;
  font-size: 1rem;
  color: var(--muted);
}
</style>
