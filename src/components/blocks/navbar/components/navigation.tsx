import NextLink from "components/reuseable/links/NextLink";

export default function Navigation() {
  return (
    <ul className="navbar-nav">
      <li className="nav-item">
        <NextLink href="/" title="Accueil" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/about-1" title="À propos" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/services-1" title="Services" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/projects-3" title="Projets" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/blog" title="Blog" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/contact-1" title="Contact" className="nav-link" />
      </li>
    </ul>
  );
}
