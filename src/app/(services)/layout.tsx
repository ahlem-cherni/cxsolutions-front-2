"use client";

import { Fragment, PropsWithChildren } from "react";
import { usePathname } from "next/navigation";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";

export default function ServiceLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        {pathname === "/services-2" ? (
          <Navbar
            language
            logoAlt="logo-light"
            navClassName="navbar navbar-expand-lg center-nav navbar-light navbar-bg-light"
          />
        ) : (
          <Navbar
            language
            navClassName="navbar navbar-expand-lg center-nav navbar-light navbar-bg-light"
          />
        )}
      </header>

      <main className="content-wrapper">{children}</main>

      <Footer8 />
    </Fragment>
  );
}
