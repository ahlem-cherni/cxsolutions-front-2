import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { FAQ2 } from "components/blocks/faq";
import { Hero9 } from "components/blocks/hero";
import { Footer8 } from "components/blocks/footer";
import { Process9 } from "components/blocks/process";
import { Clients3 } from "components/blocks/clients";
import { Pricing6 } from "components/blocks/pricing";
import { Services12 } from "components/blocks/services";
import { Testimonial10 } from "components/blocks/testimonial";

export default function Demo9() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          info
          navOtherClass="navbar-other ms-lg-4"
          navClassName="navbar navbar-expand-lg classic transparent navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <Hero9 />

        <section className="wrapper bg-light">
          <div className="container py-14 pt-md-17 pb-md-25">
            <Clients3 />

            <Services12 />
          </div>
        </section>

        <Testimonial10 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-17">
            <Process9 />

            <Pricing6 />
          </div>
        </section>

        <FAQ2 titleColor="muted" />
      </main>

      <Footer8 />
    </Fragment>
  );
}
