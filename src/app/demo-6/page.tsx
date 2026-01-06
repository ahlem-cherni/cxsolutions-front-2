import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { FAQ1 } from "components/blocks/faq";
import { Hero6 } from "components/blocks/hero";
import { Footer4 } from "components/blocks/footer";
import { Banner1 } from "components/blocks/banner";
import { Process5 } from "components/blocks/process";
import { Services7 } from "components/blocks/services";
import { Testimonial4 } from "components/blocks/testimonial";

import NextLink from "components/reuseable/links/NextLink";
import Alert from "components/common/Alert";
import VideoBanner from "./video-banner";

export default function Demo6() {
  return (
    <Fragment>
      <Alert />

      <header className="wrapper bg-soft-primary">
        <Navbar
          navOtherClass="navbar-other ms-lg-4"
          navClassName="navbar navbar-expand-lg classic transparent navbar-light"
        />
      </header>

      <main className="content-wrapper">
        <Hero6 />

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-17">
            <Services7 />

            <Process5 />
          </div>
        </section>

        <section className="wrapper bg-soft-primary">
          <div className="container py-14 pt-md-16 pt-lg-0 pb-md-16">
            <div className="row">
              <div className="col-xl-10 mx-auto">
                <VideoBanner />

                <FAQ1 />
              </div>
            </div>
          </div>
        </section>

        <Testimonial4 />

        <Banner1 />
      </main>

      <Footer4 />
    </Fragment>
  );
}
