import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero14 } from "components/blocks/hero";
import { About15 } from "components/blocks/about";
import { Facts10 } from "components/blocks/facts";
import { Footer1 } from "components/blocks/footer";
import { Contact9 } from "components/blocks/contact";
import { Process11 } from "components/blocks/process";
import { Services17 } from "components/blocks/services";
import { Portfolio8 } from "components/blocks/portfolio";
import { Testimonial14 } from "components/blocks/testimonial";
import NextLink from "components/reuseable/links/NextLink";

export default function Demo14() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          language
        />
      </header>

      <main className="content-wrapper">
        <Hero14 />

        <Services17 />

        <Contact9 />

        <Portfolio8 />

        <Facts10 />

        <section className="wrapper bg-light">
          <div className="container py-16 py-md-17">
            <Testimonial14 />

            <Process11 />

            <About15 />
          </div>
        </section>
      </main>

      <Footer1 />
    </Fragment>
  );
}
