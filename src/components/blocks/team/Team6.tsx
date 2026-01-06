"use client";

import { Fragment } from "react";
import { TeamCard3 } from "components/reuseable/team-cards";
import { useTeam } from "hooks/useTeam";

import { teams as fallbackTeams } from "data/demo-11";

export default function Team6() {
  const { teams, loading, error } = useTeam();

  const displayTeams = teams.length > 0 ? teams : fallbackTeams;

  return (
    <Fragment>
      <div className="row mb-3">
        <div className="col-md-10 col-lg-12 col-xl-10 col-xxl-9 mx-auto text-center">
          <h2 className="fs-15 text-uppercase text-primary mb-3">Our Team</h2>
          <h3 className="display-4 mb-7 px-lg-19 px-xl-18">
            Think unique and be innovative. Make a difference with Codex.
          </h3>
        </div>
      </div>

      {loading && (
        <div className="row">
          <div className="col-12 text-center">
            <p className="text-muted">Chargement de l'équipe...</p>
          </div>
        </div>
      )}

      {error && !loading && (
        <div className="row">
          <div className="col-12 text-center">
            <p className="text-danger">Erreur lors du chargement: {error}</p>
          </div>
        </div>
      )}

      {!loading && (
        <div className="row grid-view gx-md-8 gx-xl-10 gy-8 gy-lg-0 mb-md-20">
          {displayTeams.map((item) => (
            <div className="col-md-6 col-lg-3" key={item.id}>
              <TeamCard3 {...item} />
            </div>
          ))}
        </div>
      )}
    </Fragment>
  );
}
