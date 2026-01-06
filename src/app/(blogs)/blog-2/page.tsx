import { Fragment } from "react";
import { notFound } from "next/navigation";

import Navbar from "components/blocks/navbar/navbar-1";
import { Footer8 } from "components/blocks/footer";
import BlogSidebar from "components/reuseable/BlogSidebar";
import NextLink from "components/reuseable/links/NextLink";
import { BlogCard2, BlogCard3 } from "components/reuseable/blog-cards";
import Image from "next/image";
import Pagination from "components/reuseable/Pagination";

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

async function fetchArticle(id: string) {
  const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  try {
    const res = await fetch(`${backendUrl}/api/news/${id}`, {
      cache: "no-store",
      next: { revalidate: 0 },
    });
    if (!res.ok) {
      return null;
    }
    const json = await res.json();
    return json.success && json.data ? json.data : null;
  } catch (error) {
    return null;
  }
}

export default async function BlogTwo({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const params = await searchParams;
  const articleId = params?.id;

  if (articleId) {
    const article = await fetchArticle(articleId);

    if (!article) {
      notFound();
    }

    let imageUrl = "/img/photos/b4.jpg";

    if (article.image && article.image.trim() !== '' && !article.image.includes('/images/blog/')) {
      if (article.image.startsWith('http://') || article.image.startsWith('https://')) {
        imageUrl = article.image;
      } else if (article.image.startsWith('/img/')) {
        imageUrl = article.image;
      } else if (!article.image.startsWith('/images/')) {
        const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
        imageUrl = `${backendUrl}/uploads/${article.image}`;
      }
    }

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
                    <h1 className="display-1 mb-3">Actualités</h1>
                    <p className="lead px-lg-5 px-xxl-8 mb-1">
                      Détails de l'article
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="wrapper bg-light">
            <div className="container py-14 py-md-16">
              <div className="row gx-lg-8 gx-xl-12">
                <div className="col-lg-8 mx-auto">
                  <article className="card">
                    <figure className="card-img-top">
                      <Image
                        src={imageUrl}
                        alt={article.title}
                        width={960}
                        height={600}
                        className="w-100 h-auto"
                      />
                    </figure>

                    <div className="card-body">
                      <div className="classic-view">
                        <div className="post-content">
                          {article.tags && article.tags.length > 0 && (
                            <div className="post-category text-line mb-3">
                              <a href="#" className="hover" rel="category">
                                {article.tags[0]}
                              </a>
                            </div>
                          )}

                          <h2 className="h1 mb-4">{article.title}</h2>

                          {article.author && (
                            <div className="post-meta mb-5">
                              <span className="post-date">
                                <i className="uil uil-calendar-alt" />
                                {article.publishDate || new Date(article.createdAt).toLocaleDateString('fr-FR')}
                              </span>
                              {article.author.name && (
                                <span className="post-author">
                                  <i className="uil uil-user" />
                                  {article.author.name}
                                </span>
                              )}
                            </div>
                          )}

                          <div className="post-content">
                            <p className="lead">
                              {article.paragraph || article.body || article.description || "Aucun contenu disponible."}
                            </p>
                          </div>

                          <div className="mt-8">
                            <NextLink
                              href="/blog-2"
                              title="Retour aux actualités"
                              className="btn btn-primary rounded-pill"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer8 />
      </Fragment>
    );
  }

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
                  <h1 className="display-1 mb-3">Actualités</h1>
                  <p className="lead px-lg-5 px-xxl-8 mb-1">
                    Bienvenue dans notre journal. Ici vous pouvez trouver les dernières actualités et articles de l'entreprise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="wrapper bg-light">
          <div className="container py-14 py-md-16">
            <div className="row gx-lg-8 gx-xl-12">
              <div className="col-lg-8">
                <div className="blog classic-view">
                  {news.length > 0 ? (
                    news.slice(0, 3).map((article: any, index: number) => {

                      let imageUrl = "/img/photos/b4.jpg";

                      if (article.image && article.image.trim() !== '' && !article.image.includes('/images/blog/')) {
                        if (article.image.startsWith('http://') || article.image.startsWith('https://')) {
                          imageUrl = article.image;
                        } else if (article.image.startsWith('/img/')) {
                          imageUrl = article.image;
                        } else if (!article.image.startsWith('/images/')) {
                          const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
                          imageUrl = `${backendUrl}/uploads/${article.image}`;
                        }
                      }

                      const category = article.tags && article.tags.length > 0 ? article.tags[0] : "";

                      return (
                        <BlogCard2
                          key={article.id}
                          link={`/blog-2?id=${article.id}`}
                          category={category}
                          title={article.title}
                          description={article.paragraph || article.description || ""}
                          cardTop={
                            <figure className="card-img-top overlay overlay-1 hover-scale">
                              <a className="link-dark" href={`/blog-2?id=${article.id}`}>
                                <Image
                                  alt={article.title}
                                  width={960}
                                  height={600}
                                  src={imageUrl}
                                  className="w-100 h-auto"
                                />
                                <span className="bg" />
                              </a>
                              <figcaption>
                                <h5 className="from-top mb-0">Lire la suite</h5>
                              </figcaption>
                            </figure>
                          }
                        />
                      );
                    })
                  ) : (
                    <div className="text-center py-10">
                      <p className="lead">Aucun article disponible pour le moment.</p>
                    </div>
                  )}
                </div>

                {news.length > 3 && (
                  <div className="blog grid grid-view mt-10">
                    <div className="row isotope gx-md-8 gy-8 mb-8">
                      {news.slice(3).map((article: any) => {

                        let imageUrl = "/img/photos/b4.jpg";

                        if (article.image && article.image.trim() !== '' && !article.image.includes('/images/blog/')) {
                          if (article.image.startsWith('http://') || article.image.startsWith('https://')) {
                            imageUrl = article.image;
                          } else if (article.image.startsWith('/img/')) {
                            imageUrl = article.image;
                          } else if (!article.image.startsWith('/images/')) {
                            const backendUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
                            imageUrl = `${backendUrl}/uploads/${article.image}`;
                          }
                        }

                        const category = article.tags && article.tags.length > 0 ? article.tags[0] : "";

                        return (
                          <div key={article.id} className="col-md-6 col-lg-4">
                            <BlogCard3
                              link={`/blog-2?id=${article.id}`}
                              category={category}
                              title={article.title}
                              description={article.paragraph || article.description || ""}
                              image={imageUrl}
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <Pagination className="justify-content-start" />
              </div>

              <aside className="col-lg-4 sidebar mt-8 mt-lg-6">
                <BlogSidebar />
              </aside>
            </div>
          </div>
        </section>
      </main>

      <Footer8 />
    </Fragment>
  );
}
