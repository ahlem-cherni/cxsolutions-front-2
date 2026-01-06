"use client";

import { usePathname } from "next/navigation";
import { PropsWithChildren, useEffect } from "react";

import changeTheme from "./themeOptions";

export default function ThemeProvider({ children }: PropsWithChildren) {
  const pathname = usePathname();

  const removePageLoader = () => {
    const pageLoader = document.querySelector(".page-loader");
    if (pageLoader) pageLoader.remove();
  };

  useEffect(() => {
    if (typeof window === undefined) return;

    changeTheme(pathname);

    let timer: NodeJS.Timeout;
    timer = setTimeout(() => removePageLoader(), 1000);
    return () => clearTimeout(timer);
  }, [pathname]);

  return <>{children}</>;
}
