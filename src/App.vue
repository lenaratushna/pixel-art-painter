<script setup lang="ts">
import PixelPainter from './components/PixelPainter.vue';
</script>

<template>
  <main class="app">
    <h1>Pixel Art Painter</h1>
    <PixelPainter />
  </main>
</template>

<style scoped>
.app {
  max-width: 900px;
  margin: 24px auto;
  padding: 12px;
  font-family:
    Inter,
    system-ui,
    -apple-system,
    'Segoe UI',
    Roboto,
    'Helvetica Neue',
    Arial;
}

h1 {
  margin-bottom: 12px;
  font-size: 20px;
}
</style>
