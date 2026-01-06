"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [newsletterData, setNewsletterData] = useState({
    name: "",
    email: ""
  });
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<{
    type: 'success' | 'error' | null;
    message: string;
  }>({ type: null, message: '' });

  const handleNewsletterInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewsletterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubscribing(true);
    setSubscribeStatus({ type: null, message: '' });

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newsletterData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubscribeStatus({
          type: 'success',
          message: data.message || 'Merci ! Vous êtes maintenant abonné à notre newsletter.'
        });

        setNewsletterData({
          name: "",
          email: ""
        });

        setTimeout(() => {
          setSubscribeStatus({ type: null, message: '' });
        }, 5000);
      } else {
        setSubscribeStatus({
          type: 'error',
          message: data.error || 'Une erreur est survenue lors de l\'abonnement. Veuillez réessayer.'
        });
      }
    } catch (error) {
      setSubscribeStatus({
        type: 'error',
        message: 'Erreur de connexion. Veuillez réessayer.'
      });
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <div className="newsletter-wrapper">
      {subscribeStatus.type && (
        <div className={`mb-4 p-3 rounded ${
          subscribeStatus.type === 'success'
            ? 'bg-success text-white'
            : 'bg-danger text-white'
        }`}>
          {subscribeStatus.message}
        </div>
      )}

      <form onSubmit={handleNewsletterSubmit}>
        <div className="mb-3">
          <input
            type="text"
            name="name"
            value={newsletterData.name}
            onChange={handleNewsletterInputChange}
            placeholder="Votre nom"
            className="form-control mb-2"
            required
          />
        </div>

        <div className="mc-field-group input-group form-floating mb-3">
          <input
            type="email"
            name="email"
            value={newsletterData.email}
            onChange={handleNewsletterInputChange}
            placeholder="Votre email professionnel"
            className="form-control"
            id="newsletter-email"
            required
          />
          <label htmlFor="newsletter-email">Adresse email</label>
          <button
            type="submit"
            disabled={isSubscribing}
            className={`btn btn-primary ${isSubscribing ? 'opacity-50' : ''}`}
          >
            {isSubscribing ? 'Abonnement...' : 'S\'abonner'}
          </button>
        </div>

        <p className="text-muted small mb-0">
          Aucun spam garanti. Vos données sont protégées et confidentielles.
        </p>
      </form>
    </div>
  );
}

