import { Fragment } from "react";

import Navbar3 from "components/blocks/navbar/navbar-3";
import { Hero13 } from "components/blocks/hero";
import { Facts9 } from "components/blocks/facts";
import { Footer8 } from "components/blocks/footer";
import { Process6 } from "components/blocks/process";
import { Contact8 } from "components/blocks/contact";
import { Clients4 } from "components/blocks/clients";
import { Pricing7 } from "components/blocks/pricing";
import { Services8 } from "components/blocks/services";
import { Portfolio7 } from "components/blocks/portfolio";
import { Testimonial13 } from "components/blocks/testimonial";

export default function Demo13() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar3 logoAlt="logo-purple" />
      </header>

      <main className="content-wrapper">
        <Hero13 />

        <section className="wrapper bg-light angled upper-end lower-end">
          <div className="container pb-14 pb-md-16">
            <Facts9 />

            <Services8 />

            <Process6 />
          </div>
        </section>

        <Testimonial13 />

        <Portfolio7 />

        <Clients4 />

        <section className="wrapper bg-light angled upper-end lower-end">
          <div className="container py-14 py-md-16">
            <Pricing7 />

            <Contact8 />
          </div>
        </section>
      </main>

      <Footer8 />
    </Fragment>
  );
}
