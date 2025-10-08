import { RefObject, useEffect, useState } from "react";

export const useHover = <T extends HTMLElement>(ref: RefObject<T>) => {
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (node) {
      const onMouseEnter = () => setHover(true);
      const onMouseLeave = () => setHover(false);

      node.addEventListener("mouseenter", onMouseEnter);
      node.addEventListener("mouseleave", onMouseLeave);

      return () => {
        node.removeEventListener("mouseenter", onMouseEnter);
        node.removeEventListener("mouseleave", onMouseLeave);
      };
    }
  }, [hover, ref]);

  return hover;
};
