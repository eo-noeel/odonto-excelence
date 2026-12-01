import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section id="home" ref={heroRef} className="bg-white pt-6 pb-8 lg:pt-8 lg:pb-10">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        {/* Rounded Glacial Sky-Blue Hero Frame */}
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#D7EBFB] via-[#ECF5FE] to-[#F7FBFF] border border-[#4A99EC]/15">
          {/* Subtle Ambient Radial Light */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 rounded-full bg-[#4A99EC]/15 blur-3xl"
          />

          <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
            {/* Left Copy Block */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 flex flex-col justify-center px-7 py-12 sm:px-12 lg:col-span-7 lg:py-20 lg:pl-14 lg:pr-6"
            >
              <p className="text-xs font-medium tracking-wide text-[#2B7DE0]">
                Odontologia Estética &amp; Reabilitação · Jardins, São Paulo
              </p>

              <h1 className="mt-4 max-w-xl text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#0F172A]">
                Transforme seu sorriso com{' '}
                <span className="font-editorial-italic font-semibold text-[#3B8CE5]">
                  quem entende
                </span>{' '}
                de estética e excelência.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-600">
                Na <strong className="font-semibold text-[#0F172A]">Véritas Odontologia Estética</strong>, cada detalhe é pensado para revelar o seu melhor sorriso com tratamentos modernos, escaneamento 3D e atendimento humanizado.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-7 text-sm font-semibold text-white shadow-md shadow-[#4A99EC]/30 transition-all duration-150 hover:brightness-105 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Agendar avaliação</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#procedimentos"
                  className="inline-flex h-12 items-center rounded-full border border-[#4A99EC]/25 bg-white/80 px-6 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#4A99EC] hover:text-[#2B7DE0] whitespace-nowrap shrink-0"
                >
                  Conhecer procedimentos
                </a>
              </div>

              {/* Clean Typographic Precision Strip */}
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#4A99EC]/15 pt-6 max-w-md">
                <div>
                  <p className="font-mono text-lg font-medium text-[#0F172A] tabular-nums">18 µm</p>
                  <p className="mt-0.5 text-xs text-slate-500">Precisão digital</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-medium text-[#0F172A] tabular-nums">0,25 mm</p>
                  <p className="mt-0.5 text-xs text-slate-500">Lentes ultrafinas</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-medium text-[#0F172A] tabular-nums">100%</p>
                  <p className="mt-0.5 text-xs text-slate-500">Sem moldagens</p>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Specialist Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-end justify-center lg:col-span-5"
            >
              <motion.div
                style={{ y: portraitY }}
                className="relative h-[380px] w-full sm:h-[460px] lg:h-full lg:min-h-[540px] will-change-transform"
              >
                {!imgError ? (
                  <img
                    src={CLINIC_IMAGES.aestheticSpecialist}
                    alt="Especialista em estética orofacial da Véritas Odontologia Estética"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#D7EBFB] p-8 text-center">
                    <Sparkles className="h-8 w-8 text-[#2B7DE0]" />
                    <p className="mt-2 font-semibold text-[#0F172A]">Véritas Odontologia</p>
                  </div>
                )}

                {/* Subtle Left Blend Gradient on Desktop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-[#ECF5FE] to-transparent lg:block"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
