import { useEffect, useState } from "react";

export type Pointer = {
  x: number;
  y: number;
  nx: number;
  ny: number;
};

export function usePointer(enabled = true): Pointer {
  const [pointer, setPointer] = useState<Pointer>({
    x: 0,
    y: 0,
    nx: 0.5,
    ny: 0.5,
  });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      setPointer({
        x: e.clientX,
        y: e.clientY,
        nx: e.clientX / window.innerWidth,
        ny: e.clientY / window.innerHeight,
      });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled]);

  return pointer;
}
