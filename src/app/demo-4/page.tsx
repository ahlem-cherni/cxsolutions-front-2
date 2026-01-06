import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Team4 } from "components/blocks/team";
import { Hero4 } from "components/blocks/hero";
import { About4 } from "components/blocks/about";
import { Facts2 } from "components/blocks/facts";
import { Banner3 } from "components/blocks/banner";
import { Footer2 } from "components/blocks/footer";
import { Clients1 } from "components/blocks/clients";
import { Services5 } from "components/blocks/services";
import { Testimonial3 } from "components/blocks/testimonial";

export default function Demo4() {
  return (
    <Fragment>
      <header className="wrapper mb-1">
        <Navbar social navClassName="navbar navbar-expand-lg center-nav transparent navbar-light caret-none" />
      </header>

      <main className="content-wrapper">
        <Hero4 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-18">
            <Services5 />

            <hr className="my-14 my-md-17" />

            <About4 />
          </div>
        </section>

        <Banner3 />

        <section className="wrapper bg-light position-relative">
          <div className="container py-14 py-md-16">
            <Facts2 />

            <Team4 />

            <hr className="mt-15 mt-md-18 mb-14 mb-md-17" />

            <Testimonial3 />

            <div className="px-lg-5 mb-16 mb-md-22">
              <Clients1 />
            </div>
          </div>
        </section>
      </main>

      <Footer2 />
    </Fragment>
  );
}
