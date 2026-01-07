import { Fragment } from "react";

import { Team3 } from "components/blocks/team";
import { About6 } from "components/blocks/about";
import { Facts5 } from "components/blocks/facts";
import { Process7 } from "components/blocks/process";
import { Contact7 } from "components/blocks/contact";
import { Testimonial5 } from "components/blocks/testimonial";
import FigureImage from "components/reuseable/FigureImage";

export default function About() {
  return (
    <Fragment>
      <section className="wrapper bg-gray">
        <div className="container pt-10 pt-md-14 text-center">
          <div className="row">
            <div className="col-xl-6 mx-auto">
              <h1 className="display-1 mb-4">Découvrez l'histoire et l'expertise de CXS</h1>
              <p className="lead fs-lg mb-0">Société spécialisée dans le développement logiciel sur mesure et l'externalisation IT en Tunisie.</p>
            </div>
          </div>
        </div>

        <FigureImage
          width={2800}
          height={1000}
          src="/img/photos/bg12.jpg"
          className="position-absoute"
          style={{ bottom: 0, left: 0, zIndex: 2 }}
        />
      </section>

      <section className="wrapper bg-light angled upper-end lower-end">
        <div className="container py-14 py-md-16">
          <About6 />

          <Process7 />
        </div>
      </section>

      <Testimonial5 />

      <Team3 />

      <Facts5 />

      <Contact7 />
    </Fragment>
  );
}
