import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Footer8 } from "components/blocks/footer";
import ContactForm from "components/common/ContactForm";
import Breadcrumb from "components/reuseable/Breadcrumb";
import { Tiles3 } from "components/elements/tiles";

const breadcrumb = [
  { id: 1, title: "Accueil", url: "/" },
  { id: 2, title: "Contact", url: "#" },
];

export default function ContactTwo() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          language
        />
      </header>

      <main className="content-wrapper">
        <section className="wrapper bg-soft-primary">
          <div className="container pt-10 pb-19 pt-md-14 pb-md-20 text-center">
            <div className="row">
              <div className="col-sm-10 col-md-8 col-lg-6 col-xl-6 col-xxl-5 mx-auto">
                <h1 className="display-1 mb-3">Contactez-nous</h1>
                <Breadcrumb data={breadcrumb} />
              </div>
            </div>
          </div>
        </section>

        <div className="wrapper bg-light angled upper-end">
          <div className="container py-14 py-md-16">
            <div className="row gy-10 gx-lg-8 gx-xl-12 mb-16 align-items-center">
              <div className="col-lg-7 position-relative">
                <div className="shape bg-dot primary rellax w-18 h-18" style={{ top: 0, left: "-1.4rem", zIndex: 0 }} />

                <Tiles3 />
              </div>

              <div className="col-lg-5">
                <h2 className="display-4 mb-8">Convaincu ? Construisons quelque chose ensemble.</h2>
                <div className="d-flex flex-row">
                  <div>
                    <div className="icon text-primary fs-28 me-6 mt-n1">
                      <i className="uil uil-location-pin-alt" />
                    </div>
                  </div>

                  <div>
                    <h5 className="mb-1">Adresse</h5>
                    <address>Rue Salem Bou Hajeb, 2070 La Marsa, Tunisie</address>
                  </div>
                </div>

                <div className="d-flex flex-row">
                  <div>
                    <div className="icon text-primary fs-28 me-6 mt-n1">
                      <i className="uil uil-phone-volume" />
                    </div>
                  </div>

                  <div>
                    <h5 className="mb-1">Téléphone</h5>
                    <p>(+216) 71 746 693</p>
                  </div>
                </div>

                <div className="d-flex flex-row">
                  <div>
                    <div className="icon text-primary fs-28 me-6 mt-n1">
                      <i className="uil uil-envelope" />
                    </div>
                  </div>

                  <div>
                    <h5 className="mb-1">E-mail</h5>
                    <p className="mb-0">
                      <a href="mailto:contact@codex.fr" className="link-body">
                        contact@codex.fr
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
                <h2 className="display-4 mb-3 text-center">Drop Us a Line</h2>
                <p className="lead text-center mb-10">
                  Reach out to us from our contact form and we will get back to you shortly.
                </p>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer8 />
    </Fragment>
  );
}
