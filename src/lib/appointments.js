import { clinic } from '../content/site.js';

/**
 * Appointment integration point.
 *
 * Set VITE_APPOINTMENT_ENDPOINT in a .env file (see .env.example) to connect
 * the form to a real backend. The endpoint should accept:
 *
 *   POST application/json
 *   { name, phone, email, treatment, date, time, message, consent, submittedAt }
 *
 * and return a 2xx JSON response on success.
 *
 * When no endpoint is configured the form deliberately does NOT pretend that a
 * booking was sent. Instead it shows a clearly labelled demo notice with a
 * prefilled WhatsApp fallback.
 */
export const APPOINTMENT_ENDPOINT = (
  import.meta.env.VITE_APPOINTMENT_ENDPOINT || ''
).trim();

export const isBookingConnected = APPOINTMENT_ENDPOINT.length > 0;

export const TIME_SLOTS = [
  '09:00',
  '09:30',
  '10:00',
  '10:30',
  '11:00',
  '11:30',
  '12:00',
  '12:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
  '17:00',
  '17:30',
];

export function formatTimeLabel(value) {
  if (!value) return '';
  const [hours, minutes] = value.split(':').map(Number);
  const date = new Date(2000, 0, 1, hours, minutes);
  return new Intl.DateTimeFormat('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export function formatDateLabel(value) {
  if (!value) return '';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function buildAppointmentMessage(values) {
  const lines = [
    `Hi ${clinic.name} clinic, I would like to request an appointment.`,
    '',
    `Name: ${values.name}`,
    `Mobile: ${values.phone}`,
    `Email: ${values.email}`,
    `Treatment: ${values.treatment || 'General wellness consultation'}`,
    `Preferred date: ${formatDateLabel(values.date)}`,
    `Preferred time: ${formatTimeLabel(values.time)}`,
  ];

  if (values.message?.trim()) {
    lines.push(`Message: ${values.message.trim()}`);
  }

  lines.push('', 'Please confirm availability. Thank you.');
  return lines.join('\n');
}

export function appointmentWhatsAppUrl(values) {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(
    buildAppointmentMessage(values),
  )}`;
}

export function openAppointmentWhatsApp(values) {
  const opened = window.open(
    appointmentWhatsAppUrl(values),
    '_blank',
    'noopener,noreferrer',
  );
  return opened !== null;
}

export async function submitAppointment(payload) {
  if (!isBookingConnected) {
    const error = new Error('BOOKING_NOT_CONNECTED');
    error.code = 'BOOKING_NOT_CONNECTED';
    throw error;
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(APPOINTMENT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      const error = new Error('REQUEST_FAILED');
      error.code = 'REQUEST_FAILED';
      error.status = response.status;
      throw error;
    }

    return await response.json().catch(() => ({ ok: true }));
  } finally {
    window.clearTimeout(timeout);
  }
}
