
import NextLink from "components/reuseable/links/NextLink";
import SocialLinks from "components/reuseable/SocialLinks";
import NewsletterForm from "./NewsletterForm";

import footerNav from "data/footer";

export default function Footer8() {
  return (
    <footer className="bg-dark text-inverse">
      <div className="container py-13 py-md-15">
        <div className="row gy-6 gy-lg-0">
          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <img className="mb-4" src="/img/codex-logo.png" srcSet="/img/codex-logo@2x.png 2x" alt="CXS Logo" style={{ maxWidth: '200px', height: 'auto' }} />

              <p className="mb-4">
                © 2022 CXS.
              </p>

              <SocialLinks className="nav social social-white" />
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h4 className="widget-title text-white mb-3">Contactez-nous</h4>
              <address className="pe-xl-15 pe-xxl-17">Rue Salem Bou Hajeb, 2070 La Marsa, Tunisie</address>
              <NextLink title="contact@codex.fr" href="mailto:contact@codex.fr" />
              <br /> (+216) 71 746 693
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h4 className="widget-title text-white mb-3">En savoir plus</h4>
              <ul className="list-unstyled  mb-0">
                {footerNav.map(({ title, url }) => (
                  <li key={title}>
                    <NextLink title={title} href={url} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="col-md-12 col-lg-3">
            <div className="widget">
              <h4 className="widget-title text-white mb-3">Notre Newsletter</h4>
              <p className="mb-5">Abonnez-vous à notre newsletter pour recevoir nos actualités et offres directement dans votre boîte mail.</p>

              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
