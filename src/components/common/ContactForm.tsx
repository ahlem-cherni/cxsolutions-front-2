"use client";

import type React from "react";
import { useRef, useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

type Status = {
  type: "success" | "error" | null;
  message: string;
};

type ContactErrors = {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  phone?: string;
  recaptcha?: string;
};

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>({ type: null, message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHA>(null);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
  const phoneRegex = /^[+\d][\d\s().-]{6,}$/;

  const validateForm = () => {
    const newErrors: ContactErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Le nom complet est requis.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Le nom doit contenir au moins 2 caractères.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "L'email est requis.";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Format d'email invalide.";
    }

    if (!formData.subject) {
      newErrors.subject = "Veuillez sélectionner un sujet.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Le message est requis.";
    } else if (formData.message.trim().length < 50) {
      newErrors.message = "Le message doit contenir exactement 50 caractères.";
    } else if (formData.message.trim().length > 50) {
      newErrors.message = "Le message ne doit pas dépasser 50 caractères.";
    }

    if (formData.phone && !phoneRegex.test(formData.phone)) {
      newErrors.phone = "Numéro de téléphone invalide.";
    }

    if (!recaptchaValue) {
      newErrors.recaptcha = "Veuillez vérifier que vous n'êtes pas un robot.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
      | React.ChangeEvent<HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleRecaptchaChange = (value: string | null) => {
    setRecaptchaValue(value);
    if (value) setErrors((prev) => ({ ...prev, recaptcha: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, recaptchaToken: recaptchaValue }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message:
            data.message ||
            "Votre message a été envoyé avec succès ! Vous recevrez une confirmation par email.",
        });
        setFormData({
          name: "",
          email: "",
          company: "",
          phone: "",
          subject: "",
          message: "",
        });
        setRecaptchaValue(null);
        recaptchaRef.current?.reset();
        setErrors({});
      } else {
        setStatus({
          type: "error",
          message:
            data.error ||
            "Une erreur est survenue lors de l'envoi du message.",
        });
      }
    } catch (err) {
      setStatus({
        type: "error",
        message: "Erreur de connexion. Veuillez réessayer.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="contact-form needs-validation" onSubmit={handleSubmit}>
      {status.type && (
        <div
          className={`alert ${
            status.type === "success" ? "alert-success" : "alert-danger"
          }`}
          role="alert"
        >
          {status.message}
        </div>
      )}

      <div className="row gx-4 gy-3">
        <div className="col-md-6">
          <div className="form-floating mb-2">
            <input
              required
              type="text"
              name="name"
              id="form_name"
              placeholder="Votre nom complet"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={formData.name}
              onChange={handleInputChange}
            />
            <label htmlFor="form_name">Nom complet *</label>
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-2">
            <input
              type="text"
              name="company"
              id="form_company"
              placeholder="Entreprise"
              className="form-control"
              value={formData.company}
              onChange={handleInputChange}
            />
            <label htmlFor="form_company">Entreprise</label>
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-2">
            <input
              required
              type="email"
              name="email"
              id="form_email"
              className={`form-control ${errors.email ? "is-invalid" : ""}`}
              placeholder="votre.email@entreprise.com"
              value={formData.email}
              onChange={handleInputChange}
            />
            <label htmlFor="form_email">Email professionnel *</label>
            {errors.email && (
              <div className="invalid-feedback">{errors.email}</div>
            )}
          </div>
        </div>

        <div className="col-md-6">
          <div className="form-floating mb-2">
            <input
              type="tel"
              name="phone"
              id="form_phone"
              className={`form-control ${errors.phone ? "is-invalid" : ""}`}
              placeholder="(+216) 71 746 693"
              value={formData.phone}
              onChange={handleInputChange}
            />
            <label htmlFor="form_phone">Téléphone</label>
            {errors.phone && (
              <div className="invalid-feedback">{errors.phone}</div>
            )}
          </div>
        </div>

        <div className="col-md-12">
          <div className="form-select-wrapper mb-2">
            <select
              className={`form-select ${errors.subject ? "is-invalid" : ""}`}
              id="form-subject"
              name="subject"
              required
              value={formData.subject}
              onChange={handleInputChange}
            >
              <option value="">Sélectionnez un sujet</option>
              <option value="devis">Demande de devis</option>
              <option value="projet">Nouveau projet</option>
              <option value="support">Support technique</option>
              <option value="partnership">Partenariat</option>
              <option value="other">Autre</option>
            </select>
            {errors.subject && (
              <div className="invalid-feedback d-block">{errors.subject}</div>
            )}
          </div>
        </div>

        <div className="col-12">
          <div className="form-floating mb-2">
            <textarea
              required
              name="message"
              id="form_message"
              className={`form-control ${errors.message ? "is-invalid" : ""}`}
              placeholder="Votre message"
              style={{ height: 150 }}
              maxLength={50}
              value={formData.message}
              onChange={handleInputChange}
            />

            <label htmlFor="form_message">Message (exactement 50 caractères) *</label>
            <div className="d-flex justify-content-between small mt-1">
              <span className="text-danger">{errors.message || ""}</span>
              <span
                className={
                  formData.message.length > 50
                    ? "text-danger"
                    : formData.message.length < 50
                      ? "text-warning"
                      : "text-success"
                }
              >
                {formData.message.length}/50 caractères
              </span>
            </div>
          </div>
        </div>

        <div className="col-12 mb-3">
          <ReCAPTCHA
            ref={recaptchaRef}
            sitekey={
              process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
              "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
            }
            onChange={handleRecaptchaChange}
          />
          {errors.recaptcha && (
            <div className="text-danger small mt-1">{errors.recaptcha}</div>
          )}
        </div>

        <div className="col-12 text-center">
          <button
            type="submit"
            className="btn btn-primary rounded-pill btn-send mb-3"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Envoi en cours..." : "Envoyer le message"}
          </button>
          <p className="text-muted mb-0">
            <strong>*</strong> Champs obligatoires.
          </p>
        </div>
      </div>
    </form>
  );
}
