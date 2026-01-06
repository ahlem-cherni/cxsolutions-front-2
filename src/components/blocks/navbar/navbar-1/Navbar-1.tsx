"use client";

import { Fragment, memo, useRef } from "react";
import clsx from "clsx";
import useSticky from "hooks/useSticky";
import useNestedDropdown from "hooks/useNestedDropdown";
import NextLink from "components/reuseable/links/NextLink";
import SocialLinks from "components/reuseable/SocialLinks";
import Info from "../components/Info";
import Search from "../components/search";
import Signin from "../components/signin";
import Signup from "../components/signup";
import MiniCart from "../components/mini-cart";
import HeaderRight from "../components/header-right";
import FancyHeader from "../components/fancy-header";

interface NavbarProps {
  info?: boolean;
  cart?: boolean;
  fancy?: boolean;
  logoAlt?: string;
  search?: boolean;
  social?: boolean;
  language?: boolean;
  stickyBox?: boolean;
  navClassName?: string;
  navOtherClass?: string;
}

export default function NavbarOne({
  cart = false,
  info = false,
  fancy = false,
  social = false,
  search = false,
  language = false,
  stickyBox = true,
  logoAlt = "codex-logo",
  navOtherClass = "navbar-other w-100 d-flex ms-auto",
  navClassName = "navbar navbar-expand-lg center-nav transparent navbar-light"
}: NavbarProps) {
  useNestedDropdown();
  const sticky = useSticky(350);
  const navbarRef = useRef<HTMLElement | null>(null);

  const logo = sticky && logoAlt !== "startup" && logoAlt !== "codex-logo" ? "codex-logo" : logoAlt;

  const headerContent = (
    <Fragment>
      <div className="navbar-brand w-100">
        <NextLink
          href="/"
          title={
            <img
              alt="logo"
              src={`/img/${logo}.png`}
              srcSet={`/img/${logo}@2x.png 2x`}
              style={{ maxWidth: '220px', maxHeight: '75px', width: 'auto', height: 'auto' }}
            />
          }
        />
      </div>

      <div id="offcanvas-nav" data-bs-scroll="true" className="navbar-collapse offcanvas offcanvas-nav offcanvas-start">
        <div className="offcanvas-header d-lg-none">
          <h3 className="text-white fs-30 mb-0">Codex</h3>
          <button
            type="button"
            aria-label="Close"
            data-bs-dismiss="offcanvas"
            className="btn-close btn-close-white ms-auto"
          />
        </div>

        <div className="offcanvas-body ms-lg-auto d-flex flex-column h-100">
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

          <div className="offcanvas-footer d-lg-none">
            <div>
              <NextLink title="info@email.com" className="link-inverse" href="mailto:first.last@email.com" />
              <br />
              <NextLink href="tel:0123456789" title="00 (123) 456 78 90" />
              <br />
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>

      <HeaderRight
        cart={cart}
        info={info}
        search={search}
        social={social}
        language={language}
        navOtherClass={navOtherClass}
      />
    </Fragment>
  );

  const navbarClassName = clsx(sticky ? navClassName.replace("navbar-dark", "navbar-light") : navClassName, {
    "navbar-clone fixed navbar-stick": sticky
  });

  return (
    <Fragment>
      {stickyBox && <div style={{ paddingTop: sticky ? navbarRef.current?.clientHeight : 0 }} />}

      <nav ref={navbarRef} className={navbarClassName}>
        {fancy ? (
          <FancyHeader>{headerContent}</FancyHeader>
        ) : (
          <div className="container flex-lg-row flex-nowrap align-items-center">{headerContent}</div>
        )}
      </nav>

      <Signin />
      <Signup />
      {info && <Info />}
      {search && <Search />}
      {cart && <MiniCart />}
    </Fragment>
  );
}
