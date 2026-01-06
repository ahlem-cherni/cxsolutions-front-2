
import Navbar from "components/blocks/navbar/navbar-1";
import { Hero20 } from "components/blocks/hero";
import { Facts14 } from "components/blocks/facts";
import { About21 } from "components/blocks/about";
import { Footer12 } from "components/blocks/footer";
import { Clients5 } from "components/blocks/clients";
import { Process13 } from "components/blocks/process";
import { Services23 } from "components/blocks/services";
import { Portfolio11 } from "components/blocks/portfolio";

export default function Demo20() {
  return (
    <div className="page-frame bg-pale-primary">
      <header className="wrapper">
        <Navbar
          info
          language
          stickyBox={false}
          logoAlt="logo-light"
          navClassName="navbar navbar-expand-lg classic transparent position-absolute navbar-dark"
        />
      </header>

      <main className="content-wrapper">
        <Hero20 />

        <Services23 />

        <Process13 />

        <Portfolio11 />

        <Clients5 />

        <section className="wrapper bg-light">
          <div className="container pt-15 pt-md-17">
            <About21 />

            <Facts14 />
          </div>
        </section>
      </main>

      <Footer12 />
    </div>
  );
}
