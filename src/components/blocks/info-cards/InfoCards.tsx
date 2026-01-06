export default function InfoCards() {
  return (
    <div className="row gx-md-8 gy-8 mb-14 mb-md-17">
      <div className="col-md-4">
        <div className="card shadow-lg h-100">
          <div className="card-body p-8">
            <div className="d-flex align-items-center mb-4">
              <div className="icon btn btn-circle btn-lg btn-soft-primary pe-none me-3">
                <i className="uil uil-clock" />
              </div>
              <h3 className="h4 mb-0">Horaires d'ouverture</h3>
            </div>
            <div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Lundi - Vendredi</span>
                <span className="fw-bold">9h00 - 18h00</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Samedi</span>
                <span className="fw-bold">Fermé</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Dimanche</span>
                <span className="fw-bold">Fermé</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-lg h-100">
          <div className="card-body p-8">
            <div className="d-flex align-items-center mb-4">
              <div className="icon btn btn-circle btn-lg btn-soft-primary pe-none me-3">
                <i className="uil uil-check-circle" />
              </div>
              <h3 className="h4 mb-0">Nos Services</h3>
            </div>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Développement Web</span>
              </li>
              <li className="mb-2">
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Applications Mobiles</span>
              </li>
              <li className="mb-2">
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Conseil Digital</span>
              </li>
              <li>
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Formation</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card shadow-lg h-100">
          <div className="card-body p-8">
            <div className="d-flex align-items-center mb-4">
              <div className="icon btn btn-circle btn-lg btn-soft-primary pe-none me-3">
                <i className="uil uil-shield-check" />
              </div>
              <h3 className="h4 mb-0">Notre Engagement</h3>
            </div>
            <ul className="list-unstyled mb-0">
              <li className="mb-2">
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Réponse sous 24h</span>
              </li>
              <li className="mb-2">
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Qualité garantie</span>
              </li>
              <li className="mb-2">
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Support dédié</span>
              </li>
              <li>
                <i className="uil uil-check text-primary me-2" />
                <span className="text-muted">Confidentialité</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

