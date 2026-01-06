import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero16 } from "components/blocks/hero";
import { Contact10 } from "components/blocks/contact";
import { Services18 } from "components/blocks/services";
import { Portfolio9 } from "components/blocks/portfolio";

export default function Demo16() {
  return (
    <Fragment>
      <header className="wrapper bg-gray">
        <Navbar social fancy navClassName="navbar navbar-expand-lg fancy navbar-light navbar-bg-light" />
      </header>

      <main className="content-wrapper">
        <Hero16 />

        <Services18 />

        <Portfolio9 />

        <Contact10 />
      </main>
    </Fragment>
  );
}
