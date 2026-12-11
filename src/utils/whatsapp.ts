import { WHATSAPP_BASE_URL } from '../data/guesthouses';

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function buildWhatsAppBookingMessage(
  guesthouse: string,
  checkIn: string,
  checkOut: string,
  guests?: number
): string {
  const formattedCheckIn = formatReadableDate(checkIn) || checkIn;
  const formattedCheckOut = formatReadableDate(checkOut) || checkOut;
  const nights = countNights(checkIn, checkOut);

  return [
    'Hello Hrajel Guesthouses!',
    '',
    'I would like to make a booking inquiry.',
    '',
    `Guesthouse: ${guesthouse}`,
    '',
    `Check-in: ${formattedCheckIn}`,
    '',
    `Check-out: ${formattedCheckOut}`,
    '',
    ...(nights > 0 ? [`Nights: ${nights}`, ''] : []),
    ...(guests ? [`Guests: ${guests}`, ''] : []),
    'Please let me know about availability and booking details.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildWhatsAppBookingUrl(
  guesthouse: string,
  checkIn: string,
  checkOut: string,
  guests?: number
): string {
  const message = buildWhatsAppBookingMessage(guesthouse, checkIn, checkOut, guests);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function countNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const [y1, m1, d1] = checkIn.split('-').map(Number);
  const [y2, m2, d2] = checkOut.split('-').map(Number);
  const diff = Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1);
  return Math.max(0, Math.round(diff / 86400000));
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getNextDayIsoDate(isoDate: string): string {
  if (!isoDate) return getTodayIsoDate();
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + 1);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
