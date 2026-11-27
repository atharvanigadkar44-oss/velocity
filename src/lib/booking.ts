export interface BookingPayload {
  fullName: string;
  phone: string;
  email: string;
  vehicleModel: string;
  service: string;
  preferredDate: string;
  message: string;
  website?: string; // Honeypot field
}

export interface BookingErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  vehicleModel?: string;
  service?: string;
  preferredDate?: string;
}

export interface BookingResult {
  ok: boolean;
  mode: 'demo' | 'live' | 'rejected';
  message: string;
  errors?: BookingErrors;
}

export function getMinBookingDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGITS_RE = /[\d]/g;

export function validateBooking(payload: BookingPayload, now: Date = new Date()): BookingErrors {
  const errors: BookingErrors = {};

  if (!payload.fullName || payload.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = (payload.phone || '').match(PHONE_DIGITS_RE)?.length ?? 0;
  if (!payload.phone || digits < 7 || digits > 15) {
    errors.phone = 'Please enter a valid contact phone number (7 to 15 digits).';
  }

  if (!payload.email || !EMAIL_RE.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.vehicleModel || payload.vehicleModel.trim().length < 2) {
    errors.vehicleModel = 'Please enter your vehicle make, model, and year.';
  }

  if (!payload.service || payload.service.trim().length === 0) {
    errors.service = 'Please select the primary service you require.';
  }

  const minDate = getMinBookingDate(now);
  if (!payload.preferredDate) {
    errors.preferredDate = 'Please select a preferred studio date.';
  } else if (payload.preferredDate < minDate) {
    errors.preferredDate = `Preferred date must be ${minDate} or later.`;
  }

  return errors;
}

export async function submitBooking(payload: BookingPayload, now: Date = new Date()): Promise<BookingResult> {
  if (payload.website && payload.website.trim().length > 0) {
    return {
      ok: false,
      mode: 'rejected',
      message: 'Submission could not be verified.'
    };
  }

  const errors = validateBooking(payload, now);
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      mode: 'demo',
      message: 'Please review the highlighted fields before submitting.',
      errors
    };
  }

  // TODO: Replace this demo stub with your live booking endpoint:
  // const response = await fetch('/api/bookings', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify(payload)
  // });
  return {
    ok: true,
    mode: 'demo',
    message: 'Demo mode: this request was not sent.'
  };
}
