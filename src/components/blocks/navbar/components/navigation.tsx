import NextLink from "components/reuseable/links/NextLink";

export default function Navigation() {
  return (
    <ul className="navbar-nav">
      <li className="nav-item">
        <NextLink href="/" title="Accueil" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/a-propos" title="À propos" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/services" title="Services" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/projects" title="Projets" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/blog" title="Blog" className="nav-link" />
      </li>

      <li className="nav-item">
        <NextLink href="/contact" title="Contact" className="nav-link" />
      </li>
    </ul>
  );
}
