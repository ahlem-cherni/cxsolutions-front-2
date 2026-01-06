import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero26 } from "components/blocks/hero";
import { About27 } from "components/blocks/about";
import { Footer17 } from "components/blocks/footer";
import { Pricing9 } from "components/blocks/pricing";
import { Process16 } from "components/blocks/process";
import { Contact13 } from "components/blocks/contact";
import { Services28 } from "components/blocks/services";
import { CTA10 } from "components/blocks/call-to-action";
import { Testimonial20 } from "components/blocks/testimonial";
import NextLink from "components/reuseable/links/NextLink";

export default function Demo26() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar />
      </header>

      <main className="content-wrapper">
        <Hero26 />

        <section className="wrapper bg-white">
          <div className="container pt-15 pb-15 pb-md-17">
            <Services28 />

            <About27 />

            <Process16 />

            <Testimonial20 />

            <Pricing9 />

            <Contact13 />
          </div>
        </section>

        <CTA10 />
      </main>

      <Footer17 />
    </Fragment>
  );
}
