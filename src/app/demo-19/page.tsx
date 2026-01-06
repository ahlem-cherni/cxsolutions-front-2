import { Fragment } from "react";

import Navbar3 from "components/blocks/navbar/navbar-3";
import { Hero19 } from "components/blocks/hero";
import { Facts13 } from "components/blocks/facts";
import { About20 } from "components/blocks/about";
import { Footer11 } from "components/blocks/footer";
import { CTA8 } from "components/blocks/call-to-action";
import { Portfolio10 } from "components/blocks/portfolio";
import { Testimonial16 } from "components/blocks/testimonial";
import { Services21, Services22 } from "components/blocks/services";

export default function Demo19() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar3 logoAlt="logo-dark" />
      </header>

      <main className="content-wrapper">
        <Hero19 />

        <section className="wrapper bg-light">
          <div className="container pb-15 pb-md-17">
            <Services21 />

            <Services22 />
          </div>
        </section>

        <Facts13 />

        <section className="wrapper bg-light">
          <div className="container py-16 py-md-18">
            <Testimonial16 />

            <Portfolio10 />

            <About20 />
          </div>
        </section>

        <CTA8 />
      </main>

      <Footer11 />
    </Fragment>
  );
}
