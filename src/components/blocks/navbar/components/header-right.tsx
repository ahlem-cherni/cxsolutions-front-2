import Social from "./social";

interface HeaderRightProps {
  info?: boolean;
  cart?: boolean;
  social?: boolean;
  search?: boolean;
  language?: boolean;
  navOtherClass?: string;
}

export default function HeaderRight({ info, cart, social, search, language, navOtherClass }: HeaderRightProps) {
  return (
    <div className={navOtherClass}>
      <ul className="navbar-nav flex-row align-items-center ms-auto">
        {info ? (
          <li className="nav-item">
            <a className="nav-link" data-bs-toggle="offcanvas" data-bs-target="#offcanvas-info">
              <i className="uil uil-info-circle" />
            </a>
          </li>
        ) : null}

        {cart ? (
          <li className="nav-item">
            <a
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvas-cart"
              className="nav-link position-relative d-flex flex-row align-items-center">
              <i className="uil uil-shopping-cart" />
              <span className="badge badge-cart bg-primary">3</span>
            </a>
          </li>
        ) : null}

        {social ? <Social /> : null}

        <li className="nav-item d-lg-none">
          <button data-bs-toggle="offcanvas" data-bs-target="#offcanvas-nav" className="hamburger offcanvas-nav-btn">
            <span />
          </button>
        </li>
      </ul>
    </div>
  );
}
