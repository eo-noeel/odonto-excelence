import { motion } from 'motion/react';
import { useState } from 'react';
import { CLINIC_IMAGES } from '../data/clinicData';
import { CircularSeal } from './CircularSeal';

export function AboutClinicSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="sobre" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Rounded Portrait + Circular Seal + Frosted Clinic Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[430px] lg:col-span-5"
          >
            {/* Rotating Circular Seal */}
            <div className="absolute -top-6 -right-4 z-20 sm:-right-8">
              <CircularSeal variant="light" />
            </div>

            <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[24px] border border-slate-200/80 bg-[#EBF4FF] shadow-lg shadow-slate-900/5">
              {!imgError ? (
                <img
                  src={CLINIC_IMAGES.smilePortrait}
                  alt="Sorriso natural planejado na Véritas Odontologia Estética"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#EBF4FF] p-8 text-center text-sm text-slate-600">
                  Experiência Estética Véritas
                </div>
              )}

              {/* Frosted Glass Brand Signature Tag */}
              <div className="absolute bottom-4 left-4 right-12 rounded-2xl border border-white/60 bg-white/85 px-4 py-3 backdrop-blur-md shadow-sm">
                <p className="text-xs font-bold text-[#0F172A]">Véritas Odontologia</p>
                <p className="text-[11px] text-slate-500">@veritasodontologia · Jardins, SP</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <h2 className="text-[clamp(1.85rem,3vw,2.6rem)] font-bold leading-[1.15] tracking-[-0.02em] text-[#0F172A]">
              Mais do que{' '}
              <span className="font-editorial-italic font-semibold text-[#3B8CE5]">
                uma Clínica
              </span>
              , uma Experiência Estética Completa.
            </h2>

            <p className="mt-5 text-base font-medium leading-relaxed text-[#0F172A]">
              A <strong className="font-semibold">Véritas</strong> une{' '}
              <span className="font-editorial-italic font-semibold text-[#3B8CE5]">
                sofisticação, conforto e cuidado
              </span>{' '}
              para transformar sorrisos com excelência.
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.75] text-slate-600">
              Com estrutura moderna, laboratório digital próprio e profissionais altamente qualificados, oferecemos uma experiência odontológica única, voltada para estética, bem-estar e confiança. Cada atendimento é planejado sem pressa para valorizar sua beleza natural e devolver a segurança de sorrir.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-200 pt-6 max-w-lg">
              <div>
                <p className="font-mono text-2xl font-medium text-[#2B7DE0] tabular-nums">+2.400</p>
                <p className="mt-1 text-xs text-slate-500">Sorrisos planejados digitalmente</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium text-[#2B7DE0] tabular-nums">14 dias</p>
                <p className="mt-1 text-xs text-slate-500">Protocolo médio de lentes cerâmicas</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
