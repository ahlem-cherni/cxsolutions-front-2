import { Fragment } from "react";

import Navbar2 from "components/blocks/navbar/navbar-2";
import { Hero12 } from "components/blocks/hero";
import { Facts8 } from "components/blocks/facts";
import { About14 } from "components/blocks/about";
import { Footer4 } from "components/blocks/footer";
import { Contact6 } from "components/blocks/contact";
import { Process10 } from "components/blocks/process";
import { Services16 } from "components/blocks/services";
import { Portfolio6 } from "components/blocks/portfolio";
import { Testimonial12 } from "components/blocks/testimonial";

export default function Demo12() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar2 />
      </header>

      <main className="content-wrapper">
        <Hero12 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-16 pb-md-17">
            <Services16 />

            <Process10 />

            <About14 />
          </div>
        </section>

        <Facts8 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-16 pb-md-17">
            <Testimonial12 />

            <Portfolio6 />
          </div>
        </section>

        <Contact6 />
      </main>

      <Footer4 />
    </Fragment>
  );
}
