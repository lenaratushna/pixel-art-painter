import { ref, computed, watch, nextTick } from 'vue';
import { defineStore } from 'pinia';

export const usePixelPainterStoreStore = defineStore('pixelPainter', () => {
  const STORAGE_KEY = 'pixel-art-state';

  const canvasRef = ref<HTMLCanvasElement | null>(null);

  const gridSize = ref<number>(16);
  const cellSize = ref<number>(20);

  const pixelsArr = ref<(string | null)[][]>([]);

  const currentColor = ref<string>('#000000');
  const tool = ref<'pen' | 'eraser'>('pen');

  const pointerDown = ref<boolean>(false);

  const canvasWidth = computed(() => gridSize.value * cellSize.value);
  const canvasHeight = computed(() => gridSize.value * cellSize.value);

  const cursorStyle = computed(() => {
    if (tool.value === 'eraser') {
      return 'url("/eraser.svg") 4 12, crosshair';
    }
    return 'crosshair';
  });

  const setCanvasRef = (refValue: typeof canvasRef) => {
    canvasRef.value = refValue.value;
  };

  let ctx: CanvasRenderingContext2D | null = null;
  const setCanvasContext = () => {
    if (canvasRef.value) {
      ctx = canvasRef.value.getContext('2d');
    }
  };

  const initPixels = () => {
    pixelsArr.value = Array.from({ length: gridSize.value }, () =>
      Array.from({ length: gridSize.value }, () => null),
    );
  };

  const drawCanvasGrid = () => {
    if (!ctx || !canvasRef.value) return;

    canvasRef.value.width = canvasWidth.value;
    canvasRef.value.height = canvasHeight.value;

    ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height);

    for (let y = 0; y < gridSize.value; y++) {
      for (let x = 0; x < gridSize.value; x++) {
        const px = pixelsArr.value[y][x];
        if (px) {
          ctx.fillStyle = px;
          ctx.fillRect(x * cellSize.value, y * cellSize.value, cellSize.value, cellSize.value);
        }
        ctx.strokeStyle = '#e5e7eb';
        ctx.strokeRect(
          x * cellSize.value + 0.5,
          y * cellSize.value + 0.5,
          cellSize.value,
          cellSize.value,
        );
      }
    }
  };

  const onPointerDown = (e: PointerEvent) => {
    pointerDown.value = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    const { x, y } = getCellFromEvent(e);
    paintAt(x, y);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!pointerDown.value) return;
    const { x, y } = getCellFromEvent(e);
    paintAt(x, y);
  };
  const onPointerUp = (e: PointerEvent) => {
    if (!pointerDown.value) return;
    pointerDown.value = false;
    (e.target as Element).releasePointerCapture?.(e.pointerId);
  };

  const getCellFromEvent = (e: PointerEvent) => {
    const canvas = canvasRef.value;
    if (!canvas) return { x: -1, y: -1 };
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor((((e.clientX - rect.left) / rect.width) * canvas.width) / cellSize.value);
    const y = Math.floor((((e.clientY - rect.top) / rect.height) * canvas.height) / cellSize.value);
    return { x: clamp(x, 0, gridSize.value - 1), y: clamp(y, 0, gridSize.value - 1) };
  };

  const paintAt = (x: number, y: number) => {
    if (x < 0 || y < 0 || x >= gridSize.value || y >= gridSize.value) return;
    const newColor = tool.value === 'pen' ? currentColor.value : null;
    if (pixelsArr.value[y][x] === newColor) return;
    pixelsArr.value[y][x] = newColor;
    drawCanvasGrid();
  };

  const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

  const clearCanvas = () => {
    initPixels();
    drawCanvasGrid();
  };

  const exportPNG = () => {
    if (!canvasRef.value) return;
    const temp = document.createElement('canvas');
    temp.width = canvasWidth.value;
    temp.height = canvasHeight.value;
    const tctx = temp.getContext('2d')!;
    tctx.fillStyle = '#ffffff';
    tctx.fillRect(0, 0, temp.width, temp.height);
    for (let y = 0; y < gridSize.value; y++) {
      for (let x = 0; x < gridSize.value; x++) {
        const px = pixelsArr.value[y][x];
        if (px) {
          tctx.fillStyle = px;
          tctx.fillRect(x * cellSize.value, y * cellSize.value, cellSize.value, cellSize.value);
        }
      }
    }
    const url = temp.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `pixel-art-${Date.now()}.png`;
    a.click();
  };

  const saveStateToLocalStorage = () => {
    const state = {
      gridSize: gridSize.value,
      pixelsArr: pixelsArr.value,
      currentColor: currentColor.value,
      tool: tool.value,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  };

  const loadStateFromLocalStorage = () => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      const state = JSON.parse(savedState);
      if (state.pixelsArr && state.pixelsArr.length > 0) {
        pixelsArr.value = state.pixelsArr;
      }
      if (state.currentColor) {
        currentColor.value = state.currentColor;
      }
      if (state.gridSize) {
        gridSize.value = state.gridSize;
      }
      if (state.tool) {
        tool.value = state.tool;
      }
    }
  };

  watch([gridSize, pixelsArr, currentColor, tool], saveStateToLocalStorage, { deep: true });

  watch(gridSize, async () => {
    await nextTick();

    if (pixelsArr.value.length === 0 || pixelsArr.value.length !== gridSize.value) {
      initPixels();
    }

    drawCanvasGrid();
  });

  return {
    canvasRef,
    gridSize,
    pixelsArr,
    currentColor,
    tool,
    canvasWidth,
    canvasHeight,
    cursorStyle,
    setCanvasRef,
    setCanvasContext,
    loadStateFromLocalStorage,
    initPixels,
    drawCanvasGrid,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    clearCanvas,
    exportPNG,
  };
});
