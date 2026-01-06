import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { FAQ6 } from "components/blocks/faq";
import { Team4 } from "components/blocks/team";
import { Hero21 } from "components/blocks/hero";
import { About22 } from "components/blocks/about";
import { Facts15 } from "components/blocks/facts";
import { Footer13 } from "components/blocks/footer";
import { Process14 } from "components/blocks/process";
import { Services24 } from "components/blocks/services";
import { Portfolio3 } from "components/blocks/portfolio";
import { Testimonial17 } from "components/blocks/testimonial";
import NextLink from "components/reuseable/links/NextLink";

export default function Demo21() {
  return (
    <Fragment>
      <header className="wrapper bg-light">
        <Navbar
          navOtherClass="navbar-other ms-lg-4"
          navClassName="navbar navbar-expand-lg classic transparent navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <Hero21 />

        <Services24 />

        <Process14 />

        <About22 />

        <section className="wrapper bg-light">
          <div className="container pt-12 pt-lg-8 pb-14 pb-md-16">
            <Facts15 />

            <Team4 />
          </div>

          <Portfolio3 />

          <Testimonial17 />

          <FAQ6 />
        </section>
      </main>

      <Footer13 />
    </Fragment>
  );
}
