import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: 'Le nom et l\'email sont requis' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Format d\'email invalide' },
        { status: 400 }
      );
    }

    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
    const backendResponse = await fetch(`${backendUrl}/api/newsletter`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email }),
    });

    const backendData = await backendResponse.json();

    if (!backendResponse.ok) {
      return NextResponse.json(
        { error: backendData.error || 'Erreur lors de l\'abonnement' },
        { status: backendResponse.status }
      );
    }

    return NextResponse.json({
      message: backendData.message || 'Abonnement à la newsletter réussi !',
      subscriber: backendData.data || { name, email }
    });

  } catch (error) {
    console.error('Erreur lors de l\'envoi au backend:', error);
    return NextResponse.json(
      { error: 'Erreur de connexion au serveur. Veuillez réessayer.' },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: 'API Newsletter - Utilisez POST pour vous abonner'
  });
}

