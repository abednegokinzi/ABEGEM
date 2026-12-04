import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Send,
  Share2,
} from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

interface FormErrors {
  fullName?: string;
  contactInfo?: string;
  message?: string;
}

export function ContactSection() {
  const [fullName, setFullName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [sector, setSector] = useState('ABEGEM Digital');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedPayload, setValidatedPayload] = useState<{
    fullName: string;
    contactInfo: string;
    sector: string;
    message: string;
  } | null>(null);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Veuillez indiquer votre nom complet (minimum 2 caractères).';
    }

    const contactVal = contactInfo.trim();
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactVal);
    const isPhone = /^[+\d\s()-]{7,}$/.test(contactVal);
    if (!isEmail && !isPhone) {
      nextErrors.contactInfo =
        'Veuillez saisir une adresse e-mail valide ou un numéro de téléphone joignable.';
    }

    if (message.trim().length < 10) {
      nextErrors.message = 'Veuillez décrire brièvement votre besoin (minimum 10 caractères).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) {
      setValidatedPayload(null);
      return;
    }

    setValidatedPayload({
      fullName: fullName.trim(),
      contactInfo: contactInfo.trim(),
      sector,
      message: message.trim(),
    });
  };

  const formattedWhatsAppUrl = validatedPayload
    ? buildWhatsAppUrl(
        `Bonjour ABEGEM,\nNom : ${validatedPayload.fullName}\nContact : ${validatedPayload.contactInfo}\nSecteur : ${validatedPayload.sector}\nMessage : ${validatedPayload.message}`
      )
    : buildWhatsAppUrl('Bonjour ABEGEM, je souhaite obtenir des renseignements.');

  const gmailConfigured = SITE_CONFIG.channels.gmail.address.trim().length > 0;
  const mailtoHref =
    gmailConfigured && validatedPayload
      ? `mailto:${SITE_CONFIG.channels.gmail.address}?subject=${encodeURIComponent(
          `[${validatedPayload.sector}] Demande de ${validatedPayload.fullName}`
        )}&body=${encodeURIComponent(
          `Nom : ${validatedPayload.fullName}\nContact : ${validatedPayload.contactInfo}\nSecteur : ${validatedPayload.sector}\n\nMessage :\n${validatedPayload.message}`
        )}`
      : gmailConfigured
      ? `mailto:${SITE_CONFIG.channels.gmail.address}`
      : '';

  const socialItems = [
    {
      name: SITE_CONFIG.channels.facebook.label,
      url: SITE_CONFIG.channels.facebook.url,
      placeholder: SITE_CONFIG.channels.facebook.placeholderNote,
    },
    {
      name: SITE_CONFIG.channels.instagram.label,
      url: SITE_CONFIG.channels.instagram.url,
      placeholder: SITE_CONFIG.channels.instagram.placeholderNote,
    },
    {
      name: SITE_CONFIG.channels.tiktok.label,
      url: SITE_CONFIG.channels.tiktok.url,
      placeholder: SITE_CONFIG.channels.tiktok.placeholderNote,
    },
    {
      name: SITE_CONFIG.channels.other.label,
      url: SITE_CONFIG.channels.other.url,
      placeholder: SITE_CONFIG.channels.other.placeholderNote,
    },
  ];

  return (
    <section id="contact" className="bg-[#03060E] text-white py-16 lg:py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#E5C158]">CONTACT</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Parlons de votre projet ou de votre commande.
              </h2>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">
                Notre ligne WhatsApp officielle est immédiatement active pour recevoir vos demandes
                concernant ABEGEM Digital, ABEGEM Arts ou ABEGEM Boostage.
              </p>
            </div>

            {/* Active Official WhatsApp Card */}
            <div className="p-6 rounded-2xl bg-[#0B1633] border border-[#D4AF37]/35">
              <p className="text-xs font-medium text-[#E5C158]">WhatsApp Officiel ABEGEM</p>
              <p className="mt-1 font-mono tabular-nums text-xl font-bold text-white">
                {SITE_CONFIG.whatsappNumberDisplay}
              </p>
              <a
                href={buildWhatsAppUrl(
                  'Bonjour ABEGEM, je vous contacte depuis votre site officiel.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#03060E] text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                Ouvrir WhatsApp maintenant
              </a>
            </div>

            {/* Configurable Email & Social Slots (No invented links) */}
            <div className="p-6 rounded-2xl bg-[#060D1E] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Mail className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{SITE_CONFIG.channels.gmail.label}</span>
              </div>

              {gmailConfigured ? (
                <a
                  href={`mailto:${SITE_CONFIG.channels.gmail.address}`}
                  className="inline-flex items-center gap-2 text-sm text-[#E5C158] hover:underline break-all"
                >
                  {SITE_CONFIG.channels.gmail.address}
                </a>
              ) : (
                <p className="text-xs text-slate-400">
                  Non renseignée pour le moment — {SITE_CONFIG.channels.gmail.placeholderNote}.
                </p>
              )}

              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center gap-2 text-sm font-semibold text-white mb-3">
                  <Share2 className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>Réseaux sociaux</span>
                </div>
                <ul className="space-y-2.5 text-xs">
                  {socialItems.map((item) => {
                    const hasUrl = item.url.trim().length > 0;
                    return (
                      <li key={item.name} className="flex items-center justify-between gap-3">
                        <span className="text-slate-300 font-medium">{item.name}</span>
                        {hasUrl ? (
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#E5C158] hover:underline"
                          >
                            Visiter
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="text-slate-500">{item.placeholder}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-[#060D1E] border border-white/10 space-y-5"
            >
              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  Préparer votre demande de projet
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  Remplissez ce formulaire avec validation instantanée pour générer votre message
                  structuré.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300 mb-1.5">
                    Nom complet *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex. Jean-Marc Kabila"
                    aria-invalid={Boolean(errors.fullName)}
                    className="w-full px-4 py-3 rounded-lg bg-[#03060E] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.fullName && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-info" className="block text-xs font-medium text-slate-300 mb-1.5">
                    E-mail ou numéro WhatsApp *
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="Ex. +243 ... ou nom@domaine.com"
                    aria-invalid={Boolean(errors.contactInfo)}
                    className="w-full px-4 py-3 rounded-lg bg-[#03060E] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  {errors.contactInfo && (
                    <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.contactInfo}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-sector" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Secteur concerné
                </label>
                <select
                  id="contact-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#03060E] border border-white/15 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                >
                  <option value="ABEGEM Digital">ABEGEM Digital (Site web, App, Jeu vidéo)</option>
                  <option value="ABEGEM Arts">ABEGEM Arts (Portrait numérique A5 à A1)</option>
                  <option value="ABEGEM Boostage">ABEGEM Boostage (Facebook, Instagram, TikTok Ads)</option>
                  <option value="Partenariat / Autre">Partenariat ou demande générale</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Détails de votre besoin *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Décrivez votre projet, le format de portrait souhaité ou vos objectifs publicitaires..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-4 py-3 rounded-lg bg-[#03060E] border border-white/15 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37]"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#03060E] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Valider ma demande
                </button>
                <p className="text-xs text-slate-400">
                  * Champs obligatoires vérifiés avant envoi.
                </p>
              </div>

              {/* Honest Validation Confirmation & Actionable Handoff */}
              {validatedPayload && (
                <div
                  role="status"
                  className="mt-4 p-5 rounded-xl bg-[#0B1633] border border-[#D4AF37]/50 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-[#E5C158] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        Votre demande est validée et prête à être transmise.
                      </p>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                        Ce site étant une application statique hébergeable sur Netlify sans serveur
                        d’e-mails intégré, cliquez ci-dessous pour envoyer directement votre message
                        prérempli sur WhatsApp (ou connectez ultérieurement un backend / Netlify
                        Forms).
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={formattedWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#D4AF37] hover:bg-[#E5C158] text-[#03060E] text-xs font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Envoyer via WhatsApp ({SITE_CONFIG.whatsappNumberDisplay})
                    </a>

                    {gmailConfigured && (
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-white/20 hover:border-[#D4AF37] text-white text-xs font-medium transition-colors"
                      >
                        <Mail className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                        Ouvrir dans votre messagerie
                      </a>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
