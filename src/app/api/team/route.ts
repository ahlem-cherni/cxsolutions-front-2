import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const teamName = searchParams.get("teamName") || undefined;
    const includeMembers = searchParams.get("includeMembers") || "true";

    const params = new URLSearchParams();
    if (teamName) params.append("teamName", teamName);
    params.append("includeMembers", includeMembers);

    const backendUrl = `${BACKEND_URL}/api/team?${params.toString()}`;

    const response = await fetch(backendUrl, {
      cache: "no-store",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          success: false,
          error: "Erreur lors de la récupération de l'équipe",
          details: `Backend returned ${response.status}: ${response.statusText}`,
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Erreur proxy team:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Erreur lors de la récupération de l'équipe",
        details: error instanceof Error ? error.message : "Erreur inconnue",
      },
      { status: 500 }
    );
  }
}

