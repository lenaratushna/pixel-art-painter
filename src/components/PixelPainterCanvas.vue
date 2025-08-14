<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { usePixelPainterStoreStore } from '@/stores/pixelPainterStore';

const pixelPainterStore = usePixelPainterStoreStore();

const canvasRef = ref<HTMLCanvasElement | null>(null);

onMounted(() => {
  pixelPainterStore.setCanvasRef(canvasRef);
  pixelPainterStore.loadStateFromLocalStorage();
  pixelPainterStore.setCanvasContext();
  if (pixelPainterStore.pixelsArr.length === 0) {
    pixelPainterStore.initPixels();
  }
  pixelPainterStore.drawCanvasGrid();
});
</script>

<template>
  <div class="canvas-wrapper">
    <canvas
      ref="canvasRef"
      :style="{
        width: pixelPainterStore.canvasWidth + 'px',
        height: pixelPainterStore.canvasHeight + 'px',
        cursor: pixelPainterStore.cursorStyle,
      }"
      @pointerdown="pixelPainterStore.onPointerDown"
      @pointermove="pixelPainterStore.onPointerMove"
      @pointerup="pixelPainterStore.onPointerUp"
      @pointercancel="pixelPainterStore.onPointerUp"
    ></canvas>
  </div>
</template>

<style scoped>
.canvas-wrapper {
  overflow: auto;
  border: 1px solid #ddd;
  padding: 8px;
  display: inline-block;
  background: #fafafa;
}
canvas {
  image-rendering: pixelated;
  display: block;
  background: #ffffff;
}
</style>
