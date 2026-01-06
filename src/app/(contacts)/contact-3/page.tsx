import { Fragment } from "react";

import { Footer8 } from "components/blocks/footer";
import { Contact2 } from "components/blocks/contact";
import Navbar from "components/blocks/navbar/navbar-1";
import ContactForm from "components/common/ContactForm";
import NextLink from "components/reuseable/links/NextLink";

export default function ContactThree() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          language
          stickyBox={false}
          logoAlt="logo-light"
          navClassName="navbar navbar-expand-lg center-nav transparent position-absolute navbar-dark"
        />
      </header>

      <main className="content-wrapper">
        <section className="wrapper bg-dark text-white">
          <div className="container pt-18 pt-md-20 pb-21 pb-md-21 text-center">
            <div className="row">
              <div className="col-sm-10 col-md-8 col-lg-6 col-xl-6 col-xxl-5 mx-auto">
                <h1 className="display-1 text-white mb-3">Contactez-nous</h1>
                <p className="lead px-xl-10 px-xxl-10">
                  Une question ? Écrivez-nous via le formulaire, nous revenons vers vous rapidement.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="wrapper bg-light">
          <div className="container pb-14 pb-md-160">
            <div className="row">
              <div className="col mt-n19 mb-16">
                <div className="card shadow-lg">
                  <Contact2 />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-xl-10 mx-auto">
                <div className="row gy-10 gx-lg-8 gx-xl-12">
                  <div className="col-lg-8">
                    <ContactForm />
                  </div>

                  <div className="col-lg-4">
                    <div className="d-flex flex-row">
                      <div>
                        <div className="icon text-primary fs-28 me-4 mt-n1">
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
                        <div className="icon text-primary fs-28 me-4 mt-n1">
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
                        <div className="icon text-primary fs-28 me-4 mt-n1">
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
              </div>
            </div>
          </div>
        </div>

        <section className="wrapper bg-light">
          <div className="map">
            <iframe
              width="100%"
              height={500}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.3133252012426!2d10.326112!3d36.882852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2b5fed8cad4eb%3A0x6108b4b7d3aa4314!2sFiFty%20Five%20Consulting!5e0!3m2!1sfr!2stn!4v1766494996810!5m2!1sfr!2stn"
            />
          </div>
        </section>
      </main>

      <Footer8 />
    </Fragment>
  );
}
