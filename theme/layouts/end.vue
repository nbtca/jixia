<script setup lang="ts">
import Seal from "../components/Seal.vue";
</script>

<template>
  <div class="slidev-layout end">
    <div class="slips" />
    <div class="body"><slot /></div>
    <Seal class="seal" />
  </div>
</template>

<style scoped>
.end {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
.body {
  position: relative;
}
.seal {
  position: absolute;
  right: 6rem;
  bottom: 4rem;
}
</style>
