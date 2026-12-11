import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Calendar,
  Check,
  ExternalLink,
  Home,
  MessageCircle,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { GUESTHOUSES, WHATSAPP_NUMBER_DISPLAY } from '../data/guesthouses';
import { useParallaxMetrics } from '../hooks/useParallaxMetrics';
import {
  buildWhatsAppBookingUrl,
  countNights,
  formatReadableDate,
  getNextDayIsoDate,
  getTodayIsoDate,
} from '../utils/whatsapp';

interface BookingSectionProps {
  selectedGuesthouse: string;
  onSelectGuesthouse: (name: string) => void;
  checkIn: string;
  checkOut: string;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
}

export function BookingSection({
  selectedGuesthouse,
  onSelectGuesthouse,
  checkIn,
  checkOut,
  onCheckInChange,
  onCheckOutChange,
}: BookingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [guests, setGuests] = useState(2);
  const nights = countNights(checkIn, checkOut);

  const { reducedMotion, intensity } = useParallaxMetrics();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const panelY = useTransform(scrollYProgress, [0, 1], [32 * intensity, -20 * intensity]);

  const today = getTodayIsoDate();
  const minCheckOut = checkIn ? getNextDayIsoDate(checkIn) : getNextDayIsoDate(today);

  const activeGuesthouse =
    GUESTHOUSES.find((gh) => gh.name === selectedGuesthouse) ?? GUESTHOUSES[0];

  const handleCheckIn = (value: string) => {
    onCheckInChange(value);
    setError('');
    setSubmittedUrl(null);
  };

  const handleCheckOut = (value: string) => {
    onCheckOutChange(value);
    setError('');
    setSubmittedUrl(null);
  };

  const handleGuesthouseSelect = (name: string) => {
    onSelectGuesthouse(name);
    setError('');
    setSubmittedUrl(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedGuesthouse) {
      setError('Please select a guesthouse to continue.');
      return;
    }
    if (!checkIn) {
      setError('Please select your check-in date.');
      return;
    }
    if (!checkOut) {
      setError('Please select your check-out date.');
      return;
    }
    if (checkOut <= checkIn) {
      setError('Check-out date must be after your check-in date.');
      return;
    }

    setError('');
    const whatsappUrl = buildWhatsAppBookingUrl(selectedGuesthouse, checkIn, checkOut, guests);
    setSubmittedUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EDE6DA] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <motion.div
          style={reducedMotion ? undefined : { y: panelY }}
          initial={reducedMotion ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-[#1C1B19]/10 bg-[#FAF8F4] shadow-[0_28px_72px_rgba(28,27,25,0.09)] lg:grid lg:grid-cols-12"
        >
          {/* Left Editorial Visual Summary */}
          <div className="relative flex flex-col justify-between bg-[#1D1B18] p-6 text-[#FAF8F4] sm:p-9 lg:col-span-5 lg:p-10">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="h-[1px] w-6 bg-[#E5C294]" aria-hidden="true" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5C294]">
                  Direct Inquiry
                </span>
              </div>

              <h2 className="mt-3.5 font-display text-3xl font-bold tracking-[-0.03em] text-white sm:text-4xl">
                Book Your Stay
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/72 sm:text-[15px]">
                Select one of our four guesthouses and your dates to send your booking
                inquiry straight to us on WhatsApp ({WHATSAPP_NUMBER_DISPLAY}).
              </p>
            </div>

            {/* Selected Guesthouse Visual Card */}
            <div className="mt-7 overflow-hidden rounded-3xl border border-white/12 bg-[#282520] p-3">
              <div className="flex items-center gap-4">
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-2xl bg-[#161412] sm:h-24 sm:w-20">
                  <img
                    key={activeGuesthouse.id}
                    src={activeGuesthouse.images[0]}
                    alt={activeGuesthouse.name}
                    className="h-full w-full object-cover transition-opacity duration-500"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C294]">
                    Selected Stay · {activeGuesthouse.number}
                  </span>
                  <p className="mt-1 truncate font-display text-lg font-bold text-white">
                    {activeGuesthouse.name}
                  </p>
                  <p className="mt-0.5 text-xs text-white/65">
                    {checkIn && checkOut && checkOut > checkIn
                      ? `${formatReadableDate(checkIn)} → ${formatReadableDate(checkOut)}`
                      : 'Choose dates to preview inquiry'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Booking Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-8 p-6 sm:p-9 lg:col-span-7 lg:p-11"
          >
            {/* 1. Select Guesthouse */}
            <div>
              <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B655D]">
                <Home className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>1. Select Guesthouse</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {GUESTHOUSES.map((gh) => {
                  const isSelected = selectedGuesthouse === gh.name;
                  return (
                    <button
                      key={gh.id}
                      type="button"
                      onClick={() => handleGuesthouseSelect(gh.name)}
                      aria-pressed={isSelected}
                      className={`group relative flex min-h-[64px] items-center gap-3 rounded-2xl border p-2 pr-3 text-left transition-all duration-200 sm:p-2.5 sm:pr-4 ${
                        isSelected
                          ? 'border-[#1C1B19] bg-[#1C1B19] text-[#FAF8F4] shadow-[0_12px_26px_rgba(28,27,25,0.16)]'
                          : 'border-[#1C1B19]/12 bg-[#F6F2EA]/75 text-[#1C1B19] hover:border-[#1C1B19]/35 hover:bg-[#F6F2EA]'
                      }`}
                    >
                      <img
                        src={gh.images[0]}
                        alt=""
                        loading="lazy"
                        className="hidden h-12 w-12 shrink-0 rounded-xl object-cover min-[400px]:block"
                      />
                      <div className="min-w-0 flex-1">
                        <span
                          className={`block text-[10px] font-semibold tracking-[0.2em] ${
                            isSelected ? 'text-[#E5C294]' : 'text-[#8C8275]'
                          }`}
                        >
                          {gh.number}
                        </span>
                        <span className="mt-0.5 block font-display text-[13.5px] font-semibold leading-tight sm:text-[15px]">
                          {gh.name}
                        </span>
                      </div>

                      <span
                        className={`absolute right-2 top-2 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors sm:static sm:h-6 sm:w-6 ${
                          isSelected
                            ? 'border-[#E5C294] bg-[#E5C294] text-[#1C1B19]'
                            : 'border-[#1C1B19]/20 bg-transparent text-transparent'
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Select Dates */}
            <div>
              <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B655D]">
                <Calendar className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>2. Select Dates</span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label className="block rounded-2xl border border-[#1C1B19]/12 bg-[#F6F2EA]/75 px-4 py-3.5 transition-colors focus-within:border-[#1C1B19] focus-within:bg-white">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8C8275]">
                    Check-in
                  </span>
                  <input
                    type="date"
                    name="checkIn"
                    value={checkIn}
                    min={today}
                    onChange={(e) => handleCheckIn(e.target.value)}
                    required
                    className="mt-1.5 min-h-[28px] w-full bg-transparent font-display text-[15px] font-semibold text-[#1C1B19] focus:outline-none"
                  />
                </label>

                <label className="block rounded-2xl border border-[#1C1B19]/12 bg-[#F6F2EA]/75 px-4 py-3.5 transition-colors focus-within:border-[#1C1B19] focus-within:bg-white">
                  <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#8C8275]">
                    Check-out
                  </span>
                  <input
                    type="date"
                    name="checkOut"
                    value={checkOut}
                    min={minCheckOut}
                    onChange={(e) => handleCheckOut(e.target.value)}
                    required
                    className="mt-1.5 min-h-[28px] w-full bg-transparent font-display text-[15px] font-semibold text-[#1C1B19] focus:outline-none"
                  />
                </label>
              </div>

              {nights > 0 && (
                <p className="mt-3 text-sm font-medium text-[#6B655D]">
                  {nights} {nights === 1 ? 'night' : 'nights'} · {formatReadableDate(checkIn)} →{' '}
                  {formatReadableDate(checkOut)}
                </p>
              )}
            </div>

            {/* 3. Guests */}
            <div>
              <div className="mb-3.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#6B655D]">
                <Users className="h-3.5 w-3.5 text-[#C49A6C]" />
                <span>3. Guests</span>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-[#1C1B19]/12 bg-[#F6F2EA]/75 px-4 py-2.5">
                <span className="font-display text-[15px] font-semibold text-[#1C1B19]">
                  {guests} {guests === 1 ? 'guest' : 'guests'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    disabled={guests <= 1}
                    aria-label="Fewer guests"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1B19]/15 bg-white text-[#1C1B19] transition hover:border-[#1C1B19]/40 disabled:opacity-35"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(12, g + 1))}
                    disabled={guests >= 12}
                    aria-label="More guests"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1C1B19]/15 bg-white text-[#1C1B19] transition hover:border-[#1C1B19]/40 disabled:opacity-35"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Validation Error */}
            {error && (
              <div
                role="alert"
                className="rounded-2xl border border-[#9E3A2B]/25 bg-[#9E3A2B]/8 px-4 py-3 text-sm font-medium text-[#8B2E20]"
              >
                {error}
              </div>
            )}

            {/* Submit Bar */}
            <div className="flex flex-col items-stretch justify-between gap-4 border-t border-[#1C1B19]/10 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-[#6B655D] sm:text-sm">
                Instant WhatsApp inquiry — no account or prepayment needed.
              </p>

              <button
                type="submit"
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#1C1B19] px-8 py-3.5 text-sm font-semibold text-[#FAF8F4] shadow-[0_14px_30px_rgba(28,27,25,0.20)] transition-all duration-300 hover:scale-[1.02] hover:bg-[#2A2825] active:scale-[0.98] sm:shrink-0"
              >
                <MessageCircle className="h-4 w-4 text-[#E5C294]" />
                <span>Book Now</span>
              </button>
            </div>

            {/* Fallback WhatsApp link if browser blocks popup */}
            {submittedUrl && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C49A6C]/35 bg-[#F6F2EA] px-4 py-3 text-xs text-[#1C1B19] sm:text-sm">
                <span>
                  Opening your inquiry in WhatsApp. If it did not open automatically:
                </span>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#1C1B19] underline decoration-[#C49A6C] underline-offset-4"
                >
                  <span>Continue to WhatsApp</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
