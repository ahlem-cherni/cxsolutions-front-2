import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero5 } from "components/blocks/hero";
import { Footer6 } from "components/blocks/footer";
import { Process4 } from "components/blocks/process";
import { Pricing4 } from "components/blocks/pricing";
import { Clients1 } from "components/blocks/clients";
import { Services6 } from "components/blocks/services";
import { CTA2 } from "components/blocks/call-to-action";
import { Testimonial7 } from "components/blocks/testimonial";
import { Tiles6, Tiles7, Tiles8, Tiles9 } from "components/elements/tiles";

export default function Demo5() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          logoAlt="logo"
        />
      </header>

      <main className="content-wrapper">
        <Hero5 />

        <section className="wrapper bg-light">
          <div className="container pb-14 pb-md-16 mb-lg-21 mb-xl-23">
            <Tiles6 />

            <Services6
              bulletColor="red"
              colOne={<Tiles7 />}
              rowClassNames="mb-14 mb-md-18"
              title="We have considered our solutions to support every stage of growth."
              description="Etiam porta sem malesuada magna mollis euismod. Donec ullamcorper nulla non metus auctor
              fringilla. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus,
              tellus ac cursus commodo."
            />

            <Services6
              colOne={<Tiles8 />}
              bulletColor="green"
              rowClassNames="mb-14 mb-md-18"
              title="We make spending stress free so you have the perfect control."
              description="Etiam porta sem malesuada magna mollis euismod. Donec ullamcorper nulla non metus auctor
              fringilla. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus,
              tellus ac cursus commodo."
            />

            <Services6
              colOne={<Tiles9 />}
              bulletColor="yellow"
              title="We bring solutions to manage your finance the way works best."
              description="Etiam porta sem malesuada magna mollis euismod. Donec ullamcorper nulla non metus auctor
              fringilla. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Fusce dapibus,
              tellus ac cursus commodo."
            />
          </div>
        </section>

        <Process4 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-17">
            <Testimonial7 />

            <div className="px-lg-5">
              <Clients1 />
            </div>
          </div>
        </section>

        <Pricing4 />

        <CTA2 />
      </main>

      <Footer6 />
    </Fragment>
  );
}
