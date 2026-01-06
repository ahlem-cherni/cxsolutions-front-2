import { Fragment } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Team2 } from "components/blocks/team";
import { Hero2 } from "components/blocks/hero";
import { About2 } from "components/blocks/about";
import { Footer4 } from "components/blocks/footer";
import { Clients1 } from "components/blocks/clients";
import { Process2 } from "components/blocks/process";
import { Services3 } from "components/blocks/services";
import InfoCards from "components/blocks/info-cards/InfoCards";
import Topbar from "components/elements/Topbar";
import { API_ENDPOINTS, API_BASE_URL } from "config/api";
import HighlightsCarousel from "components/blocks/highlights/HighlightsCarousel";

async function fetchHomepageHighlight() {
  try {
    const res = await fetch(API_ENDPOINTS.HOMEPAGE_HIGHLIGHT, {
      cache: "no-store",
      next: { revalidate: 0 },
    });
    if (!res.ok) {
      return {
        title: "À la une",
        description: "Nouveauté",
        highlights: [],
      };
    }
    const json = await res.json();
    return json.success && json.data
      ? {
          title: json.data.title || "À la une",
          description: json.data.description || "Nouveauté",
          highlights: json.data.highlights || [],
        }
      : {
          title: "Nouveauté",
          description: "Découvrez certains de nos projets formidables avec des idées créatives et un excellent design.",
          highlights: [],
        };
  } catch (error) {
    return {
      title: "Mise en avant",
      description: "Découvrez certains de nos projets formidables avec des idées créatives et un excellent design.",
      highlights: [],
    };
  }
}

export default async function Demo2() {
  const homepageHighlight = await fetchHomepageHighlight();
  return (
    <Fragment>
      <Topbar
        address="Rue Salem Bou Hajeb, 2070 La Marsa, Tunisie"
        phone="(+216) 71 746 693"
        email="contact@codex.fr"
      />

      <header className="wrapper bg-light">
        <Navbar
          language
          logoAlt="codex-logo"
        />
      </header>

      <main className="content-wrapper">
        <section className="wrapper bg-light">
          <div className="container pt-8 pt-md-14">
            <Hero2 />

            <div className="px-lg-5 mb-14 mb-md-17">
              <Clients1 />
            </div>

            <Services3 />

            <Process2 />

            <div className="row">
              <div className="col-lg-9 col-xl-8 col-xxl-7 mx-auto text-center">
                <h2 className="fs-15 text-uppercase text-muted mb-3">{homepageHighlight.title}</h2>
                <h3 className="display-4 mb-10">
                  {homepageHighlight.description}
                </h3>
              </div>
            </div>
          </div>

          {homepageHighlight.highlights && homepageHighlight.highlights.length > 0 && (
            <HighlightsCarousel highlights={homepageHighlight.highlights} apiBaseUrl={API_BASE_URL} />
          )}

          <div className="container">
            <About2 />

            <Team2 />

            <InfoCards />
          </div>
        </section>
      </main>

      <Footer4 />
    </Fragment>
  );
}
