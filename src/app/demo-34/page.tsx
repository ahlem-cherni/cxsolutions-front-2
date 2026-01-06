import Link from "next/link";
import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Hero34 } from "components/blocks/hero";
import { Footer18 } from "components/blocks/footer";
import { Pricing12 } from "components/blocks/pricing";
import { Process21 } from "components/blocks/process";
import { Services37 } from "components/blocks/services";
import { About35, About36 } from "components/blocks/about";
import { Testimonial28 } from "components/blocks/testimonial";

export default function Demo34() {
  return (
    <Fragment>
      <header className="wrapper bg-light mb-2">
        <Navbar
          language
        />
      </header>

      <main className="content-wrapper">
        <Hero34 />

        <Services37 />

        <Testimonial28 />

        <About35 />

        <Process21 />

        <section className="wrapper bg-light">
          <div className="container py-15 py-md-17">
            <About36 />

            <Pricing12 />
          </div>
        </section>
      </main>

      <Footer18 />
    </Fragment>
  );
}
