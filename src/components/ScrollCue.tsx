"use client";

import { usePathname } from "next/navigation";
import { PropsWithChildren, useEffect } from "react";

export default function ScrollCue({ children }: PropsWithChildren) {
  const pathname = usePathname();

  useEffect(() => {
    let scrollCueInstance: any;

    (async () => {
      scrollCueInstance = (await import("plugins/scrollcue")).default;
      scrollCueInstance.init({ interval: -400, duration: 700, percentage: 0.8 });
      if (pathname) scrollCueInstance.update();
    })();

    return () => {
      if (scrollCueInstance) {
        scrollCueInstance.enable(false);
      }
    };
  }, [pathname]);

  return <>{children}</>;
}
