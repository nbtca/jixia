<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";

// Figures come from the review comment on nbtca/Home#176. The slide sets `clicks: 2`.
const { $clicks } = useSlideContext();
const at = computed(() => $clicks.value);
const max = 1741;
const rows = [
  { label: "平时的首页", kb: 281, show: 0, bad: false, text: "281 KB" },
  { label: "封面写成本地路径", kb: 1741, show: 1, bad: true, text: "1.7 MB" },
  { label: "改成完整网址", kb: 281, show: 2, bad: false, text: "281 KB" },
];
</script>

<template>
  <div class="bars">
    <div v-for="r in rows" :key="r.label" class="bar" :class="{ bad: r.bad, off: at < r.show }">
      <span class="name">{{ r.label }}</span>
      <div class="track">
        <div class="fill" :style="{ transform: `scaleX(${at < r.show ? 0 : r.kb / max})` }" />
      </div>
      <span class="value">{{ r.text }}</span>
    </div>
  </div>
</template>

<style scoped>
.bars {
  display: grid;
  gap: 1.75rem;
  margin-top: 3rem;
}
.bar {
  display: grid;
  grid-template-columns: 13rem 1fr 7rem;
  align-items: center;
  gap: 1.5rem;
  transition: opacity 0.5s var(--ease);
}
.bar.off {
  opacity: 0.25;
}
.name {
  font-size: 1.25rem;
}
.track {
  height: 2.5rem;
  border-radius: 10px;
  background: var(--panel);
  overflow: hidden;
}
.fill {
  height: 100%;
  border-radius: 10px;
  background: linear-gradient(90deg, var(--sky), var(--glow));
  transform-origin: left;
  transition: transform 1.2s var(--ease);
}
.bad .fill {
  background: linear-gradient(90deg, #ff9f6b, var(--bad));
}
.value {
  font-size: 1.5rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.bad .value {
  color: var(--bad);
}
</style>
