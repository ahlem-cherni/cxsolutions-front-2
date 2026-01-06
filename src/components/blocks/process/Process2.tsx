
export default function Process2() {
  return (
    <div className="row gy-10 gy-sm-13 gx-lg-3 align-items-center mb-14 mb-md-17 mb-lg-19">
      <div className="col-md-8 col-lg-6 position-relative">
        <div
          className="shape bg-line red rounded-circle rellax w-18 h-18"
          style={{ top: "-2.2rem", left: "-2.4rem" }}
        />

        <div
          className="shape rounded bg-soft-primary rellax d-md-block"
          style={{ width: "85%", height: "90%", right: "-1.5rem", bottom: "-1.8rem" }}
        />

        <figure className="rounded">
          <img src="/img/photos/about9.jpg" srcSet="/img/photos/about9@2x.jpg 2x" alt="how-work" />
        </figure>
      </div>

      <div className="col-lg-5 col-xl-4 offset-lg-1">
        <h2 className="display-4 mb-3">Historique de création</h2>
        <p className="lead fs-lg mb-6">
          CXS est née de la volonté d'un groupe d'experts en technologies de l'information d'apporter aux entreprises une expertise locale solide et une vision internationale. L'objectif dès sa création est clair : proposer des solutions logicielles fiables et évolutives tout en restant compétitives.
        </p>
      </div>
    </div>
  );
}
