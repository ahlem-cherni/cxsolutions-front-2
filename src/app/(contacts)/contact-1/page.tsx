import { Fragment } from "react";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";
import ContactForm from "components/common/ContactForm";

export default function Contact() {
  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          search
          navClassName="navbar navbar-expand-lg center-nav navbar-light navbar-bg-light"
        />
      </header>

      <main className="content-wrapper">
        <section className="section-frame overflow-hidden">
          <div className="wrapper bg-soft-primary">
            <div className="container py-12 py-md-16 text-center">
              <div className="row">
                <div className="col-md-7 col-lg-6 col-xl-5 mx-auto">
                  <h1 className="display-1 mb-3">Contactez-nous</h1>
                  <p className="lead px-lg-5 px-xxl-8 mb-1">
                    N'hésitez pas à nous contacter pour toute question ou demande.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-16">
            <div className="row mb-14 mb-md-16">
              <div className="col-xl-10 mx-auto">
                <div className="card">
                  <div className="row gx-0">
                    <div className="col-lg-6 align-self-stretch">
                      <div className="map map-full rounded-top rounded-lg-start">
                        <iframe
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.3133252012426!2d10.326112!3d36.882852!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e2b5fed8cad4eb%3A0x6108b4b7d3aa4314!2sFiFty%20Five%20Consulting!5e0!3m2!1sfr!2stn!4v1766494996810!5m2!1sfr!2stn"
                          style={{ width: "100%", height: "100%", border: 0 }}
                        />
                      </div>
                    </div>

                    <div className="col-lg-6">
                      <div className="p-10 p-md-11 p-lg-14">
                        <div className="d-flex flex-row">
                          <div>
                            <div className="icon text-primary fs-28 me-4 mt-n1">
                              <i className="uil uil-location-pin-alt" />
                            </div>
                          </div>
                          <div className="align-self-start justify-content-start">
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

            <div className="row">
              <div className="col-lg-10 offset-lg-1 col-xl-8 offset-xl-2">
                <h2 className="display-4 mb-3 text-center">Écrivez-nous</h2>
                <p className="lead text-center mb-10">
                  Remplissez le formulaire et nous vous répondrons rapidement.
                </p>

                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer8 />
    </Fragment>
  );
}
