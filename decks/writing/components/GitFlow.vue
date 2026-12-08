<script setup lang="ts">
import { useSlideContext } from "@slidev/client";
import { computed } from "vue";

// Each click reveals one stage: fork, commit on a branch, PR, review fix, merge. The slide sets `clicks: 4`.
const { $clicks } = useSlideContext();
const at = computed(() => $clicks.value);
const labels = [
  ["仓库", "协会的全部文件和修改历史"],
  ["Fork", "复制一份到你自己的账号"],
  ["分支", "单独改东西的地方，不影响主线"],
  ["PR", "请维护者审你的修改"],
  ["合并", "修改进入主线，网站随后更新"],
];
const label = computed(() => labels[Math.min(at.value, labels.length - 1)]);
</script>

<template>
  <div class="flow">
    <svg viewBox="0 0 900 230" role="img" aria-label="一次投稿的经过：从协会仓库复制，在分支上修改，提交 PR，审稿后合并回主线">
      <defs>
        <linearGradient id="branch" x1="0" x2="1">
          <stop offset="0" stop-color="#5ac8fa" />
          <stop offset="1" stop-color="#3b8dff" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <text x="0" y="66" class="strong">协会的仓库</text>
      <text x="0" y="176" :class="{ off: at < 1 }">你的副本</text>
      <line x1="130" y1="60" x2="880" y2="60" class="main" />
      <circle cx="180" cy="60" r="10" class="dot" />
      <path
        d="M180 60 C 230 60, 240 170, 290 170 L 660 170 C 710 170, 720 60, 770 60"
        class="branch"
        pathLength="100"
        stroke-dasharray="100"
        :stroke-dashoffset="at >= 4 ? 0 : at >= 3 ? 30 : at >= 2 ? 55 : at >= 1 ? 80 : 100"
      />
      <g :class="{ off: at < 2 }">
        <circle cx="380" cy="170" r="9" class="dot" />
        <text x="380" y="210" text-anchor="middle">写一篇文章</text>
      </g>
      <g :class="{ off: at < 3 }">
        <rect x="455" y="100" width="100" height="34" rx="17" class="pill" />
        <text x="505" y="123" text-anchor="middle" class="strong">PR</text>
        <circle cx="560" cy="170" r="9" class="dot" />
        <text x="560" y="210" text-anchor="middle">按意见修改</text>
      </g>
      <g :class="{ off: at < 4 }">
        <circle cx="770" cy="60" r="22" class="halo" filter="url(#glow)" />
        <circle cx="770" cy="60" r="13" class="dot" />
        <text x="770" y="28" text-anchor="middle" class="strong">网站更新</text>
      </g>
    </svg>
    <Transition name="swap" mode="out-in">
      <div :key="label[0]" class="label">
        <strong>{{ label[0] }}</strong>
        <span>{{ label[1] }}</span>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.flow {
  margin-top: 2rem;
}
svg {
  display: block;
  width: 100%;
  overflow: visible;
}
text {
  font-family: var(--sans);
  font-size: 17px;
  fill: var(--muted);
  transition: opacity 0.5s var(--ease);
}
text.strong {
  fill: var(--fg);
  font-weight: 600;
}
g {
  transition: opacity 0.5s var(--ease);
}
.off {
  opacity: 0;
}
.main {
  stroke: var(--faint);
  stroke-width: 4;
  stroke-linecap: round;
}
.branch {
  fill: none;
  stroke: url(#branch);
  stroke-width: 4;
  stroke-linecap: round;
  transition: stroke-dashoffset 1.1s var(--ease);
}
.dot {
  fill: var(--glow);
}
.halo {
  fill: var(--glow);
  opacity: 0.7;
}
.pill {
  fill: #111114;
  stroke: var(--line);
}
.label {
  margin-top: 2.5rem;
  text-align: center;
}
.label strong {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
}
.label span {
  font-size: 1.3rem;
  color: var(--muted);
}
.swap-enter-active,
.swap-leave-active {
  transition: opacity 0.3s, transform 0.3s;
}
.swap-enter-from,
.swap-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>
