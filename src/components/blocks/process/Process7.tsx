import { Fragment } from "react";

import List from "icons/lineal/List";

import NextLink from "components/reuseable/links/NextLink";
import { ProcessList1 } from "components/reuseable/process-list";

import { processList1 } from "data/process";

export default function Process7() {
  return (
    <Fragment>
      <div className="row mb-5">
        <div className="col-md-10 col-xl-8 col-xxl-7 mx-auto text-center">
          <List />
          <h2 className="display-4 mb-4 px-lg-14">Voici 3 étapes de travail pour organiser nos projets d'entreprise.</h2>
        </div>
      </div>

      <div className="row gx-lg-8 gx-xl-12 gy-10 align-items-center">
        <div className="col-lg-6 order-lg-2">
          {processList1.map((item) => (
            <ProcessList1 {...item} key={item.no} />
          ))}
        </div>

        <div className="col-lg-6">
          <h2 className="display-6 mb-3">Comment ça fonctionne ?</h2>
          <p className="lead fs-lg pe-lg-5">
            Découvrez tout ce que vous devez savoir et bien plus encore sur la façon dont nous créons nos modèles de processus métier.
          </p>

          <p>
            Nous suivons une méthodologie éprouvée pour garantir le succès de vos projets. Chaque étape est soigneusement planifiée et exécutée avec précision pour répondre à vos besoins spécifiques.
          </p>

          <p className="mb-6">
            Notre approche structurée nous permet de livrer des résultats de qualité supérieure dans les délais convenus. Nous travaillons en étroite collaboration avec vous à chaque étape du processus.
          </p>

          <NextLink title="En savoir plus" href="#" className="btn btn-primary rounded-pill mb-0" />
        </div>
      </div>
    </Fragment>
  );
}
