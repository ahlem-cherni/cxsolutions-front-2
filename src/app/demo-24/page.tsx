import { Fragment } from "react";

import Navbar4 from "components/blocks/navbar/navbar-4";
import { Hero24 } from "components/blocks/hero";
import { About25 } from "components/blocks/about";
import { Banner2 } from "components/blocks/banner";
import { Footer15 } from "components/blocks/footer";
import { Contact12 } from "components/blocks/contact";
import { Services27 } from "components/blocks/services";
import { Portfolio5 } from "components/blocks/portfolio";
import { Testimonial19 } from "components/blocks/testimonial";

export default function Demo24() {
  return (
    <Fragment>
      <header className="wrapper bg-gray">
        <Navbar4 onePageDemo />
      </header>

      <main className="content-wrapper">
        <Hero24 />

        <Services27 />

        <Banner2 />

        <Portfolio5 />

        <Testimonial19 />

        <About25 />

        <Contact12 />
      </main>

      <Footer15 />
    </Fragment>
  );
}
