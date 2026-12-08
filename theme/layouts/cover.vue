<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import logo from "../assets/nbtca-logo.svg";
import Seal from "../components/Seal.vue";

const { $slidev } = useSlideContext();
</script>

<template>
  <div class="slidev-layout cover">
    <div class="slips" />
    <div class="body"><slot /></div>
    <aside>
      <Seal />
      <span class="vertical">浙大宁波理工学院计算机协会</span>
    </aside>
    <footer>
      <img :src="logo" alt="" class="mark">
      <span>{{ $slidev.configs.author }}</span>
      <span>{{ $slidev.configs.date }}</span>
    </footer>
  </div>
</template>

<style scoped>
.cover {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.body {
  position: relative;
  max-width: 44rem;
}
.body :deep(h1) {
  margin-bottom: 1.75rem;
  font-size: 4.6rem;
  line-height: 1.2;
}
.body :deep(p) {
  font-size: 1.5rem;
  color: var(--muted);
}
aside {
  position: absolute;
  top: 4.5rem;
  right: 6rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.25rem;
}
.vertical {
  writing-mode: vertical-rl;
  font-family: var(--serif);
  font-size: 1rem;
  letter-spacing: 0.35em;
  color: var(--muted);
}
footer {
  position: absolute;
  left: 6rem;
  bottom: 4rem;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-size: 1rem;
  color: var(--muted);
}
.mark {
  width: 2rem;
  filter: brightness(0) invert(0.9);
  opacity: 0.7;
}
</style>
