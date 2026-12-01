import { ArrowRight, Check, Clock, Layers, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { CLINIC_IMAGES, PROCEDURES, ProcedureItem } from '../data/clinicData';

interface ProceduresBentoSectionProps {
  onBookProcedure: (procedureTitle: string) => void;
}

const CERAMIC_SHADES = [
  { code: 'BL1', label: 'Ultra Claro Natural', swatch: '#F9FBFC' },
  { code: 'BL2', label: 'Branco Perolado', swatch: '#F5F6F2' },
  { code: 'B1', label: 'Natural Luminoso', swatch: '#F3EFE6' },
  { code: 'A1', label: 'Marfim Orgânico', swatch: '#EFE8D8' },
];

export function ProceduresBentoSection({ onBookProcedure }: ProceduresBentoSectionProps) {
  const [selectedShade, setSelectedShade] = useState(CERAMIC_SHADES[1]);
  const [activeDrawer, setActiveDrawer] = useState<ProcedureItem | null>(null);
  const [labImgError, setLabImgError] = useState(false);

  return (
    <section id="procedimentos" className="bg-[#F8FBFF] py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        {/* Centered Headline matching reference */}
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0F172A]">
            Procedimentos que{' '}
            <span className="font-editorial-italic font-semibold text-[#3B8CE5]">
              elevam
            </span>{' '}
            sua autoestima.
          </h2>
          <p className="mt-3 text-sm text-slate-500">
            Clique em qualquer especialidade para explorar etapas clínicas, tecnologia e prazos.
          </p>
        </div>

        {/* Asymmetric Bento Mosaic */}
        <div className="mt-12 space-y-5">
          {/* ROW 1: Full-Width Featured Banner — Lentes de Porcelana */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#4A99EC]/15 bg-gradient-to-br from-[#EAF3FD] via-[#F4F9FF] to-white shadow-sm lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[#2B7DE0] sm:text-[28px]">
                  {PROCEDURES.lentes.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                  {PROCEDURES.lentes.shortDesc}
                </p>

                {/* Interactive Porcelain Shade Selector */}
                <div className="mt-6">
                  <p className="text-[11px] font-semibold tracking-wide text-slate-500">
                    Escala Cromática Digital · {selectedShade.code} ({selectedShade.label})
                  </p>
                  <div className="mt-2.5 flex items-center gap-2.5">
                    {CERAMIC_SHADES.map((shade) => {
                      const active = shade.code === selectedShade.code;
                      return (
                        <button
                          key={shade.code}
                          type="button"
                          onClick={() => setSelectedShade(shade)}
                          className={`flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-medium transition-all cursor-pointer ${
                            active
                              ? 'border-[#4A99EC] bg-white text-[#0F172A] shadow-xs'
                              : 'border-slate-200 bg-white/60 text-slate-500 hover:border-slate-300'
                          }`}
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-slate-300"
                            style={{ backgroundColor: shade.swatch }}
                          />
                          <span className="font-mono text-[11px]">{shade.code}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookProcedure(PROCEDURES.lentes.title)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-6 text-xs font-semibold text-white shadow-sm shadow-[#4A99EC]/30 hover:brightness-105 cursor-pointer"
                >
                  <span>Agendar avaliação</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDrawer(PROCEDURES.lentes)}
                  className="inline-flex h-11 items-center rounded-full border border-[#4A99EC]/30 bg-white px-5 text-xs font-semibold text-[#2B7DE0] hover:bg-[#EBF4FF] cursor-pointer"
                >
                  Detalhes do protocolo
                </button>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden lg:col-span-6">
              <img
                src={CLINIC_IMAGES.smilePortrait}
                alt="Sorriso com lentes de porcelana ultrafinas"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              {/* Interactive Shade Preview Indicator */}
              <div className="absolute bottom-4 right-4 flex items-center gap-2.5 rounded-xl border border-white/60 bg-white/90 px-3.5 py-2 backdrop-blur-md shadow-sm">
                <span
                  className="h-5 w-5 rounded-md border border-slate-300"
                  style={{ backgroundColor: selectedShade.swatch }}
                />
                <span className="font-mono text-xs font-medium text-[#0F172A]">
                  Tom {selectedShade.code} · 0,25 mm
                </span>
              </div>
            </div>
          </motion.article>

          {/* ROW 2: 3-Column Specialty Mosaic */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {/* Card 2A: Invisalign (Dark Architectural Graphic Card) */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveDrawer(PROCEDURES.invisalign)}
              className="group relative flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] bg-[#0F172A] p-7 text-white cursor-pointer"
            >
              {/* Custom Clear Aligner Vector Graphic */}
              <div className="my-auto flex items-center justify-center py-4">
                <svg viewBox="0 0 220 110" fill="none" className="w-full max-w-[210px]" aria-hidden="true">
                  <path
                    d="M28 84 C44 26, 82 18, 110 18 C138 18, 176 26, 192 84"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />
                  <path
                    d="M28 84 C44 26, 82 18, 110 18 C138 18, 176 26, 192 84"
                    stroke="#60A5FA"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  {[52, 74, 96, 124, 146, 168].map((x, i) => (
                    <rect
                      key={x}
                      x={x - 7}
                      y={28 + Math.abs(i - 2.5) * 8}
                      width="14"
                      height="20"
                      rx="4"
                      stroke="rgba(255,255,255,0.7)"
                      strokeWidth="1.2"
                      fill="rgba(96,165,250,0.12)"
                    />
                  ))}
                  <text x="58" y="102" fill="#93C5FD" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    SMARTTRACK 3D ALIGNER
                  </text>
                </svg>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">{PROCEDURES.invisalign.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {PROCEDURES.invisalign.shortDesc}
                </p>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onBookProcedure(PROCEDURES.invisalign.title);
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full bg-[#4A99EC] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#2B7DE0] cursor-pointer"
                  >
                    <span>Agendar avaliação</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </motion.article>

            {/* Card 2B: Aparelhos Ortodônticos (Vibrant Sky-Blue Gradient Card) */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveDrawer(PROCEDURES.ortodontia)}
              className="group flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] bg-gradient-to-br from-[#72B7F8] to-[#3B8CE5] p-7 text-white shadow-sm cursor-pointer"
            >
              <div>
                <h3 className="text-xl font-bold leading-snug text-white">
                  {PROCEDURES.ortodontia.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-blue-50">
                  {PROCEDURES.ortodontia.shortDesc}
                </p>
              </div>

              {/* Precision Sapphire Bracket & Archwire Graphic */}
              <div className="my-4 rounded-2xl border border-white/25 bg-white/12 p-4 backdrop-blur-xs">
                <svg viewBox="0 0 220 76" fill="none" className="w-full" aria-hidden="true">
                  <path d="M12 38 Q110 48 208 38" stroke="#FFFFFF" strokeWidth="2" />
                  {[36, 72, 110, 148, 184].map((cx) => (
                    <g key={cx}>
                      <rect
                        x={cx - 9}
                        y="26"
                        width="18"
                        height="24"
                        rx="4"
                        fill="rgba(255,255,255,0.22)"
                        stroke="#FFFFFF"
                        strokeWidth="1.4"
                      />
                      <line x1={cx - 4} y1="38" x2={cx + 4} y2="38" stroke="#FFFFFF" strokeWidth="1.5" />
                    </g>
                  ))}
                </svg>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-white">
                <span>Autoligado &amp; Safira</span>
                <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Ver protocolo <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>

            {/* Card 2C: Harmonização Facial (Soft Architectural Card) */}
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setActiveDrawer(PROCEDURES.harmonizacao)}
              className="group flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[24px] border border-slate-200/90 bg-gradient-to-b from-[#F1F5F9] to-white p-7 cursor-pointer hover:border-[#4A99EC]/40"
            >
              <div>
                <h3 className="text-xl font-bold leading-snug text-[#2B7DE0]">
                  {PROCEDURES.harmonizacao.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {PROCEDURES.harmonizacao.shortDesc}
                </p>
              </div>

              {/* Golden Proportion Facial Vector Overlay */}
              <div className="my-4 flex items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-4">
                <svg viewBox="0 0 200 92" fill="none" className="h-20 w-full" aria-hidden="true">
                  <ellipse cx="100" cy="46" rx="46" ry="34" stroke="#CBD5E1" strokeWidth="1.2" />
                  <line x1="100" y1="8" x2="100" y2="84" stroke="#4A99EC" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="48" y1="36" x2="152" y2="36" stroke="#4A99EC" strokeOpacity="0.45" strokeWidth="1" />
                  <path d="M76 58 Q100 70 124 58" stroke="#2B7DE0" strokeWidth="1.8" strokeLinecap="round" />
                  <text x="148" y="22" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
                    φ 1.618
                  </text>
                </svg>
              </div>

              <div className="flex items-center justify-between text-xs font-semibold text-[#0F172A]">
                <span className="text-slate-500">Estética Orofacial</span>
                <span className="inline-flex items-center gap-1 text-[#2B7DE0] group-hover:translate-x-1 transition-transform">
                  Ver protocolo <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          </div>

          {/* ROW 3: Full-Width Featured Banner — Implantes Dentários */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 overflow-hidden rounded-[24px] bg-gradient-to-r from-[#58A9F7] to-[#2B7DE0] text-white shadow-sm lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-6">
              <div>
                <h3 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                  {PROCEDURES.implantes.title}
                </h3>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-blue-50">
                  {PROCEDURES.implantes.shortDesc}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-blue-100">
                  <span className="font-mono">Cirurgia Guiada 3D</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">Carga imediata em até 72h</span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookProcedure(PROCEDURES.implantes.title)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-xs font-semibold text-[#2B7DE0] shadow-sm transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  <span>Agendar avaliação</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDrawer(PROCEDURES.implantes)}
                  className="inline-flex h-11 items-center rounded-full border border-white/40 bg-white/10 px-5 text-xs font-semibold text-white hover:bg-white/20 cursor-pointer"
                >
                  Ver protocolo 3D
                </button>
              </div>
            </div>

            <div className="relative min-h-[250px] overflow-hidden bg-slate-900 lg:col-span-6">
              {!labImgError ? (
                <img
                  src={CLINIC_IMAGES.digitalLab}
                  alt="Tecnologia CAD/CAM e coroa protética sobre implante"
                  referrerPolicy="no-referrer"
                  onError={() => setLabImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#1E40AF]/40 p-8 text-sm">
                  Implantodontia Guiada 3D
                </div>
              )}

              <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/30 bg-white/92 px-4 py-2.5 text-xs font-medium text-[#0F172A] backdrop-blur-md">
                Dentes fixos, naturais e seguros para substituir dentes perdidos.
              </div>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Interactive Protocol Detail Drawer */}
      <AnimatePresence>
        {activeDrawer && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-950/45 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDrawer(null)}
              className="absolute inset-0"
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto bg-white p-7 shadow-2xl sm:p-9"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <span className="text-xs font-semibold text-[#2B7DE0]">
                    {activeDrawer.category} · Protocolo Clínico
                  </span>
                  <button
                    type="button"
                    aria-label="Fechar detalhes"
                    onClick={() => setActiveDrawer(null)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-[#0F172A] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-[#0F172A]">
                  {activeDrawer.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {activeDrawer.shortDesc}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-[#F4F9FF] p-4 border border-[#4A99EC]/15">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Clock className="h-3.5 w-3.5 text-[#2B7DE0]" />
                      <span>Prazo</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#0F172A]">{activeDrawer.duration}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                      <Layers className="h-3.5 w-3.5 text-[#2B7DE0]" />
                      <span>Sessões</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#0F172A]">{activeDrawer.sessions}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold text-slate-500">Indicação</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">{activeDrawer.indication}</p>
                  <p className="mt-2 font-mono text-xs text-[#2B7DE0]">
                    Tecnologia: {activeDrawer.technology}
                  </p>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-500">Etapas do Tratamento</p>
                  <ol className="mt-3.5 space-y-3">
                    {activeDrawer.steps.map((s, idx) => (
                      <li key={s} className="flex items-start gap-3 text-sm text-slate-700">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EBF4FF] font-mono text-[11px] font-semibold text-[#2B7DE0]">
                          {idx + 1}
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              <div className="mt-8 border-t border-slate-200 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const t = activeDrawer.title;
                    setActiveDrawer(null);
                    onBookProcedure(t);
                  }}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-6 text-sm font-semibold text-white shadow-md shadow-[#4A99EC]/25 cursor-pointer"
                >
                  <Check className="h-4 w-4" />
                  <span>Agendar avaliação para {activeDrawer.title}</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
