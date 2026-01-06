import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Process7 } from "components/blocks/process";
import { Hero15 } from "components/blocks/hero";
import { Team3 } from "components/blocks/team";
import { About6 } from "components/blocks/about";
import { Facts5 } from "components/blocks/facts";
import { Footer9 } from "components/blocks/footer";
import { Contact7 } from "components/blocks/contact";
import { CTA5 } from "components/blocks/call-to-action";
import { Testimonial5 } from "components/blocks/testimonial";

export default function Demo15() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          info
          search
          stickyBox={false}
          logoAlt="logo-light"
          navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-dark caret-none"
        />
      </header>

      <main className="content-wrapper">
        <Hero15 />

        <section className="wrapper bg-light angled lower-end">
          <div className="container py-14 py-md-16">
            <About6 />

            <Process7 />
          </div>
        </section>

        <Testimonial5 />

        <Team3 />

        <Facts5 />

        <Contact7 />

        <CTA5 />
      </main>

      <Footer9 />
    </Fragment>
  );
}
