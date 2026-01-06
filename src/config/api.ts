

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

export const API_ENDPOINTS = {
  TEAM: `${API_BASE_URL}/api/team`,
  HOMEPAGE_HIGHLIGHT: `${API_BASE_URL}/api/homepage-highlight`,
  PROJECTS: `${API_BASE_URL}/api/projects`,
  PROJECT_ALT: `${API_BASE_URL}/api/project-alt`,
  INTERNAL_EVENT: `${API_BASE_URL}/api/internal-event`,
} as const;

export const checkBackendHealth = async (): Promise<boolean> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/team`, {
      method: 'HEAD',
      signal: AbortSignal.timeout(2000),
    });
    return response.ok;
  } catch {
    return false;
  }
};

