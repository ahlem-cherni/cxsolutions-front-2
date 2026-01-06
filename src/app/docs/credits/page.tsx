import DocLayout from "components/layouts/DocLayout";

const quickAccess = [
  { title: "JS", url: "snippet-1" },
  { title: "Images", url: "snippet-2" },
  { title: "Icons", url: "snippet-3" },
  { title: "Illustrations", url: "snippet-4" },
  { title: "Fonts", url: "snippet-5" }
];

export default function Credits() {
  return (
    <DocLayout
      pageTitle="Credits"
      quickAccessLinks={quickAccess}
      description="List of source links of JS, images, icons and illustrations used in Sandbox.">
      <section id="snippet-1" className="wrapper pt-16">
        <h2 className="mb-5">JS</h2>
        <div className="card">
          <div className="card-body">
            <table className="table">
              <thead className="text-navy">
                <tr>
                  <th scope="col" className="col-3">
                    Plugin Name
                  </th>
                  <th scope="col">Description</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Bootstrap
                    </a>
                  </td>
                  <td>The most popular HTML, CSS, and JS library in the world.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      scrollCue.js
                    </a>
                  </td>
                  <td>Show elements by scrolling.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Swiper
                    </a>
                  </td>
                  <td>The most modern mobile touch slider.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      iTooltip
                    </a>
                  </td>
                  <td>Transform native tooltip’s into customizable overlays.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Plyr React
                    </a>
                  </td>
                  <td>A simple, accessible and customisable media player.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      GLightbox
                    </a>
                  </td>
                  <td>A touchable pure Javascript lightbox with mobile and video support.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Isotope
                    </a>
                  </td>
                  <td>Filter & sort magical layouts.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      React CountUp
                    </a>
                  </td>
                  <td>Count up to a targeted number when the number becomes visible.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Progressbar.js
                    </a>
                  </td>
                  <td>Responsive and slick progress bars with animated SVG paths.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      clipboard.js
                    </a>
                  </td>
                  <td>A modern approach to copy text to clipboard.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      React Syntax Highlighter
                    </a>
                  </td>
                  <td>Lightweight, extensible syntax highlighter.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      TypewriterJS v2
                    </a>
                  </td>
                  <td>The typing effect with a pure HTML interface.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      React Scroll
                    </a>
                  </td>
                  <td>Smooth Scroll behavior polyfill.</td>
                </tr>

                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Day.js
                    </a>
                  </td>
                  <td>Format the date and times</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="snippet-2" className="wrapper pt-16">
        <h2 className="mb-5">Images</h2>
        <div className="card">
          <div className="card-body">
            <h3>Pexels</h3>
            <p className="mb-5">
              To reach the collection of all images/videos from Pexels used in Sandbox, click{" "}
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                here
              </a>
              .
            </p>
            <div className="row gy-6 mb-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/pex1.jpg" srcSet="/img/docs/pex1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/pex2.jpg" srcSet="/img/docs/pex2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/pex3.jpg" srcSet="/img/docs/pex3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <hr className="mt-11 mb-10" />
            <h3>Rawpixel</h3>
            <p className="mb-5">
              To reach the collection of all images from Rawpixel used in Sandbox, click{" "}
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                here
              </a>
              .
            </p>
            <div className="row gy-6 mb-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/raw1.jpg" srcSet="/img/docs/raw1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/raw2.jpg" srcSet="/img/docs/raw2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/raw3.jpg" srcSet="/img/docs/raw3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <hr className="mt-11 mb-10" />
            <h3>Unsplash</h3>
            <p className="mb-5">
              To reach the collection of all images from Unsplash used in Sandbox, click{" "}
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                here
              </a>
              .
            </p>
            <div className="row gy-6 mb-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/un1.jpg" srcSet="/img/docs/un1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/un2.jpg" srcSet="/img/docs/un2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/un3.jpg" srcSet="/img/docs/un3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <hr className="mt-11 mb-10" />
            <h3>Freepik</h3>
            <p className="mb-5">
              To reach the Freepik collection first make sure you are logged into Freepik, then click{" "}
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                here
              </a>
              .
            </p>
            <div className="row gy-6 mb-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/fre1.jpg" srcSet="/img/docs/fre1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/fre2.jpg" srcSet="/img/docs/fre2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/fre3.jpg" srcSet="/img/docs/fre3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <hr className="mt-11 mb-10" />
            <h3 className="mb-5">Pixeden</h3>
            <div className="row gy-6 mb-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/pix1.jpg" srcSet="/img/docs/pix1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/pix2.jpg" srcSet="/img/docs/pix2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/pix3.jpg" srcSet="/img/docs/pix3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <p className="mb-0">
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                se3.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                se4.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd1.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd2.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd3.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd4.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd5.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd6.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pp1.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pp7.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pp8.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pp9.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                se1.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                se2.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                rp1.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                rp2.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                rp3.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd7.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd8.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd9.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd10.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd11.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                pd12.jpg
              </a>
            </p>
            <hr className="mt-11 mb-10" />
            <h3 className="mb-5">Icons8</h3>
            <div className="row gy-6 mb-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/ico1.jpg" srcSet="/img/docs/ico1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/ico2.jpg" srcSet="/img/docs/ico2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/ico3.jpg" srcSet="/img/docs/ico3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <p className="mb-0">
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs1.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs2.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs3.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs4.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs5.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs6.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs7.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs8.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs9.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs10.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs11.jpg
              </a>
              <a
                href="https://example.com"
                className="external"
                target="_blank"
                rel="noreferrer">
                cs12.jpg
              </a>
            </p>
            <hr className="mt-11 mb-10" />
            <h3 className="mb-5">Mockups</h3>
            <div className="row gy-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo1.jpg" srcSet="/img/docs/mo1@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo2.jpg" srcSet="/img/docs/mo2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo3.jpg" srcSet="/img/docs/mo3@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo4.jpg" srcSet="/img/docs/mo4@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo5.jpg" srcSet="/img/docs/mo5@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo6.jpg" srcSet="/img/docs/mo6@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/mo7.jpg" srcSet="/img/docs/mo7@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>

            <hr className="mt-11 mb-10" />
            <h3 className="mb-5">UI Graphics</h3>
            <div className="row gy-6">
              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/oth.jpg" srcSet="/img/docs/oth@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>

              <div className="item col-md-6 col-lg-4">
                <figure className="lift rounded">
                  <a
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer">
                    <img src="/img/docs/oth2.jpg" srcSet="/img/docs/oth2@2x.jpg 2x" alt="" />
                  </a>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="snippet-3" className="wrapper pt-16">
        <h2 className="mb-3">Icons</h2>
        <p className="lead mb-8">
          To reach the collections of icons used in Sandbox, go to pages{" "}
          <a href="../docs/styleguide/icons-svg.html" className="internal">
            SVG Icons
          </a>{" "}
          and{" "}
          <a href="../docs/styleguide/icons-font.html" className="internal">
            Font Icons
          </a>
        </p>
        <div className="card">
          <div className="card-body">
            <table className="table">
              <thead className="text-navy">
                <tr>
                  <th scope="col" className="col-3">
                    Source Name
                  </th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0 text-nowrap"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Font Icons
                    </a>
                  </td>
                  <td>Web’s new favorite icon library, Unicons.</td>
                </tr>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0 text-nowrap"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      SVG Lineal
                    </a>
                  </td>
                  <td>Monochrome icons from Freepik.</td>
                </tr>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0 text-nowrap"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      SVG Solid
                    </a>
                  </td>
                  <td>Tritone icons from Freepik.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="snippet-4" className="wrapper pt-16">
        <h2 className="mb-3">Illustrations</h2>
        <p className="lead mb-8">
          To reach the collections of illustrations used in Sandbox, click{" "}
          <a href="#" className="internal">
            here
          </a>
        </p>

        <div className="card">
          <div className="card-body">
            <table className="table">
              <thead className="text-navy">
                <tr>
                  <th scope="col" className="col-3">
                    Source Name
                  </th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Freepik
                    </a>
                  </td>
                  <td>Graphic resources for everyone.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="snippet-5" className="wrapper py-16">
        <h2 className="mb-5">Fonts</h2>
        <div className="card">
          <div className="card-body">
            <table className="table">
              <thead className="text-navy">
                <tr>
                  <th scope="col" className="col-3">
                    Source Name
                  </th>
                  <th scope="col">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Manrope
                    </a>
                  </td>
                  <td>Open-source modern font family, designed by Mikhail Sharanda.</td>
                </tr>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Thicccboi
                    </a>
                  </td>
                  <td>A free and open source font by Wonder Unit.</td>
                </tr>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      DM Serif
                    </a>
                  </td>
                  <td>A high-contrast transitional face, designed by Frank Grießhammer.</td>
                </tr>
                <tr>
                  <td>
                    <a
                      className="external bg-pale-primary my-0"
                      href="https://example.com"
                      target="_blank"
                      rel="noreferrer">
                      Urbanist
                    </a>
                  </td>
                  <td>A low-contrast, geometric sans-serif inspired by Modernist typography.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </DocLayout>
  );
}
