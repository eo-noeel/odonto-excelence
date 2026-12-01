import { ArrowRight, ChevronLeft, ChevronRight, Eye, MoveHorizontal, Play, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PointerEvent, useRef, useState } from 'react';
import { CLINIC_IMAGES, EXPERIENCE_CARDS, ExperienceCard } from '../data/clinicData';

interface ExperienceCarouselSectionProps {
  onBookClick: () => void;
}

export function ExperienceCarouselSection({ onBookClick }: ExperienceCarouselSectionProps) {
  const [centerIndex, setCenterIndex] = useState(1);
  const [activeStory, setActiveStory] = useState<ExperienceCard | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [showDsd, setShowDsd] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const prevCard = () => {
    setCenterIndex((i) => (i - 1 + EXPERIENCE_CARDS.length) % EXPERIENCE_CARDS.length);
  };

  const nextCard = () => {
    setCenterIndex((i) => (i + 1) % EXPERIENCE_CARDS.length);
  };

  const orderedCards = [
    EXPERIENCE_CARDS[(centerIndex - 1 + EXPERIENCE_CARDS.length) % EXPERIENCE_CARDS.length],
    EXPERIENCE_CARDS[centerIndex],
    EXPERIENCE_CARDS[(centerIndex + 1) % EXPERIENCE_CARDS.length],
  ];

  const updateSlider = (clientX: number) => {
    const el = sliderRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(92, Math.max(8, pct)));
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSlider(e.clientX);
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSlider(e.clientX);
  };

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <section id="resultados" className="bg-[#F8FBFF] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Centered Headline matching reference */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
            <span className="font-editorial-italic font-semibold text-[#3B8CE5]">Veja</span> Como é a Experiência Véritas.
          </h2>
          <p className="mt-3 text-sm text-slate-600">
            Resultados reais, equipe dedicada e estrutura impecável. Clique em qualquer história para explorar o comparativo clínico.
          </p>
        </div>

        {/* 3-Card Interactive Showcase Carousel */}
        <div className="relative mt-12 flex items-center justify-center gap-3 sm:gap-5">
          <button
            type="button"
            aria-label="Card anterior"
            onClick={prevCard}
            className="z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4A99EC] text-white shadow-md shadow-[#4A99EC]/30 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="grid w-full max-w-4xl grid-cols-1 items-center gap-5 md:grid-cols-3">
            {orderedCards.map((card, posIdx) => {
              const isCenter = posIdx === 1;
              return (
                <motion.button
                  key={card.id}
                  layout
                  type="button"
                  onClick={() => setActiveStory(card)}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className={`group relative overflow-hidden rounded-[22px] text-left transition-all cursor-pointer ${
                    isCenter
                      ? 'aspect-[3/4.2] border-2 border-[#4A99EC] shadow-xl shadow-[#4A99EC]/20 md:-my-4'
                      : 'aspect-[3/4] border border-[#4A99EC]/20 opacity-90 hover:opacity-100 hidden md:block'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/25 to-transparent" />

                  {/* Play / Inspect Icon */}
                  <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/25 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-110">
                    <Play className="h-5 w-5 fill-white ml-0.5" />
                  </div>

                  {/* Card Footer Copy */}
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center justify-between text-[11px] font-medium text-blue-200">
                      <span>{card.tag}</span>
                      <span className="font-mono tabular-nums">{card.duration}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-200">{card.subtitle}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Próximo card"
            onClick={nextCard}
            className="z-20 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4A99EC] text-white shadow-md shadow-[#4A99EC]/30 transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Centered CTA Button matching reference */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-8 text-sm font-semibold text-white shadow-md shadow-[#4A99EC]/25 transition-all hover:brightness-105 cursor-pointer"
          >
            <span>Agende sua avaliação</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive Case & Optical Before/After Modal */}
      <AnimatePresence>
        {activeStory && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveStory(null)}
              className="absolute inset-0"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[24px] bg-white shadow-2xl md:grid-cols-12"
            >
              {/* Left Interactive Visual / Comparator */}
              <div className="relative md:col-span-6 bg-slate-900">
                {activeStory.id === 'exp-2' ? (
                  <div
                    ref={sliderRef}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    className="relative h-80 w-full select-none overflow-hidden md:h-full cursor-ew-resize"
                  >
                    <img
                      src={CLINIC_IMAGES.smilePortrait}
                      alt="Resultado final em porcelana"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                    <div
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                      className="absolute inset-0"
                    >
                      <img
                        src={CLINIC_IMAGES.smilePortrait}
                        alt="Condição inicial"
                        referrerPolicy="no-referrer"
                        draggable={false}
                        className="h-full w-full object-cover sepia-[0.22] saturate-[0.82] brightness-[0.92]"
                      />
                    </div>
                    {showDsd && (
                      <svg viewBox="0 0 400 400" fill="none" className="pointer-events-none absolute inset-0 h-full w-full">
                        <line x1="200" y1="40" x2="200" y2="360" stroke="#60A5FA" strokeWidth="1.2" strokeDasharray="4 4" />
                        <path d="M150 242 Q200 264 250 242" stroke="#60A5FA" strokeWidth="1.6" />
                      </svg>
                    )}
                    <div
                      style={{ left: `${sliderPos}%` }}
                      className="pointer-events-none absolute inset-y-0 w-px bg-white"
                    >
                      <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#4A99EC] text-white shadow">
                        <MoveHorizontal className="h-4 w-4" />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowDsd((p) => !p);
                      }}
                      className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-slate-900/80 px-3 py-1.5 text-[11px] font-medium text-white backdrop-blur-xs cursor-pointer"
                    >
                      <Eye className="h-3 w-3 text-[#60A5FA]" />
                      <span>{showDsd ? 'Ocultar DSD' : 'Exibir DSD'}</span>
                    </button>
                  </div>
                ) : (
                  <img
                    src={activeStory.image}
                    alt={activeStory.title}
                    referrerPolicy="no-referrer"
                    className="h-80 w-full object-cover object-top md:h-full"
                  />
                )}
              </div>

              {/* Right Details */}
              <div className="flex flex-col justify-between p-7 md:col-span-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#2B7DE0]">{activeStory.tag}</span>
                    <button
                      type="button"
                      aria-label="Fechar"
                      onClick={() => setActiveStory(null)}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:text-[#0F172A] cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-[#0F172A]">{activeStory.title}</h3>
                  <p className="mt-1 text-xs font-medium text-slate-500">{activeStory.patientName}</p>

                  <blockquote className="mt-4 rounded-2xl bg-[#F4F9FF] p-4 text-sm italic leading-relaxed text-slate-700">
                    “{activeStory.quote}”
                  </blockquote>

                  <ul className="mt-5 space-y-2 text-xs text-slate-600">
                    {activeStory.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#4A99EC]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setActiveStory(null);
                    onBookClick();
                  }}
                  className="mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#4A99EC] px-5 text-xs font-semibold text-white hover:bg-[#2B7DE0] cursor-pointer"
                >
                  <span>Quero agendar minha avaliação</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
