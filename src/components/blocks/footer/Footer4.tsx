import SocialLinks from "components/reuseable/SocialLinks";
import NextLink from "components/reuseable/links/NextLink";
import NewsletterForm from "./NewsletterForm";

import footerNav from "data/footer";

export default function Footer4() {
  return (
    <footer className="bg-light">
      <div className="container py-13 py-md-15">
        <div className="row gy-6 gy-lg-0">
          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <img className="mb-4" src="/img/startup.png" srcSet="/img/startup@2x.png 2x" alt="" style={{ maxWidth: '220px', maxHeight: '75px', width: 'auto', height: 'auto' }} />

              <p className="mb-4">
                © 2022 Sandbox. <br className="d-none d-lg-block" />
                All rights reserved.
              </p>

              <SocialLinks className="nav social" />
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h4 className="widget-title mb-3">Get in Touch</h4>
              <address className="pe-xl-15 pe-xxl-17">Moonshine St. 14/05 Light City, London, United Kingdom</address>
              <NextLink title="info@email.com" href="mailto:#" className="link-body" />
              <br /> 00 (123) 456 78 90
            </div>
          </div>

          <div className="col-md-4 col-lg-3">
            <div className="widget">
              <h4 className="widget-title mb-3">Learn More</h4>
              <ul className="list-unstyled text-reset mb-0">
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
              <h4 className="widget-title mb-3">Notre Newsletter</h4>
              <p className="mb-5">Abonnez-vous à notre newsletter pour recevoir nos actualités et offres directement dans votre boîte mail.</p>

              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
