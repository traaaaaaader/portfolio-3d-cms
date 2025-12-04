import { useState, useEffect } from "react";

export function useWindowSize(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      function handleResize() {
        setIsDesktop(window.innerWidth > 768);
      }

      window.addEventListener("resize", handleResize);
      handleResize();

      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  return isDesktop;
}
