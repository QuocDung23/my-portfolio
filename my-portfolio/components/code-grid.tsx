"use client";

import { useEffect, useRef } from "react";

const word = "undifine";
const pitch = 22;

export default function CodeGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    const atlas = document.createElement("canvas");
    const ink = atlas.getContext("2d");
    if (!context || !ink) return;

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: 0, y: 0, visible: false };
    const cursor = { x: 0, y: 0, strength: 0 };
    let frame = 0;
    let previous = 0;
    let size = 0;
    let rows = 0;
    let columns: { offset: number; speed: number; head: number; phase: number }[] = [];

    function movePointer(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      pointer.x = event.clientX / pitch;
      pointer.y = event.clientY / pitch;
      if (!cursor.strength) {
        cursor.x = pointer.x;
        cursor.y = pointer.y;
      }
      pointer.visible = true;
    }

    function hidePointer() {
      pointer.visible = false;
    }

    const draw = (time: number) => {
      if (!reduced.matches) frame = requestAnimationFrame(draw);
      if (previous && time - previous < 1000 / 40) return;
      const elapsed = previous ? Math.min(time - previous, 100) / 1000 : 0;
      previous = time;
      context.clearRect(0, 0, canvas.width, canvas.height);

      const follow = 1 - Math.exp(-elapsed * 14);
      cursor.x += (pointer.x - cursor.x) * follow;
      cursor.y += (pointer.y - cursor.y) * follow;
      cursor.strength += (Number(pointer.visible) - cursor.strength) * follow;

      columns.forEach((column, index) => {
        const x = index + 0.5;
        const dx = x - cursor.x;
        column.offset = (column.offset + elapsed * column.speed) % rows;
        column.head = (column.head + elapsed * column.speed * 5) % rows;
        for (let row = 0; row < rows; row++) {
          const y = (row + column.offset) % rows - 1;
          const dy = y - cursor.y;
          const hover = cursor.strength * Math.exp(-(dx * dx + dy * dy) / 17);
          const trail = (column.head - row + rows) % rows;
          const brightness = 0.14 + 0.42 * Math.exp(-trail / 3.2);
          context.globalAlpha = Math.min(1, brightness + hover * 0.7);
          const letter = (row + column.phase) % word.length;
          context.drawImage(
            atlas, letter * size, 0, size, size,
            (x - 0.5 + dx * hover * 0.45) * size,
            (y - 0.5 + dy * hover * 0.45) * size, size, size,
          );
        }
      });
    };

    function restart() {
      cancelAnimationFrame(frame);
      hidePointer();
      cursor.strength = 0;
      previous = 0;
      if (!document.hidden) draw(performance.now());
    }

    const resize = new ResizeObserver(() => {
      const scale = Math.min(devicePixelRatio, 2);
      canvas.width = Math.ceil(canvas.clientWidth * scale);
      canvas.height = Math.ceil(canvas.clientHeight * scale);
      size = pitch * scale;
      rows = Math.ceil(canvas.height / size) + 3;

      // Cache the letters at screen resolution so moving the grid needs no text layout.
      atlas.width = Math.ceil(size * word.length);
      atlas.height = Math.ceil(size);
      ink.font = `600 ${13 * scale}px ui-monospace, Menlo, monospace`;
      ink.fillStyle = "#83d9ff";
      ink.textAlign = "center";
      ink.textBaseline = "middle";
      [...word].forEach((letter, index) => ink.fillText(letter, (index + 0.5) * size, size / 2));

      columns = Array.from({ length: Math.ceil(canvas.width / size) }, () => ({
        offset: Math.random(),
        speed: 0.45 + Math.random() * 0.85,
        head: Math.random() * rows,
        phase: Math.floor(Math.random() * word.length),
      }));
      restart();
    });
    resize.observe(canvas);
    window.addEventListener("pointermove", movePointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", hidePointer);
    window.addEventListener("blur", hidePointer);
    reduced.addEventListener("change", restart);
    document.addEventListener("visibilitychange", restart);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("pointermove", movePointer);
      document.documentElement.removeEventListener("pointerleave", hidePointer);
      window.removeEventListener("blur", hidePointer);
      reduced.removeEventListener("change", restart);
      document.removeEventListener("visibilitychange", restart);
    };
  }, []);

  return <canvas ref={ref} className="code-grid" aria-hidden="true" />;
}
