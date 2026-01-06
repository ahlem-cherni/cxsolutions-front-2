import DocLayout from "components/layouts/DocLayout";

const quickAccess = [
  { title: "Set-1", url: "snippet-1" },
  { title: "Set-2", url: "snippet-2" },
  { title: "Set-3", url: "snippet-3" },
  { title: "Set-4", url: "snippet-4" },
  { title: "Set-5", url: "snippet-5" }
];

export default function Illustrations() {
  return (
    <DocLayout
      pageTitle="Illustrations"
      quickAccessLinks={quickAccess}
      descriptionClass="lead px-xxl-12"
      headingColClass="col-md-9 col-lg-7 col-xl-5 mx-auto"
      description="Below you can find the list of illustrations that come bundled with Sandbox.">
      <section id="snippet-1" className="wrapper pt-16">
        <h2 className="mb-5">Set 1</h2>
        <ul className="glyphs glyphs-svg row gy-6">
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i1.png"
                    srcSet="/img/illustrations/i1@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i1.png" srcset="/img/illustrations/i1@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i2.png"
                    srcSet="/img/illustrations/i2@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i2.png" srcset="/img/illustrations/i2@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i3.png"
                    srcSet="/img/illustrations/i3@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i3.png" srcset="/img/illustrations/i3@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i4.png"
                    srcSet="/img/illustrations/i4@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i4.png" srcset="/img/illustrations/i4@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i5.png"
                    srcSet="/img/illustrations/i5@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i5.png" srcset="/img/illustrations/i5@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i6.png"
                    srcSet="/img/illustrations/i6@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i6.png" srcset="/img/illustrations/i6@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i7.png"
                    srcSet="/img/illustrations/i7@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i7.png" srcset="/img/illustrations/i7@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i8.png"
                    srcSet="/img/illustrations/i8@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i8.png" srcset="/img/illustrations/i8@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <section id="snippet-2" className="wrapper pt-16">
        <h2 className="mb-5">Set 2</h2>
        <ul className="glyphs glyphs-svg row gy-6">
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i9.png"
                    srcSet="/img/illustrations/i9@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i9.png" srcset="/img/illustrations/i9@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i10.png"
                    srcSet="/img/illustrations/i10@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i10.png" srcset="/img/illustrations/i10@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i11.png"
                    srcSet="/img/illustrations/i11@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i11.png" srcset="/img/illustrations/i11@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i12.png"
                    srcSet="/img/illustrations/i12@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i12.png" srcset="/img/illustrations/i12@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i13.png"
                    srcSet="/img/illustrations/i13@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i13.png" srcset="/img/illustrations/i13@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i14.png"
                    srcSet="/img/illustrations/i14@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i14.png" srcset="/img/illustrations/i14@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i15.png"
                    srcSet="/img/illustrations/i15@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i15.png" srcset="/img/illustrations/i15@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i16.png"
                    srcSet="/img/illustrations/i16@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i16.png" srcset="/img/illustrations/i16@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i17.png"
                    srcSet="/img/illustrations/i17@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i17.png" srcset="/img/illustrations/i17@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <section id="snippet-3" className="wrapper pt-16">
        <h2 className="mb-5">Set 3</h2>
        <ul className="glyphs glyphs-svg row gy-6">
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i18.png"
                    srcSet="/img/illustrations/i18@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i18.png" srcset="/img/illustrations/i18@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i19.png"
                    srcSet="/img/illustrations/i19@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i19.png" srcset="/img/illustrations/i19@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i20.png"
                    srcSet="/img/illustrations/i20@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i20.png" srcset="/img/illustrations/i20@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i21.png"
                    srcSet="/img/illustrations/i21@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i21.png" srcset="/img/illustrations/i21@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i22.png"
                    srcSet="/img/illustrations/i22@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i22.png" srcset="/img/illustrations/i22@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i23.png"
                    srcSet="/img/illustrations/i23@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i23.png" srcset="/img/illustrations/i23@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i24.png"
                    srcSet="/img/illustrations/i24@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i24.png" srcset="/img/illustrations/i24@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i25.png"
                    srcSet="/img/illustrations/i25@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i25.png" srcset="/img/illustrations/i25@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i26.png"
                    srcSet="/img/illustrations/i26@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i26.png" srcset="/img/illustrations/i26@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/i27.png"
                    srcSet="/img/illustrations/i27@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/i27.png" srcset="/img/illustrations/i27@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <section id="snippet-4" className="wrapper pt-16">
        <h2 className="mb-5">Set 4</h2>
        <ul className="glyphs glyphs-svg row gy-6">
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/ui1.png"
                    srcSet="/img/illustrations/ui1@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/ui1.png" srcset="/img/illustrations/ui1@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/ui2.png"
                    srcSet="/img/illustrations/ui2@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/ui2.png" srcset="/img/illustrations/ui2@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/ui3.png"
                    srcSet="/img/illustrations/ui3@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/ui3.png" srcset="/img/illustrations/ui3@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/ui4.png"
                    srcSet="/img/illustrations/ui4@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/ui4.png" srcset="/img/illustrations/ui4@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/ui5.png"
                    srcSet="/img/illustrations/ui5@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/ui5.png" srcset="/img/illustrations/ui5@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <section id="snippet-5" className="wrapper py-16">
        <h2 className="mb-5">Set 5</h2>
        <ul className="glyphs glyphs-svg row gy-6">
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d1.png"
                    srcSet="/img/illustrations/3d1@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d1.png" srcset="/img/illustrations/3d1@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d2.png"
                    srcSet="/img/illustrations/3d2@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d2.png" srcset="/img/illustrations/3d2@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d3.png"
                    srcSet="/img/illustrations/3d3@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d3.png" srcset="/img/illustrations/3d3@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d4.png"
                    srcSet="/img/illustrations/3d4@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d4.png" srcset="/img/illustrations/3d4@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d5.png"
                    srcSet="/img/illustrations/3d5@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d5.png" srcset="/img/illustrations/3d5@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d6.png"
                    srcSet="/img/illustrations/3d6@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d6.png" srcset="/img/illustrations/3d6@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d7.png"
                    srcSet="/img/illustrations/3d7@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d7.png" srcset="/img/illustrations/3d7@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d8.png"
                    srcSet="/img/illustrations/3d8@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d8.png" srcset="/img/illustrations/3d8@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d9.png"
                    srcSet="/img/illustrations/3d9@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d9.png" srcset="/img/illustrations/3d9@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d10.png"
                    srcSet="/img/illustrations/3d10@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d10.png" srcset="/img/illustrations/3d10@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d11.png"
                    srcSet="/img/illustrations/3d11@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d11.png" srcset="/img/illustrations/3d11@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
          <li className="col-6 text-center">
            <div className="card h-100">
              <div className="card-body p-10 pb-6">
                <figure>
                  <img
                    className="img-fluid"
                    src="/img/illustrations/3d12.png"
                    srcSet="/img/illustrations/3d12@2x.png 2x"
                    alt=""
                  />
                </figure>
                <a
                  href="https://example.com"
                  className="external mt-6"
                  target="_blank"
                  rel="noreferrer">
                  Resource
                </a>
              </div>
              <div className="card-footer position-relative">
                <a
                  className="stretched-link link-body btn-copy-icon"
                  data-clipboard-text='&lt;img className="img-fluid" src="/img/illustrations/3d12.png" srcset="/img/illustrations/3d12@2x.png 2x" alt="" /&gt;'>
                  Copy
                </a>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </DocLayout>
  );
}
