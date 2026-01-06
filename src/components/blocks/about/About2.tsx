import Banner4 from "../banner/Banner4";
import ListColumn from "components/reuseable/ListColumn";

const cxsAboutList = [
  ['Qualité : garantie de solutions robustes', 'Partenariat durable'],
  ['Transparence : communication claire', 'Expertise locale solide'],
  ['Agilité : méthodes flexibles', 'Vision internationale']
];

export default function About2() {
  return (
    <div className="row gy-10 gy-sm-13 gx-lg-3 align-items-center mb-14 mb-md-17 mb-lg-19">
      <div className="col-md-8 col-lg-6 position-relative">
        <Banner4 />
      </div>

      <div className="col-lg-5 offset-lg-1">
        <h2 className="fs-15 text-uppercase text-muted mb-3">À propos de CXS</h2>
        <h3 className="display-4 mb-6">Codex Outsourcing Solutions</h3>

        <p className="mb-4">
          Fondée en 2024 et basée à La Marsa (Rue Salem Bou Hajeb, 2070, Tunisie), CXS est une société spécialisée dans le développement logiciel sur mesure et l'externalisation IT.
        </p>

        <p className="mb-6">
          Nous accompagnons les entreprises internationales dans la conception, le développement et la maintenance de leurs solutions digitales, en mettant l'accent sur la qualité, l'efficacité et l'innovation.
        </p>

        <div className="mb-6">
          <h4 className="mb-3 fw-bold">Vision</h4>
          <p className="fst-italic text-muted">
            « Fournir des solutions logicielles fiables, évolutives et compétitives. »
          </p>
        </div>

        <ListColumn rowClass="gx-xl-8" list={cxsAboutList} />
      </div>
    </div>
  );
}
