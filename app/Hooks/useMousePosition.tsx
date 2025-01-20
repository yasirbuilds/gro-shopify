import { useEffect, MutableRefObject } from "react";

export function useMousePosition<T extends HTMLElement>(
  ref: MutableRefObject<T | null>,
  callback?: ({ x, y }: { x: number; y: number }) => void
) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event;
      const { top, left } = element.getBoundingClientRect();

      callback?.({ x: clientX - left, y: clientY - top });
    };

    const handleTouchMove = (event: TouchEvent) => {
      const { clientX, clientY } = event.touches[0];
      const { top, left } = element.getBoundingClientRect();

      callback?.({ x: clientX - left, y: clientY - top });
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("touchmove", handleTouchMove);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("touchmove", handleTouchMove);
    };
  }, [ref, callback]);
}