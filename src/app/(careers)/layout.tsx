import { Fragment, PropsWithChildren } from "react";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";
import NextLink from "components/reuseable/links/NextLink";

export default function CareerLayout({ children }: PropsWithChildren) {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          language
        />
      </header>

      <main className="content-wrapper">{children}</main>

      <Footer8 />
    </Fragment>
  );
}
