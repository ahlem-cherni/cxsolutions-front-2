import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero28 } from "components/blocks/hero";
import { About29 } from "components/blocks/about";
import { Facts18 } from "components/blocks/facts";
import { Footer19 } from "components/blocks/footer";
import { Process18 } from "components/blocks/process";
import { Contact14 } from "components/blocks/contact";
import { Services30 } from "components/blocks/services";
import { Portfolio13 } from "components/blocks/portfolio";
import { Testimonial22 } from "components/blocks/testimonial";

export default function Demo28() {
  return (
    <Fragment>
      <header className="wrapper">
        <Navbar navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-light" social />
      </header>

      <main className="content-wrapper">
        <Hero28 />

        <section className="wrapper">
          <div className="container pt-12 pt-md-0 pb-16 pb-md-18">
            <Portfolio13 />

            <Services30 />
          </div>
        </section>

        <Facts18 />

        <section className="wrapper">
          <div className="container pt-12 pt-md-0 pb-15 pb-md-17">
            <Testimonial22 />

            <About29 />

            <Process18 />
          </div>
        </section>

        <Contact14 />
      </main>

      <Footer19 />
    </Fragment>
  );
}
