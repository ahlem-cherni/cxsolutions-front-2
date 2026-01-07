"use client";

import Carousel from "components/reuseable/Carousel";
import NextLink from "components/reuseable/links/NextLink";
import { TeamCard2 } from "components/reuseable/team-cards";

import carouselBreakpoints from "utils/carouselBreakpoints";

import teamsFallback from "data/team-list";

import { useTeamExtended } from "hooks/useTeam";

export default function Team2() {
  const { teams, loading, error } = useTeamExtended();

  const displayTeams = teams.length > 0 ? teams : teamsFallback;
  const usingFallback = !loading && teams.length === 0 && error;

  return (
    <div className="row gx-lg-8 gx-xl-12 gy-10 mb-16 mb-md-17 mb-xl-20 align-items-center">
      <div className="col-lg-4">
        <h2 className="fs-15 text-uppercase text-muted mb-3">Rencontrez l'équipe</h2>
        <h3 className="display-5 mb-5">
          Économisez votre temps et votre argent en choisissant notre équipe professionnelle.
        </h3>
        <p>
          Notre équipe expérimentée est prête à vous accompagner dans tous vos projets. Nous mettons notre expertise à votre service pour garantir des résultats de qualité.
        </p>

        <NextLink title="Voir tous les membres" href="/a-propos" className="btn btn-primary rounded-pill mt-3" />
      </div>

      <div className="col-lg-8">
        {loading && (
          <div className="text-center mb-6">
            <p className="text-muted">Chargement de l'équipe...</p>
          </div>
        )}

        {!loading && displayTeams.length > 0 && (
          <div className="swiper-container text-center mb-6">
            <Carousel grabCursor navigation={false} breakpoints={carouselBreakpoints}>
              {displayTeams.map((team) => (
                <TeamCard2 key={team.id} {...team} />
              ))}
            </Carousel>
          </div>
        )}

        {usingFallback && (
          <div className="text-center mb-2">
            <small className="text-muted">
              (Affichage des données par défaut - Backend non disponible)
            </small>
          </div>
        )}
      </div>
    </div>
  );
}
