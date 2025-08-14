<script setup lang="ts">
import { usePixelPainterStoreStore } from '@/stores/pixelPainterStore';

const pixelPainterStore = usePixelPainterStoreStore();
</script>

<template>
  <div class="toolbar">
    <label class="control">
      Color
      <input type="color" v-model="pixelPainterStore.currentColor" />
    </label>

    <label class="control">
      Tool
      <select v-model="pixelPainterStore.tool">
        <option value="pen">Pen</option>
        <option value="eraser">Eraser</option>
      </select>
    </label>

    <label class="control">
      Grid size
      <select v-model="pixelPainterStore.gridSize">
        <option :value="8">8</option>
        <option :value="16">16</option>
        <option :value="24">24</option>
        <option :value="32">32</option>
      </select>
    </label>

    <button @click="pixelPainterStore.clearCanvas">Clear canvas</button>
    <button @click="pixelPainterStore.exportPNG">Export PNG</button>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 12px;
  flex-wrap: wrap;
}
.control {
  display: flex;
  gap: 6px;
  align-items: center;
  font-size: 14px;
}
button {
  padding: 6px 10px;
  border-radius: 6px;
  border: 1px solid #d1d5db;
  background: #f8fafc;
  cursor: pointer;
}
</style>
