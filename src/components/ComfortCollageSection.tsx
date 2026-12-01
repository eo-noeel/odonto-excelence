import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CLINIC_IMAGES } from '../data/clinicData';
import { CircularSeal } from './CircularSeal';

interface ComfortCollageSectionProps {
  onBookClick: () => void;
}

export function ComfortCollageSection({ onBookClick }: ComfortCollageSectionProps) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Architectural 2-Photo Collage + Rotating Seal */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[460px] lg:col-span-6"
          >
            <div className="grid grid-cols-12 gap-3.5">
              <div className="col-span-7 overflow-hidden rounded-[22px] border border-slate-200/80 bg-[#F1F5F9] shadow-md">
                <img
                  src={CLINIC_IMAGES.loungeInterior}
                  alt="Recepção acolhedora com iluminação arquitetônica da clínica"
                  referrerPolicy="no-referrer"
                  className="aspect-[3/4] h-full w-full object-cover"
                />
              </div>

              <div className="col-span-5 flex flex-col gap-3.5 pt-8">
                <div className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-[#F1F5F9] shadow-md">
                  <img
                    src={CLINIC_IMAGES.heroSuite}
                    alt="Suíte clínica equipada com tecnologia de precisão"
                    referrerPolicy="no-referrer"
                    className="aspect-square h-full w-full object-cover"
                  />
                </div>
                <div className="rounded-[20px] bg-gradient-to-br from-[#EAF3FD] to-[#D7EBFB] p-4 text-center">
                  <p className="font-mono text-lg font-semibold text-[#2B7DE0] tabular-nums">3 suítes</p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-600">
                    Acústica isolada &amp; zero espera
                  </p>
                </div>
              </div>
            </div>

            {/* Center Intersecting Circular Seal */}
            <div className="absolute top-1/2 left-[52%] z-20 -translate-x-1/2 -translate-y-1/2">
              <CircularSeal variant="blue" />
            </div>
          </motion.div>

          {/* Right: Editorial Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A]">
              Ambientes Pensados para o{' '}
              <span className="font-editorial-italic font-semibold text-[#3B8CE5]">
                Seu Conforto.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-[15px] leading-[1.75] text-slate-600">
              Unindo modernidade, cuidado e atenção em cada detalhe, nossa clínica proporciona um espaço acolhedor e seguro. Do primeiro contato ao atendimento final, tudo é pensado para você se sentir bem cuidado e tranquilo.
            </p>

            <div className="mt-8">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-7 text-sm font-semibold text-white shadow-md shadow-[#4A99EC]/25 transition-all hover:brightness-105 cursor-pointer"
              >
                <span>Agende sua avaliação</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
