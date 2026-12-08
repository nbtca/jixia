<template>
  <div class="slidev-layout default">
    <slot />
  </div>
</template>

<style scoped>
/* Short slides sit in the middle of the stage instead of hanging from the title. */
.default {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
</style>
