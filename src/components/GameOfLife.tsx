"use client";

import { useEffect, useRef, useCallback } from "react";

const CELL_SIZE = 14;
const ALIVE_CHANCE = 0.09;

export default function GameOfLife() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gridRef = useRef<Uint8Array | null>(null);
  const animFrameRef = useRef<number>(0);
  const lastTickRef = useRef<number>(0);
  const colsRef = useRef(0);
  const rowsRef = useRef(0);

  const initGrid = useCallback((cols: number, rows: number) => {
    const grid = new Uint8Array(cols * rows);
    for (let i = 0; i < grid.length; i++) {
      grid[i] = Math.random() < ALIVE_CHANCE ? 1 : 0;
    }
    return grid;
  }, []);

  const countNeighbors = useCallback(
    (grid: Uint8Array, x: number, y: number, cols: number, rows: number) => {
      let count = 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = (x + dx + cols) % cols;
          const ny = (y + dy + rows) % rows;
          count += grid[ny * cols + nx];
        }
      }
      return count;
    },
    []
  );

  const step = useCallback(
    (grid: Uint8Array, cols: number, rows: number) => {
      const next = new Uint8Array(cols * rows);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const idx = y * cols + x;
          const neighbors = countNeighbors(grid, x, y, cols, rows);
          if (grid[idx] === 1) {
            next[idx] = neighbors === 2 || neighbors === 3 ? 1 : 0;
          } else {
            next[idx] = neighbors === 3 ? 1 : 0;
          }
        }
      }
      // Occasionally seed new life to keep it interesting
      if (Math.random() < 0.03) {
        const cx = Math.floor(Math.random() * cols);
        const cy = Math.floor(Math.random() * rows);
        // Plant a glider
        const glider = [
          [0, 1],
          [1, 2],
          [2, 0],
          [2, 1],
          [2, 2],
        ];
        for (const [dy, dx] of glider) {
          const nx = (cx + dx) % cols;
          const ny = (cy + dy) % rows;
          next[ny * cols + nx] = 1;
        }
      }
      return next;
    },
    [countNeighbors]
  );

  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, grid: Uint8Array, cols: number, rows: number) => {
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (grid[y * cols + x] === 1) {
            const opacity = 0.12 + Math.random() * 0.08;
            ctx.fillStyle = `rgba(100, 190, 100, ${opacity})`;
            ctx.fillRect(
              x * CELL_SIZE + 3,
              y * CELL_SIZE + 3,
              CELL_SIZE - 6,
              CELL_SIZE - 6
            );
          }
        }
      }
    },
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      ctx.scale(dpr, dpr);

      colsRef.current = Math.ceil(window.innerWidth / CELL_SIZE);
      rowsRef.current = Math.ceil(window.innerHeight / CELL_SIZE);
      gridRef.current = initGrid(colsRef.current, rowsRef.current);
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = (time: number) => {
      // Update every ~180ms for a calm pace
      if (time - lastTickRef.current > 180) {
        lastTickRef.current = time;
        if (gridRef.current) {
          gridRef.current = step(gridRef.current, colsRef.current, rowsRef.current);
          draw(ctx, gridRef.current, colsRef.current, rowsRef.current);
        }
      }
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [initGrid, step, draw]);

  return <canvas ref={canvasRef} id="game-of-life-canvas" />;
}
