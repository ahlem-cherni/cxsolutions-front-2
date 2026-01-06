import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero7 } from "components/blocks/hero";
import { Facts6 } from "components/blocks/facts";
import { Footer3 } from "components/blocks/footer";
import { Services10 } from "components/blocks/services";
import { About7, About8 } from "components/blocks/about";
import { Portfolio2 } from "components/blocks/portfolio";
import { Testimonial8 } from "components/blocks/testimonial";

export default function Demo7() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          fancy
          social
          logoAlt="logo-purple"
          navClassName="navbar navbar-expand-lg fancy navbar-light navbar-bg-light caret-none"
        />
      </header>

      <main className="content-wrapper">
        <Hero7 />

        <section className="wrapper bg-light">
          <div className="container">
            <Services10 />

            <Facts6 />
          </div>

          <Portfolio2 />
        </section>

        <section className="wrapper bg-light">
          <div className="container pb-8 pb-lg-10">
            <About8 />

            <About7 />

            <Testimonial8 />
          </div>
        </section>
      </main>

      <Footer3 />
    </Fragment>
  );
}
