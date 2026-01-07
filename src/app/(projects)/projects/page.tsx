"use client";

import Link from "next/link";
import Image from "next/image";
import { Fragment, useState, useEffect } from "react";

import { Footer8 } from "components/blocks/footer";
import Navbar from "components/blocks/navbar/navbar-1";
import NextLink from "components/reuseable/links/NextLink";
import { API_ENDPOINTS, API_BASE_URL } from "config/api";

export default function ProjectsThree() {
  const [projects, setProjects] = useState<any[]>([]);
  const [projectAlts, setProjectAlts] = useState<any[]>([]);
  const [internalEvents, setInternalEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllData() {
      try {
        const [projectsRes, projectAltsRes, eventsRes] = await Promise.all([
          fetch(API_ENDPOINTS.PROJECTS, { cache: "no-store" }),
          fetch(API_ENDPOINTS.PROJECT_ALT, { cache: "no-store" }),
          fetch(API_ENDPOINTS.INTERNAL_EVENT, { cache: "no-store" }),
        ]);

        if (projectsRes.ok) {
          const json = await projectsRes.json();
          if (json.success && json.data) {
            setProjects(json.data);
          }
        }

        if (projectAltsRes.ok) {
          const json = await projectAltsRes.json();
          if (json.success && json.data) {
            setProjectAlts(json.data);
          }
        }

        if (eventsRes.ok) {
          const json = await eventsRes.json();
          if (json.success && json.data) {
            setInternalEvents(json.data);
          }
        }
      } catch (error) {
        console.error("Erreur lors de la récupération des données:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchAllData();
  }, []);

  const getImageUrl = (image: string | null | undefined): string => {
    if (!image) {
      return "/img/photos/cs16.jpg";
    }
    if (image.startsWith('http://') || image.startsWith('https://')) {
      return image;
    }
    if (image.startsWith('/')) {
      return `${API_BASE_URL}${image}`;
    }
    return `${API_BASE_URL}/uploads/${image}`;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Fragment>
      <header className="wrapper bg-light">
        <Navbar
          language
        />
      </header>

      <main className="content-wrapper">
        <section className="wrapper bg-light">
          <div className="container pt-10 pt-md-14">
            <div className="row">
              <div className="col-lg-10 col-xxl-8">
                <h1 className="display-1 mb-0">Découvrez nos projets et événements</h1>
                <p className="lead fs-lg mb-0 mt-3">
                  Explorez notre portfolio de projets innovants, nos collaborations et nos événements internes.
                </p>
              </div>
            </div>
          </div>
        </section>

        {projects.length > 0 && (
          <section className="wrapper bg-light">
            <div className="container py-14 py-md-16">
              <div className="row mb-10">
                <div className="col-lg-10 col-xl-8 col-xxl-7 mx-auto text-center">
                  <h2 className="fs-15 text-uppercase text-muted mb-3">Nos Projets</h2>
                  <h3 className="display-4 mb-0">Projets Réalisés</h3>
                </div>
              </div>

              <div className="row gx-md-8 gy-8 gy-md-10">
                {projects.map((project) => {
                  const imageUrl = getImageUrl(project.image);
                  const link = project.link || "#";

                  return (
                    <div className="col-md-6 col-lg-4" key={project.id}>
                      <div className="card shadow-lg lift h-100">
                        {project.image && (
                          <figure className="card-img-top overlay overlay-1 hover-scale rounded-top">
                            <Link href={link}>
                              <Image
                                alt={project.title}
                                src={imageUrl}
                                width={600}
                                height={400}
                                className="w-100 h-auto"
                              />
                              <span className="bg" />
                            </Link>
                            <figcaption>
                              <h5 className="from-top mb-0">Voir le projet</h5>
                            </figcaption>
                          </figure>
                        )}
                        <div className="card-body p-6">
                          {project.timeline && (
                            <div className="post-category text-line mb-2 text-purple">
                              {project.timeline}
                            </div>
                          )}
                          <h3 className="post-title h4">{project.title}</h3>
                          {project.description && (
                            <p className="text-muted mb-0">{project.description}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {projectAlts.length > 0 && (
          <section className="wrapper bg-gray">
            <div className="container py-14 py-md-16">
              <div className="row mb-10">
                <div className="col-lg-10 col-xl-8 col-xxl-7 mx-auto text-center">
                  <h2 className="fs-15 text-uppercase text-muted mb-3">Collaborations</h2>
                  <h3 className="display-4 mb-0">Projets Alternatifs</h3>
                </div>
              </div>

              <div className="row gx-md-8 gy-8 gy-md-10">
                {projectAlts.map((projectAlt) => {
                  const logoUrl = getImageUrl(projectAlt.logo);
                  const link = projectAlt.website || "#";

                  return (
                    <div className="col-md-6 col-lg-4" key={projectAlt.id}>
                      <div className="card shadow-lg lift h-100 text-center">
                        <div className="card-body p-6">
                          {projectAlt.logo && (
                            <div className="mb-4">
                              <Link href={link}>
                                <Image
                                  alt={projectAlt.name}
                                  src={logoUrl}
                                  width={200}
                                  height={200}
                                  className="img-fluid"
                                  style={{ maxHeight: '150px', objectFit: 'contain' }}
                                />
                              </Link>
                            </div>
                          )}
                          {projectAlt.type && (
                            <div className="post-category text-line mb-2 text-leaf">
                              {projectAlt.type}
                            </div>
                          )}
                          <h3 className="post-title h4">{projectAlt.name}</h3>
                          {projectAlt.description && (
                            <p className="text-muted mb-4">{projectAlt.description}</p>
                          )}
                          {projectAlt.website && (
                            <NextLink
                              href={link}
                              title="Visiter le site"
                              className="btn btn-sm btn-soft-primary rounded-pill"
                              target="_blank"
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {internalEvents.length > 0 && (
          <section className="wrapper bg-light">
            <div className="container py-14 py-md-16">
              <div className="row mb-10">
                <div className="col-lg-10 col-xl-8 col-xxl-7 mx-auto text-center">
                  <h2 className="fs-15 text-uppercase text-muted mb-3">Événements</h2>
                  <h3 className="display-4 mb-0">Événements Internes</h3>
                </div>
              </div>

              <div className="row gx-md-8 gy-8 gy-md-10">
                {internalEvents.map((event) => (
                  <div className="col-md-6 col-lg-4" key={event.id}>
                    <div className="card shadow-lg lift h-100">
                      <div className="card-body p-6">
                        <div className="post-category text-line mb-2 text-violet">
                          Événement Interne
                        </div>
                        <h3 className="post-title h4">{event.name}</h3>
                        {event.description && (
                          <p className="text-muted mb-4">{event.description}</p>
                        )}
                        {event.dateTime && (
                          <div className="d-flex align-items-center mb-3">
                            <i className="uil uil-calendar-alt text-primary me-2"></i>
                            <span className="text-muted">{formatDate(event.dateTime)}</span>
                          </div>
                        )}
                        {event.pricingOptions && event.pricingOptions.length > 0 && (
                          <div className="mb-3">
                            <h6 className="mb-2">Options de tarification :</h6>
                            <ul className="list-unstyled">
                              {event.pricingOptions.map((option: string, index: number) => (
                                <li key={index} className="text-muted">
                                  <i className="uil uil-check-circle text-success me-2"></i>
                                  {option}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {!loading && projects.length === 0 && projectAlts.length === 0 && internalEvents.length === 0 && (
          <section className="wrapper bg-light">
            <div className="container py-14 py-md-16">
              <div className="row">
                <div className="col-12 text-center">
                  <p className="lead">Aucun projet ou événement disponible pour le moment.</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {loading && (
          <section className="wrapper bg-light">
            <div className="container py-14 py-md-16">
              <div className="row">
                <div className="col-12 text-center">
                  <p className="lead">Chargement des projets...</p>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer8 />
    </Fragment>
  );
}
