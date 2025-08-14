<script setup lang="ts">
import PixelPainterCanvas from './PixelPainterCanvas.vue';
import PixelPainterToolbar from './PixelPainterToolbar.vue';
</script>

<template>
  <div>
    <section class="painter">
      <PixelPainterToolbar />
      <p class="hint">Draw by clicking & dragging. Use Eraser to clear pixels.</p>
      <PixelPainterCanvas />
    </section>
  </div>
</template>

<style scoped>
.painter {
  border: 1px solid #e6e6e6;
  padding: 12px;
  border-radius: 8px;
  background: #fff;
}
.hint {
  margin-top: 8px;
  font-size: 13px;
  color: #6b7280;
}
</style>
