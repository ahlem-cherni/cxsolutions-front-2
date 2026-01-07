"use client";

import { Fragment, PropsWithChildren } from "react";
import { usePathname } from "next/navigation";
import clsx from "clsx";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";

export default function AboutLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <Fragment>
      <header
        className={clsx({
          wrapper: true,
          "bg-gray": pathname === "/a-propos",
          "bg-soft-primary": pathname === "/about-2"
        })}>
        <Navbar
          language
          logoAlt={pathname === "/a-propos" ? "codex-logo" : "logo-dark"}
        />
      </header>

      <main className="content-wrapper">{children}</main>

      <Footer8 />
    </Fragment>
  );
}
