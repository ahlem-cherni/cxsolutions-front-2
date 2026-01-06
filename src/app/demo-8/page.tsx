import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { FAQ3 } from "components/blocks/faq";
import { Hero8 } from "components/blocks/hero";
import { Team5 } from "components/blocks/team";
import { Facts2 } from "components/blocks/facts";
import { Footer7 } from "components/blocks/footer";
import { Pricing5 } from "components/blocks/pricing";
import { Clients2 } from "components/blocks/clients";
import { Services11 } from "components/blocks/services";
import { About10, About9 } from "components/blocks/about";
import { Testimonial9 } from "components/blocks/testimonial";

export default function Demo8() {
  return (
    <Fragment>
      <header className="wrapper bg-light pt-1">
        <Navbar
          search
          navOtherClass="navbar-other ms-lg-4"
          navClassName="navbar navbar-expand-lg classic transparent navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <section className="wrapper bg-light">
          <div className="container">
            <Hero8 />

            <Clients2 />

            <About9 />

            <Services11 />

            <Testimonial9 />

            <Facts2
              subtitle={
                <Fragment>
                  Just sit back and relax while we <span className="underline">take care</span> of your business needs.
                </Fragment>
              }
            />

            <Team5 />

            <About10 />

            <Pricing5 />

            <FAQ3 />
          </div>
        </section>
      </main>

      <Footer7 />
    </Fragment>
  );
}
