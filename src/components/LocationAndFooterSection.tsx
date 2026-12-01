import { Instagram, MapPin, MessageCircle, Minus, Navigation, Plus, Share2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';

interface LocationAndFooterSectionProps {
  onBookClick: () => void;
}

export function LocationAndFooterSection({ onBookClick }: LocationAndFooterSectionProps) {
  const [zoom, setZoom] = useState(1);
  const [copiedToast, setCopiedToast] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard?.writeText('Alameda Gabriel Monteiro da Silva, 1840 - Jardins, São Paulo - SP');
    setCopiedToast(true);
    setTimeout(() => setCopiedToast(false), 2600);
  };

  return (
    <section id="contato" className="bg-white pt-16">
      <div className="mx-auto max-w-[1160px] px-6 text-center lg:px-10">
        <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
          Onde{' '}
          <span className="font-editorial-italic font-semibold text-[#3B8CE5]">
            estamos
          </span>{' '}
          localizados.
        </h2>
        <p className="mt-2.5 text-sm text-slate-500">
          Alameda Gabriel Monteiro da Silva, 1840 · Jardins, São Paulo · Estacionamento com valet
        </p>
      </div>

      {/* Full-Width Interactive Architectural Map */}
      <div className="relative mt-10 h-[440px] w-full overflow-hidden border-y border-slate-200/80 bg-[#EDF3FA] sm:h-[490px]">
        <motion.div
          animate={{ scale: zoom }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="h-full w-full origin-center"
        >
          <svg
            viewBox="0 0 1440 520"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full"
            role="img"
            aria-label="Mapa ilustrativo da localização da clínica nos Jardins, São Paulo"
          >
            {/* Base Urban Grid */}
            <rect width="1440" height="520" fill="#EDF3FA" />

            {/* Subtle Parks / Green Areas */}
            <path d="M90 60 L270 40 L295 160 L110 190 Z" fill="#DDF0E4" />
            <path d="M1080 30 L1340 50 L1320 190 L1050 170 Z" fill="#DDF0E4" />
            <circle cx="490" cy="395" r="46" fill="#DDF0E4" />

            {/* Secondary Streets */}
            <g stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round">
              <line x1="0" y1="115" x2="1440" y2="90" />
              <line x1="0" y1="225" x2="1440" y2="255" />
              <line x1="0" y1="365" x2="1440" y2="330" />
              <line x1="210" y1="0" x2="180" y2="520" />
              <line x1="420" y1="0" x2="465" y2="520" />
              <line x1="690" y1="0" x2="670" y2="520" />
              <line x1="940" y1="0" x2="975" y2="520" />
              <line x1="1190" y1="0" x2="1150" y2="520" />
            </g>

            {/* Primary Avenues */}
            <g stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round">
              <path d="M0 300 Q480 265 890 195 T1440 150" fill="none" />
              <path d="M520 0 Q690 240 845 520" fill="none" />
              <path d="M920 0 L775 520" fill="none" />
            </g>

            {/* Avenue Yellow/Blue Centerlines */}
            <path
              d="M0 300 Q480 265 890 195 T1440 150"
              fill="none"
              stroke="#FDE68A"
              strokeWidth="2.5"
            />
            <path
              d="M520 0 Q690 240 845 520"
              fill="none"
              stroke="#BFDBFE"
              strokeWidth="2"
            />

            {/* District Labels */}
            <text x="350" y="160" fill="#64748B" fontSize="14" fontWeight="600" letterSpacing="4">
              JARDIM PAULISTANO
            </text>
            <text x="980" y="290" fill="#64748B" fontSize="14" fontWeight="600" letterSpacing="4">
              JARDINS
            </text>
            <text x="615" y="212" fill="#475569" fontSize="11" fontWeight="600" transform="rotate(-8 615 212)">
              Al. Gabriel Monteiro da Silva
            </text>
            <text x="795" y="135" fill="#475569" fontSize="11" fontWeight="600" transform="rotate(14 795 135)">
              Av. Brasil
            </text>

            {/* Metro / Landmark Pins */}
            <g transform="translate(530, 290)">
              <circle r="11" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="18" y="4" fill="#1E3A8A" fontSize="11" fontWeight="600">
                Clube Pinheiros · 4 min
              </text>
            </g>
            <g transform="translate(1045, 225)">
              <circle r="11" fill="#3B82F6" stroke="#FFFFFF" strokeWidth="2.5" />
              <text x="18" y="4" fill="#1E3A8A" fontSize="11" fontWeight="600">
                Av. Faria Lima · 6 min
              </text>
            </g>
          </svg>
        </motion.div>

        {/* Interactive Clinic Location Marker Pin */}
        <div className="pointer-events-none absolute top-[34%] left-[58%] -translate-x-1/2 -translate-y-1/2 sm:left-[56%]">
          <div className="relative flex flex-col items-center">
            <div className="pointer-events-auto mb-2 rounded-2xl border border-slate-200 bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-md text-left">
              <div className="flex items-center gap-2.5">
                <img
                  src={CLINIC_IMAGES.loungeInterior}
                  alt="Fachada Véritas"
                  referrerPolicy="no-referrer"
                  className="h-9 w-9 rounded-lg object-cover"
                />
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">Véritas Odontologia</p>
                  <p className="text-[11px] text-slate-500">Al. Gabriel Monteiro, 1840</p>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-1 rounded-full bg-[#EBF4FF] px-2.5 py-1 text-[10px] font-semibold text-[#2B7DE0] hover:bg-[#D7EBFB] cursor-pointer"
                >
                  <Navigation className="h-2.5 w-2.5" />
                  <span>{copiedToast ? 'Endereço copiado!' : 'Copiar endereço'}</span>
                </button>
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex items-center rounded-full bg-[#4A99EC] px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-[#2B7DE0] cursor-pointer"
                >
                  Agendar
                </button>
              </div>
            </div>

            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EF4444] text-white shadow-lg ring-4 ring-white">
              <MapPin className="h-5 w-5" />
            </div>
          </div>
        </div>

        {/* Map Zoom Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-1.5 rounded-xl border border-slate-200 bg-white/95 p-1.5 shadow-md backdrop-blur-sm">
          <button
            type="button"
            aria-label="Aproximar mapa"
            onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Afastar mapa"
            onClick={() => setZoom((z) => Math.max(0.9, +(z - 0.15).toFixed(2)))}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <Minus className="h-4 w-4" />
          </button>
        </div>

        {/* Floating Social Card Docked at Bottom Center (matching PDF) */}
        <div className="absolute inset-x-0 bottom-0 flex justify-center px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 rounded-t-[24px] border border-b-0 border-slate-200 bg-white px-8 py-5 shadow-lg">
            <div className="text-left">
              <p className="text-xs font-medium text-slate-500">Nossas</p>
              <p className="text-sm font-bold text-[#0F172A]">Redes Sociais</p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  onBookClick();
                }}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4A99EC] text-white transition-transform hover:scale-105"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  handleCopyAddress();
                }}
                aria-label="Compartilhar localização"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4A99EC] text-white transition-transform hover:scale-105"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href="#contato"
                onClick={(e) => {
                  e.preventDefault();
                  onBookClick();
                }}
                aria-label="WhatsApp Concierge"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4A99EC] text-white transition-transform hover:scale-105"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Sky-Blue Bottom Footer Bar matching reference */}
      <footer className="bg-[#4A99EC] py-4 text-center text-xs font-medium text-white">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-2 px-6 sm:flex-row">
          <span>Véritas Odontologia Estética © {new Date().getFullYear()} Todos os direitos reservados</span>
          <span className="text-blue-100">Responsável Técnico: Dr. Marcelo Thorne · CRO-SP 94.812</span>
        </div>
      </footer>
    </section>
  );
}
