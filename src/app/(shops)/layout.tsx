import { Fragment, PropsWithChildren } from "react";

import Navbar from "components/blocks/navbar/navbar-1";
import { Footer8 } from "components/blocks/footer";
import ShopService from "components/common/ShopService";

export default function ShopLayout({ children }: PropsWithChildren) {
  return (
    <Fragment>
      <header className="wrapper bg-light">
        <Navbar cart search navClassName="navbar navbar-expand-lg center-nav navbar-light navbar-bg-light" />
      </header>

      <main className="content-wrapper">
        {children}

        <ShopService />
      </main>

      <Footer8 />
    </Fragment>
  );
}
