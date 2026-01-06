"use client";

import { useState, useEffect } from "react";
import { API_ENDPOINTS, API_BASE_URL } from "config/api";

export interface TeamMember {
  id: number;
  name: string;
  designation: string;
  image: {
    "1x": string;
    "2x": string;
  };
}

export interface TeamMemberExtended {
  id: number;
  name: string;
  image: string;
  designation: string;
  description: string;
  twitterUrl: string;
  facebookUrl: string;
  dribbbleUrl: string;
}

interface BackendTeamMember {
  id: string;
  name: string;
  role: string;
  photo: string | null;
  email?: string | null;
  bio?: string | null;
}

interface BackendTeam {
  id: string;
  teamName: string;
  description?: string;
  members: BackendTeamMember[];
}

interface BackendResponse {
  success: boolean;
  data: BackendTeam[];
  count?: number;
}

export function useTeam() {
  const [teams, setTeams] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_ENDPOINTS.TEAM);

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data: BackendResponse = await response.json();

        if (!data.success || !Array.isArray(data.data)) {
          throw new Error("Format de données invalide");
        }

        const transformedTeams: TeamMember[] = [];
        let idCounter = 1;

        const getPhotoUrl = (photo: string | null, index: number): string => {
          if (photo) {
            if (photo.startsWith('http://') || photo.startsWith('https://')) {
              return photo;
            }

            if (photo.startsWith('/')) {
              return `${API_BASE_URL}${photo}`;
            }

            return `${API_BASE_URL}/uploads/${photo}`;
          }

          const templateImages = [
            '/img/avatars/t1.jpg',
            '/img/avatars/t2.jpg',
            '/img/avatars/t3.jpg',
            '/img/avatars/t4.jpg',
            '/img/avatars/t5.jpg',
          ];
          return templateImages[index % templateImages.length];
        };

        let imageIndex = 0;
        data.data.forEach((team) => {
          team.members.forEach((member) => {
            const photoUrl = getPhotoUrl(member.photo, imageIndex);
            imageIndex++;

            transformedTeams.push({
              id: idCounter++,
              name: member.name,
              designation: member.role,
              image: {
                "1x": photoUrl,
                "2x": photoUrl,
              },
            });
          });
        });

        setTeams(transformedTeams);
      } catch (err) {
        console.error("Erreur lors de la récupération de l'équipe:", err);
        setError(err instanceof Error ? err.message : "Erreur inconnue");

        setTeams([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  return { teams, loading, error };
}

export function useTeamExtended() {
  const [teams, setTeams] = useState<TeamMemberExtended[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_ENDPOINTS.TEAM);

        if (!response.ok) {
          throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data: BackendResponse = await response.json();

        if (!data.success || !Array.isArray(data.data)) {
          throw new Error("Format de données invalide");
        }

        const transformedTeams: TeamMemberExtended[] = [];
        let idCounter = 1;

        const getPhotoUrl = (photo: string | null, index: number): string => {

          if (photo) {
            if (photo.startsWith('http://') || photo.startsWith('https://')) {
              return photo;
            }

            if (photo.startsWith('/')) {
              return `${API_BASE_URL}${photo}`;
            }

            return `${API_BASE_URL}/uploads/${photo}`;
          }

          const templateImages = [
            '/img/avatars/t1.jpg',
            '/img/avatars/t2.jpg',
            '/img/avatars/t3.jpg',
            '/img/avatars/t4.jpg',
            '/img/avatars/t5.jpg',
          ];
          return templateImages[index % templateImages.length];
        };

        let imageIndex = 0;
        data.data.forEach((team) => {
          team.members.forEach((member) => {
            const photoUrl = getPhotoUrl(member.photo, imageIndex);
            imageIndex++;

            transformedTeams.push({
              id: idCounter++,
              name: member.name,
              image: photoUrl,
              designation: member.role,
              description: member.bio || 'Fermentum massa justo sit amet risus morbi leo.',
              twitterUrl: 'https://twitter.com',
              facebookUrl: 'https://facebook.com',
              dribbbleUrl: 'https://dribbble.com',
            });
          });
        });

        setTeams(transformedTeams);
      } catch (err) {
        console.error("Erreur lors de la récupération de l'équipe:", err);
        setError(err instanceof Error ? err.message : "Erreur inconnue");
        setTeams([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeams();
  }, []);

  return { teams, loading, error };
}

