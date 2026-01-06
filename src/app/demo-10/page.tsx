import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero10 } from "components/blocks/hero";
import { Facts7 } from "components/blocks/facts";
import { About11 } from "components/blocks/about";
import { Footer8 } from "components/blocks/footer";
import { Contact5 } from "components/blocks/contact";
import { Clients1 } from "components/blocks/clients";
import { Tiles8, Tiles9 } from "components/elements/tiles";
import { Services13, Services6 } from "components/blocks/services";
import { TestimonialCard4 } from "components/reuseable/testimonial-cards";
import NextLink from "components/reuseable/links/NextLink";
import Topbar from "components/elements/Topbar";

export default function Demo10() {
  return (
    <Fragment>
      <Topbar bgColor="bg-navy" />

      <header className="wrapper bg-light">
        <Navbar language />
      </header>

      <main className="content-wrapper">
        <Hero10 />

        <Services13 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-17">
            <Services6
              rowClassNames="mb-14 mb-md-17"
              colOne={<Tiles8 hiddenShape />}
              title="We make spending stress free so you have the perfect control."
              description="Etiam porta sem malesuada magna mollis euismod. Donec ullamcorper nulla non metus auctor
              fringilla. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus,
              tellus ac cursus commodo."
            />

            <Services6
              colOne={<Tiles9 hiddenShape />}
              title="We bring solutions to manage your finance the way works best."
              description="Etiam porta sem malesuada magna mollis euismod. Donec ullamcorper nulla non metus auctor
              fringilla. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus,
              tellus ac cursus commodo."
            />
          </div>
        </section>

        <Facts7 />

        <section className="wrapper bg-light">
          <div className="container py-16 py-md-18">
            <TestimonialCard4 className="mt-n18 mt-md-n23 mb-14 mb-md-18" />

            <About11 />

            <Contact5 />

            <div className="px-lg-5">
              <Clients1 />
            </div>
          </div>
        </section>
      </main>

      <Footer8 />
    </Fragment>
  );
}
