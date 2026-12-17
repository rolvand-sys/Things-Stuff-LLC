import { Clock, Globe, MapPin, Navigation, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useCallModal } from '../context/CallContext';
import { useCms } from '../context/CmsContext';
import { resolveAssetUrl } from '../utils/assetUrl';

interface FooterProps {
  onOpenContractorTool: () => void;
  onOpenOwnerDashboard: () => void;
  onNavigateAdmin: () => void;
}

const DEFAULT_MAPS_URL = 'https://share.google/aSo459BIxE3ue8yAc';
const STREET_ADDRESS = '2506 Timbercreek Loop E.';
const CITY_STATE_ZIP = 'Lakeland, FL 33805';

export function Footer({
  onOpenContractorTool,
  onOpenOwnerDashboard,
  onNavigateAdmin,
}: FooterProps) {
  const { language, t } = useLanguage();
  const { openCallModal } = useCallModal();
  const { cms } = useCms();
  const biz = cms.business;
  const heroCopy = cms.sections.hero;
  const footerCopy = cms.sections.footer;

  const mapsUrl = biz.googleMapsUrl || DEFAULT_MAPS_URL;
  const mapLocationQuery = biz.cityState?.trim() || `${STREET_ADDRESS}, ${CITY_STATE_ZIP}`;

  const weeklyHours =
    language === 'es'
      ? [
          { day: 'Lunes – Viernes', hours: '8:00 AM – 5:00 PM' },
          { day: 'Sábado y Domingo', hours: 'Cerrado' },
        ]
      : [
          { day: 'Monday – Friday', hours: '8:00 AM – 5:00 PM' },
          { day: 'Saturday & Sunday', hours: 'Closed' },
        ];

  return (
    <footer className="wood-grain-band text-neutral-300 border-t-2 border-[var(--cv-accent)]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 sm:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-[var(--cv-accent)]/20">
          {/* Business Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-4">
              {biz.logoUrl ? (
                <img
                  src={resolveAssetUrl(biz.logoUrl)}
                  alt={biz.businessName}
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 rounded-lg object-cover bg-white border-2 border-[var(--cv-accent)]/60 shadow-lg shrink-0"
                />
              ) : (
                <span className="inline-flex items-center justify-center w-16 h-16 rounded-lg bg-[var(--cv-accent)] text-[#043F26] font-display font-bold text-2xl shrink-0">
                  {biz.brandMonogram}
                </span>
              )}
              <span className="font-display text-xl font-bold text-white leading-tight">
                {biz.businessName}
              </span>
            </div>
            <p className="text-sm text-neutral-300/85 leading-relaxed max-w-sm">
              {footerCopy.tagline[language]}
            </p>
            <p className="text-xs font-semibold text-[var(--cv-accent)]">
              {heroCopy.licensedLabel[language]} · {heroCopy.spanishBadge[language]}
            </p>
          </div>

          {/* NAP & Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[var(--cv-light-green)] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-white font-medium">{STREET_ADDRESS}</p>
                  <p className="text-neutral-300">{CITY_STATE_ZIP}</p>
                  <p className="text-xs font-mono text-[var(--cv-accent)]/90 mt-0.5">
                    Licensed &amp; Insured · FEIN 834519399
                  </p>
                </div>
              </li>
              <li>
                <a
                  href={biz.phoneHref}
                  onClick={(e) => {
                    e.preventDefault();
                    openCallModal();
                  }}
                  className="inline-flex items-center gap-2.5 text-white hover:text-[var(--cv-accent)] font-mono tabular-nums transition-colors"
                >
                  <Phone className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                  <span>{biz.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${biz.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[var(--cv-accent)] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                  <span>{biz.email}</span>
                </a>
              </li>
              {biz.websiteUrl && (
                <li>
                  <a
                    href={biz.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[var(--cv-accent)] transition-colors"
                  >
                    <Globe className="w-4 h-4 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                    <span>{biz.websiteUrl.replace(/^https?:\/\//, '')}</span>
                  </a>
                </li>
              )}
              {(biz.facebookUrl || biz.instagramUrl) && (
                <li className="pt-1 flex flex-wrap items-center gap-3 text-xs font-semibold">
                  {biz.facebookUrl && (
                    <a
                      href={biz.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {biz.instagramUrl && (
                    <a
                      href={biz.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                </li>
              )}
            </ul>
          </div>

          {/* Operating Hours & Service Areas */}
          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-2">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
                {t.footer.hoursTitle}
              </h3>
              <div className="space-y-1 text-xs font-mono text-neutral-300">
                {weeklyHours.map((row) => (
                  <div key={row.day} className="flex items-center justify-between gap-2">
                    <span className="text-neutral-400 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[var(--cv-light-green)] shrink-0" aria-hidden="true" />
                      {row.day}:
                    </span>
                    <span className="text-white font-medium">{row.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
                {t.footer.serviceAreaTitle}
              </h3>
              <p className="text-sm text-neutral-300/85 leading-relaxed">
                {mapLocationQuery} · {biz.serviceArea}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wide text-[var(--cv-accent)] uppercase">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#estimator" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.estimator}
                </a>
              </li>
              <li>
                <a href="#schedule" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.schedule}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#our-work" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.ourWork}
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.reviews}
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[var(--cv-accent)] transition-colors">
                  {t.nav.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Service Location Map & Directions Bar */}
        <div className="py-8 border-b border-[var(--cv-accent)]/20">
          <div className="rounded-xl overflow-hidden border border-[var(--cv-accent)]/25 bg-[var(--cv-dark-card)]">
            <div className="px-4 sm:px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[var(--cv-accent)] shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">
                    {language === 'es'
                      ? `Ubicación Base: ${mapLocationQuery}`
                      : `Service Base: ${mapLocationQuery}`}
                  </p>
                  <p className="text-xs text-neutral-300/80">
                    Central Florida · {biz.serviceCities.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--cv-accent)] hover:bg-[#E4C7A2] text-[#043F26] px-3.5 py-2 text-xs font-bold transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{language === 'es' ? 'Ver en Google Maps' : 'Open in Google Maps'}</span>
                </a>
              </div>
            </div>

            <div className="px-4 sm:px-5 py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#043F26] via-[#065634] to-[#032B19]">
              <div className="space-y-1 max-w-2xl">
                <p className="text-sm font-medium text-neutral-100">
                  {language === 'es'
                    ? `Despacho móvil desde ${mapLocationQuery} hacia Lakeland, Winter Haven, Bartow, Auburndale, Mulberry, Plant City y Haines City.`
                    : `Mobile dispatch operating out of ${mapLocationQuery} across Lakeland, Winter Haven, Bartow, Auburndale, Mulberry, Plant City, and Haines City.`}
                </p>
                <p className="text-xs text-neutral-300">
                  {language === 'es'
                    ? 'Haz clic en "Ver en Google Maps" para explorar nuestra base en Lakeland o abrir rutas.'
                    : 'Select "Open in Google Maps" to view our Lakeland headquarters and get driving directions.'}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {biz.serviceCities.slice(0, 6).map((city) => (
                  <span
                    key={city}
                    className="rounded bg-[#4B3830] border border-[var(--cv-accent)]/35 px-2.5 py-1 text-xs font-medium text-[var(--cv-accent)]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 px-4 sm:px-5 py-4 rounded-xl bg-[#4B3830]/95 border border-[var(--cv-accent)]/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-200">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span>
              © {new Date().getFullYear()} {biz.businessName}. {footerCopy.rightsReserved[language]}
            </span>
            <span aria-hidden="true" className="text-neutral-500">
              |
            </span>
            <span className="text-neutral-200">
              Designed and Developed by{' '}
              <a
                href="https://rafaellora.net"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--cv-accent)] hover:text-white font-semibold underline underline-offset-4 transition-colors"
              >
                RafaelLora.net
              </a>
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenOwnerDashboard}
              className="text-[var(--cv-accent)] hover:text-white underline underline-offset-4 transition-colors cursor-pointer font-semibold"
            >
              {t.footer.ownerAgendaButton}
            </button>
            <button
              type="button"
              onClick={onOpenContractorTool}
              className="text-neutral-300 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              {t.footer.contractorToolButton}
            </button>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigateAdmin();
              }}
              className="text-neutral-400 hover:text-[var(--cv-accent)] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Admin CMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
