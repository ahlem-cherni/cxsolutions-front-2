import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { FAQ7 } from "components/blocks/faq";
import { Blog7 } from "components/blocks/blog";
import { Hero27 } from "components/blocks/hero";
import { Facts17 } from "components/blocks/facts";
import { About28 } from "components/blocks/about";
import { Footer18 } from "components/blocks/footer";
import { Process17 } from "components/blocks/process";
import { Pricing10 } from "components/blocks/pricing";
import { Services29 } from "components/blocks/services";
import { Testimonial21 } from "components/blocks/testimonial";

export default function Demo27() {
  return (
    <Fragment>
      <header className="wrapper bg-light">
        <Navbar
          info
          search
          stickyBox={false}
          navOtherClass="navbar-other ms-lg-4"
          navClassName="navbar navbar-expand-lg classic transparent position-absolute navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <Hero27 />

        <Services29 />

        <Process17 />

        <Blog7 />

        <Facts17 />

        <section className="wrapper bg-white">
          <div className="container py-15 py-md-17">
            <About28 />

            <Testimonial21 />

            <Pricing10 />

            <FAQ7 />
          </div>
        </section>
      </main>

      <Footer18 />
    </Fragment>
  );
}
