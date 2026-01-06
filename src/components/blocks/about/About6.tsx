import Megaphone from "icons/lineal/Megaphone";
import { Tiles5 } from "components/elements/tiles";
import ListColumn from "components/reuseable/ListColumn";

import { aboutList2 } from "data/about";

export default function About6() {
  return (
    <div className="row gx-lg-8 gx-xl-12 gy-10 mb-14 mb-md-17 align-items-center">
      <div className="col-lg-6 position-relative order-lg-2">
        <Tiles5 />
      </div>

      <div className="col-lg-6">
        <Megaphone className="icon-svg-md mb-4" />

        <h2 className="display-4 mb-3">À propos de CXS (Codex Outsourcing Solutions)</h2>

        <p className="lead fs-lg">
          Fondée en 2024 et basée à La Marsa (Rue Salem Bou Hajeb, 2070, Tunisie), CXS est une société spécialisée dans le développement logiciel sur mesure et l'externalisation IT.
        </p>

        <p className="mb-6">
          Nous accompagnons les entreprises internationales dans la conception, le développement et la maintenance de leurs solutions digitales, en mettant l'accent sur la qualité, l'efficacité et l'innovation.
        </p>

        <div className="mb-6">
          <h4 className="mb-3 text-lg fw-bold">Vision</h4>
          <p className="text-muted mb-0 fst-italic">
            « Fournir des solutions logicielles fiables, évolutives et compétitives. »
          </p>
        </div>

        <ListColumn rowClass="gx-xl-8" list={aboutList2} />
      </div>
    </div>
  );
}
