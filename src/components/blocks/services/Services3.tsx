import { Fragment } from "react";
import { ServiceCard2 } from "components/reuseable/service-cards";

const customServiceList = [
  {
    id: 1,
    linkUrl: '#',
    title: 'Développement logiciel sur mesure',
    icon: 'uil-desktop',
    description: `Solutions logicielles personnalisées pour web, mobile et desktop.`
  },
  {
    id: 2,
    linkUrl: '#',
    title: 'Ingénierie offshore',
    icon: 'uil-users-alt',
    description: `Équipes dédiées de développeurs expérimentés à coût optimisé.`
  },
  {
    id: 3,
    linkUrl: '#',
    title: 'Conseil & Architecture logicielle',
    icon: 'uil-edit',
    description: `Conception de systèmes robustes, scalables et performants.`
  },
  {
    id: 4,
    linkUrl: '#',
    title: 'DevOps & Cloud',
    icon: 'uil-cloud',
    description: `Automatisation CI/CD et migration vers le cloud.`
  }
];

export default function Services3() {
  return (
    <Fragment>
      <div className="row">
        <div className="col-md-10 col-lg-8 col-xl-7 col-xxl-6 mx-auto text-center">
          <h2 className="fs-15 text-uppercase text-muted mb-3 ">Nos Services</h2>
          <h3 className="display-4 mb-5 mb-10">
            Nous offrons une gamme complète de services en ingénierie logicielle
          </h3>
        </div>
      </div>

      <div className="row gx-md-8 gy-8 text-center mb-14 mb-md-17">
        {customServiceList.map((item) => (
          <ServiceCard2 key={item.id} {...item} />
        ))}
      </div>
    </Fragment>
  );
}
