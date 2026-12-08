<script setup lang="ts">
import logo from "../assets/nbtca-logo.svg";
</script>

<template>
  <div class="slidev-layout end">
    <slot />
    <img :src="logo" alt="NBTCA 会徽" class="mark">
  </div>
</template>

<style scoped>
.end {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.mark {
  width: 3rem;
  margin-top: 3rem;
  filter: brightness(0) invert(1);
  opacity: 0.6;
}
</style>
