import { Calendar, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  AVAILABLE_TIME_SLOTS,
  BOOKING_OBJECTIVES,
  SPECIALISTS,
} from '../data/clinicData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialObjective?: string;
}

function getNextBusinessDays(count: number) {
  const days: { iso: string; weekday: string; dayNum: string; month: string }[] = [];
  const cursor = new Date();
  cursor.setDate(cursor.getDate() + 1);
  const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

  while (days.length < count) {
    const dow = cursor.getDay();
    if (dow !== 0 && dow !== 6) {
      days.push({
        iso: cursor.toISOString().slice(0, 10),
        weekday: weekdays[dow],
        dayNum: String(cursor.getDate()).padStart(2, '0'),
        month: months[cursor.getMonth()],
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

function formatBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function BookingModal({ isOpen, onClose, initialObjective }: BookingModalProps) {
  const businessDays = useMemo(() => getNextBusinessDays(5), []);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [objective, setObjective] = useState(BOOKING_OBJECTIVES[0]);
  const [doctor, setDoctor] = useState('Primeiro horário disponível');
  const [selectedDate, setSelectedDate] = useState(businessDays[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState(AVAILABLE_TIME_SLOTS[1]);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [protocolCode, setProtocolCode] = useState<string | null>(null);

  useEffect(() => {
    if (initialObjective) {
      setObjective(initialObjective);
    }
  }, [initialObjective]);

  const selectedDateObj = businessDays.find((d) => d.iso === selectedDate) ?? businessDays[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const digits = phone.replace(/\D/g, '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (fullName.trim().length < 3) {
      setFormError('Por favor, informe seu nome completo.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Informe um WhatsApp ou telefone válido com DDD.');
      return;
    }
    if (!emailValid) {
      setFormError('Informe um e-mail válido para confirmação.');
      return;
    }

    setProtocolCode(`VR-${Math.floor(100000 + Math.random() * 900000)}`);
  };

  const handleResetAndClose = () => {
    setProtocolCode(null);
    setStep(1);
    setFullName('');
    setPhone('');
    setEmail('');
    setFormError(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-[24px] bg-white p-7 shadow-2xl sm:p-9"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-semibold text-[#2B7DE0]">Agendamento Online</p>
                <h2 id="booking-modal-title" className="text-xl font-bold text-[#0F172A]">
                  Reserve sua Avaliação Estética
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fechar janela de agendamento"
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:text-[#0F172A] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {protocolCode ? (
              <div className="py-6">
                <div className="flex items-center gap-2.5 text-[#2B7DE0]">
                  <CheckCircle2 className="h-6 w-6" />
                  <span className="text-sm font-semibold">Pré-agendamento confirmado</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Recebemos sua solicitação, <strong className="text-[#0F172A]">{fullName.split(' ')[0]}</strong>. Nosso concierge entrará em contato via WhatsApp em até 30 minutos úteis.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 rounded-2xl bg-[#F4F9FF] p-5 border border-[#4A99EC]/15 text-sm">
                  <div>
                    <p className="text-xs text-slate-500">Protocolo</p>
                    <p className="mt-0.5 font-mono font-semibold text-[#0F172A]">{protocolCode}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Data e Horário</p>
                    <p className="mt-0.5 font-mono font-semibold text-[#0F172A]">
                      {selectedDateObj?.dayNum} {selectedDateObj?.month} · {selectedTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Procedimento</p>
                    <p className="mt-0.5 font-medium text-[#0F172A]">{objective}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Especialista</p>
                    <p className="mt-0.5 font-medium text-[#0F172A]">{doctor}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="mt-7 flex h-11 w-full items-center justify-center rounded-full bg-[#4A99EC] text-sm font-semibold text-white hover:bg-[#2B7DE0] cursor-pointer"
                >
                  Concluir
                </button>
              </div>
            ) : (
              <div className="mt-5">
                {/* Stepper */}
                <div className="flex items-center gap-4 text-xs font-medium mb-6">
                  {[
                    { num: 1, label: 'Procedimento' },
                    { num: 2, label: 'Data & Hora' },
                    { num: 3, label: 'Contato' },
                  ].map((s) => (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => {
                        if (s.num <= step) setStep(s.num as 1 | 2 | 3);
                      }}
                      className={`flex items-center gap-2 cursor-pointer ${
                        step === s.num ? 'text-[#2B7DE0] font-semibold' : 'text-slate-400'
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 items-center justify-center rounded-full font-mono text-[11px] ${
                          step === s.num
                            ? 'bg-[#4A99EC] text-white'
                            : step > s.num
                            ? 'bg-[#EBF4FF] text-[#2B7DE0]'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span>{s.label}</span>
                    </button>
                  ))}
                </div>

                {step === 1 && (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-semibold text-slate-600">Objetivo principal</p>
                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {BOOKING_OBJECTIVES.map((obj) => (
                          <button
                            key={obj}
                            type="button"
                            onClick={() => setObjective(obj)}
                            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-colors cursor-pointer ${
                              objective === obj
                                ? 'border-[#4A99EC] bg-[#EBF4FF] text-[#2B7DE0]'
                                : 'border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            {obj}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="modal-doctor" className="block text-xs font-semibold text-slate-600">
                        Especialista preferencial
                      </label>
                      <select
                        id="modal-doctor"
                        value={doctor}
                        onChange={(e) => setDoctor(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0F172A] focus:border-[#4A99EC] focus:outline-none"
                      >
                        <option value="Primeiro horário disponível">Primeiro horário disponível</option>
                        {SPECIALISTS.map((d) => (
                          <option key={d.id} value={d.name}>
                            {d.name} ({d.cro})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-6 text-xs font-semibold text-white cursor-pointer"
                      >
                        <span>Escolher Horário</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                        <Calendar className="h-3.5 w-3.5 text-[#4A99EC]" />
                        <span>Dias disponíveis</span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-5 gap-2">
                        {businessDays.map((day) => {
                          const active = day.iso === selectedDate;
                          return (
                            <button
                              key={day.iso}
                              type="button"
                              onClick={() => setSelectedDate(day.iso)}
                              className={`flex flex-col items-center rounded-xl border py-2.5 transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#4A99EC] bg-[#4A99EC] text-white'
                                  : 'border-slate-200 text-[#0F172A] hover:border-slate-300'
                              }`}
                            >
                              <span className={`text-[10px] ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                                {day.weekday}
                              </span>
                              <span className="font-mono text-sm font-bold tabular-nums">{day.dayNum}</span>
                              <span className={`text-[10px] ${active ? 'text-blue-100' : 'text-slate-400'}`}>
                                {day.month}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-600">Horário</p>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {AVAILABLE_TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTime(slot)}
                            className={`h-10 rounded-full border px-4 font-mono text-xs font-medium tabular-nums cursor-pointer ${
                              selectedTime === slot
                                ? 'border-[#4A99EC] bg-[#EBF4FF] text-[#2B7DE0]'
                                : 'border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-semibold text-slate-500 hover:text-[#0F172A] cursor-pointer"
                      >
                        Voltar
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-6 text-xs font-semibold text-white cursor-pointer"
                      >
                        <span>Seus Dados</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="modal-name" className="block text-xs font-semibold text-slate-600">
                        Nome completo
                      </label>
                      <input
                        id="modal-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ex.: Camila Mendonça"
                        className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0F172A] focus:border-[#4A99EC] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label htmlFor="modal-phone" className="block text-xs font-semibold text-slate-600">
                          WhatsApp
                        </label>
                        <input
                          id="modal-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(formatBrazilianPhone(e.target.value))}
                          placeholder="(11) 99999-9999"
                          className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 font-mono text-sm text-[#0F172A] focus:border-[#4A99EC] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="modal-email" className="block text-xs font-semibold text-slate-600">
                          E-mail
                        </label>
                        <input
                          id="modal-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="voce@email.com"
                          className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 px-3.5 text-sm text-[#0F172A] focus:border-[#4A99EC] focus:outline-none"
                        />
                      </div>
                    </div>

                    {formError && (
                      <p role="alert" className="rounded-xl bg-red-50 px-3.5 py-2 text-xs font-medium text-red-600">
                        {formError}
                      </p>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs font-semibold text-slate-500 hover:text-[#0F172A] cursor-pointer"
                      >
                        Voltar
                      </button>
                      <button
                        type="submit"
                        className="inline-flex h-11 items-center rounded-full bg-gradient-to-r from-[#53A8F7] to-[#2B7DE0] px-7 text-xs font-semibold text-white shadow-md shadow-[#4A99EC]/25 cursor-pointer"
                      >
                        Confirmar Avaliação
                      </button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
