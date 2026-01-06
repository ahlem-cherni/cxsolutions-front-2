import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero33 } from "components/blocks/hero";
import { About34 } from "components/blocks/about";
import { Footer22 } from "components/blocks/footer";
import { Services36 } from "components/blocks/services";
import { CTA13 } from "components/blocks/call-to-action";
import { Portfolio17 } from "components/blocks/portfolio";
import { Testimonial27 } from "components/blocks/testimonial";
import NextLink from "components/reuseable/links/NextLink";

export default function Demo33() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary my-1">
        <Navbar
          navClassName="navbar navbar-expand-lg center-nav navbar-light navbar-bg-light"
        />
      </header>

      <main className="content-wrapper">
        <Hero33 />

        <section className="wrapper bg-light">
          <div className="container py-16 py-md-18">
            <Services36 />

            <Portfolio17 />
          </div>
        </section>

        <Testimonial27 />

        <About34 />

        <CTA13 />
      </main>

      <Footer22 />
    </Fragment>
  );
}
