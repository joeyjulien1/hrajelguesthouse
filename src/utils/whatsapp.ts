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
  checkOut: string
): string {
  const formattedCheckIn = formatReadableDate(checkIn) || checkIn;
  const formattedCheckOut = formatReadableDate(checkOut) || checkOut;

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
    'Please let me know about availability and booking details.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildWhatsAppBookingUrl(
  guesthouse: string,
  checkIn: string,
  checkOut: string
): string {
  const message = buildWhatsAppBookingMessage(guesthouse, checkIn, checkOut);
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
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
