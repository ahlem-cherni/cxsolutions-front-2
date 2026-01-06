import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Team1 } from "components/blocks/team";
import { Hero1 } from "components/blocks/hero";
import { About1 } from "components/blocks/about";
import { Footer1 } from "components/blocks/footer";
import { Pricing1 } from "components/blocks/pricing";
import { Clients1 } from "components/blocks/clients";
import { Process1 } from "components/blocks/process";
import { Contact4 } from "components/blocks/contact";
import { CTA1 } from "components/blocks/call-to-action";
import { Testimonial1 } from "components/blocks/testimonial";
import { Services1, Services2 } from "components/blocks/services";

export default function Demo1() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar info language />
      </header>

      <main className="content-wrapper">
        <Hero1 />

        <Services1 />

        <CTA1 />

        <section className="wrapper bg-light angled upper-start lower-start">
          <div className="container py-14 pt-md-17 pb-md-15">
            <Process1 />
            <About1 />
          </div>
        </section>

        <Team1 />

        <Services2 />

        <Testimonial1 />

        <section className="wrapper bg-light angled upper-end lower-end">
          <div className="container py-14 pt-md-14 pb-md-18">
            <Pricing1 />
            <Contact4 />
            <div className="px-lg-5">
              <Clients1 />
            </div>
          </div>
        </section>
      </main>

      <Footer1 />
    </Fragment>
  );
}
