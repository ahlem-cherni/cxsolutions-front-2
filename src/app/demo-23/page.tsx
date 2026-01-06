import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Blog5 } from "components/blocks/blog";
import { Hero23 } from "components/blocks/hero";
import { About24 } from "components/blocks/about";
import { Footer9 } from "components/blocks/footer";
import { Banner5 } from "components/blocks/banner";
import { Services26 } from "components/blocks/services";
import { CTA9 } from "components/blocks/call-to-action";
import { Portfolio4 } from "components/blocks/portfolio";
import { Testimonial18 } from "components/blocks/testimonial";

export default function Demo23() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          info
          search
          stickyBox={false}
          logoAlt="logo-light"
          navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-dark caret-none"
        />
      </header>

      <main className="content-wrapper">
        <Hero23 />

        <Services26 />

        <Testimonial18 />

        <Banner5 />

        <Portfolio4 />

        <CTA9 />

        <About24 />

        <Blog5 />
      </main>

      <Footer9 />
    </Fragment>
  );
}
