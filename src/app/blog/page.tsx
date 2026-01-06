import { Fragment } from "react";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";
import { BlogCard3 } from "components/reuseable/blog-cards";

async function fetchNews() {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${backendUrl}/api/news?limit=12&published=true`, {
      cache: "no-store",
      next: { revalidate: 0 },
    });
    if (!res.ok) {
      return [];
    }
    const json = await res.json();
    return Array.isArray(json.data) ? json.data : [];
  } catch (error) {
    return [];
  }
}

export default async function Blog() {
  const news = await fetchNews();

  return (
    <Fragment>
      <header className="wrapper bg-soft-primary">
        <Navbar
          search
          navClassName="navbar navbar-expand-lg center-nav navbar-light navbar-bg-light"
        />
      </header>

      <main className="content-wrapper">
        <section className="section-frame overflow-hidden">
          <div className="wrapper bg-soft-primary">
            <div className="container py-12 py-md-16 text-center">
              <div className="row">
                <div className="col-md-7 col-lg-6 col-xl-5 mx-auto">
                  <h1 className="display-1 mb-3">Blog</h1>
                  <p className="lead px-lg-5 px-xxl-8 mb-1">
                    Découvrez nos dernières actualités et articles.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-16">
            <div className="blog grid grid-view">
              <div className="row isotope gx-md-8 gy-8 mb-8">
                {news.length > 0 ? (
                  news.map((blog: any) => {

                    let imageUrl = "/img/photos/b4.jpg";

                    if (blog.image && blog.image.trim() !== '' && !blog.image.includes('/images/blog/')) {

                      if (blog.image.startsWith('http://') || blog.image.startsWith('https://')) {
                        imageUrl = blog.image;
                      }

                      else if (blog.image.startsWith('/img/')) {
                        imageUrl = blog.image;
                      }

                      else if (!blog.image.startsWith('/images/')) {
                        const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
                        imageUrl = `${backendUrl}/uploads/${blog.image}`;
                      }
                    }

                    const category = blog.tags && blog.tags.length > 0 ? blog.tags[0] : (blog.category || "");

                    return (
                      <div key={blog.id} className="col-md-6 col-lg-4">
                        <BlogCard3
                          link={`/blog-2?id=${blog.id}`}
                          category={category}
                          title={blog.title}
                          description={blog.excerpt || blog.description || ""}
                          image={imageUrl}
                        />
                      </div>
                    );
                  })
                ) : (
                  <div className="col-12 text-center">
                    <p className="lead">Aucun article disponible pour le moment.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer8 />
    </Fragment>
  );
}

