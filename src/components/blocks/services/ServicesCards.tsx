import { Fragment } from "react";
import IconBox from "components/reuseable/IconBox";

const services = [
  {
    id: 1,
    title: "Développement logiciel sur mesure",
    description:
      "Nous concevons et développons des solutions logicielles personnalisées adaptées à vos besoins spécifiques. Que ce soit pour le web, mobile ou desktop, notre équipe d'experts transforme vos idées en applications performantes et évolutives.",
    icon: "uil-desktop"
  },
  {
    id: 2,
    title: "Ingénierie offshore",
    description:
      "Bénéficiez d'équipes dédiées de développeurs expérimentés pour renforcer vos capacités techniques. Notre modèle d'ingénierie offshore vous permet d'accéder à des talents qualifiés à un coût optimisé.",
    icon: "uil-users-alt"
  },
  {
    id: 3,
    title: "Conseil & Architecture logicielle",
    description:
      "Notre expertise en architecture logicielle vous aide à concevoir des systèmes robustes, scalables et performants. Nous analysons vos besoins métier et proposons des solutions architecturales optimales.",
    icon: "uil-edit"
  },
  {
    id: 4,
    title: "DevOps & Cloud",
    description:
      "Optimisez vos processus de déploiement et de gestion d'infrastructure avec nos services DevOps et Cloud. Nous vous aidons à automatiser vos pipelines CI/CD et à migrer vers le cloud.",
    icon: "uil-cloud"
  }
];

export default function ServicesCards() {
  return (
    <div className="row gy-6 mb-14 mb-md-18">
      <div className="col-lg-4">
        <h2 className="fs-16 text-uppercase text-muted mt-lg-18 mb-3">Nos Services</h2>
        <h3 className="display-4 mb-3">Nous offrons une gamme complète de services en ingénierie logicielle.</h3>

        <p>
          Nous accompagnons votre transformation digitale et répondons à tous vos besoins technologiques avec des solutions sur mesure et des équipes expérimentées.
        </p>
      </div>

      <div className="col-lg-7 offset-lg-1">
        <div className="row gy-6 position-relative mt-5">
          {services.map((service) => (
            <div className="col-md-6" key={service.id}>
              <div className="card shadow-lg h-100">
                <div className="card-body p-6">
                  <div className="mb-4">
                    <IconBox
                      icon={service.icon}
                      className="icon btn btn-circle btn-lg btn-soft-primary pe-none mb-3"
                    />
                    <h4 className="mb-0">{service.title}</h4>
                  </div>
                  <p className="text-body mb-0">{service.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

