"use client";

import { Fragment, PropsWithChildren } from "react";
import { usePathname } from "next/navigation";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";
import NextLink from "components/reuseable/links/NextLink";

export default function AuthLayout({ children }: PropsWithChildren) {
  const pathname = usePathname();

  const routeSecond = ["/login-2", "/register-2"].includes(pathname);

  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        {routeSecond ? (
          <Navbar
            language
            stickyBox={false}
            logoAlt="logo-light"
            navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-dark"
          />
        ) : (
          <Navbar
            language
            stickyBox={false}
            navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-light"
          />
        )}
      </header>

      <main className="content-wrapper">{children}</main>

      <Footer8 />
    </Fragment>
  );
}
