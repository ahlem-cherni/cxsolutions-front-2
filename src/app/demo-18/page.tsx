import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Blog4 } from "components/blocks/blog";
import { Hero18 } from "components/blocks/hero";
import { Facts12 } from "components/blocks/facts";
import { Footer11 } from "components/blocks/footer";
import { Contact11 } from "components/blocks/contact";
import { Services20 } from "components/blocks/services";
import { CTA7 } from "components/blocks/call-to-action";
import { Testimonial15 } from "components/blocks/testimonial";
import { About17, About18, About19 } from "components/blocks/about";

export default function Demo18() {
  return (
    <Fragment>
      <header className="wrapper">
        <Navbar social navClassName="navbar navbar-expand-lg center-nav transparent navbar-light caret-none" />
      </header>

      <main className="content-wrapper">
        <Hero18 />

        <section className="wrapper bg-light">
          <div className="container pt-14 pt-md-17 pb-14 pb-md-18">
            <Services20 />

            <About17 />

            <About18 />
          </div>
        </section>

        <section className="wrapper bg-light">
          <Facts12 />

          <div className="container">
            <Testimonial15 />

            <Blog4 />

            <About19 />

            <Contact11 />
          </div>
        </section>

        <CTA7 />
      </main>

      <Footer11 />
    </Fragment>
  );
}
