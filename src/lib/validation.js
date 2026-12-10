const NAME_PATTERN = /^[\p{L}\s.'-]{2,80}$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED = /^\+?[\d\s().-]+$/;

export function localDateInputValue(date = new Date()) {
  const offset = date.getTimezoneOffset();
  const local = new Date(date.getTime() - offset * 60 * 1000);
  return local.toISOString().slice(0, 10);
}

export function maxDateInputValue() {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  return localDateInputValue(date);
}

export function validatePhone(rawValue) {
  const value = rawValue.trim();
  if (!value) return 'Please enter your mobile number.';
  if (!PHONE_ALLOWED.test(value)) {
    return 'Please use digits, spaces, +, - or brackets only.';
  }

  const digits = value.replace(/\D/g, '');
  const hasCountryCode = value.startsWith('+');

  if (digits.length < 10) {
    return 'Please enter a valid mobile number (at least 10 digits).';
  }

  if (digits.length > 15) {
    return 'Please enter a valid mobile number (up to 15 digits).';
  }

  if (!hasCountryCode && digits.length === 10 && !/^[6-9]/.test(digits)) {
    return 'Indian mobile numbers usually begin with 6, 7, 8 or 9.';
  }

  return '';
}

export function validateAppointment(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (!NAME_PATTERN.test(values.name.trim())) {
    errors.name = 'Please enter a valid name (2–80 characters).';
  }

  const phoneError = validatePhone(values.phone);
  if (phoneError) errors.phone = phoneError;

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.treatment) {
    errors.treatment = 'Please choose a preferred treatment.';
  }

  if (!values.date) {
    errors.date = 'Please choose a preferred date.';
  } else {
    const chosen = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const latest = new Date(today);
    latest.setFullYear(latest.getFullYear() + 1);

    if (Number.isNaN(chosen.getTime())) {
      errors.date = 'Please choose a valid date.';
    } else if (chosen < today) {
      errors.date = 'Please choose today or a future date.';
    } else if (chosen > latest) {
      errors.date = 'Please choose a date within the next 12 months.';
    }
  }

  if (!values.time) {
    errors.time = 'Please choose a preferred time.';
  }

  if (values.message && values.message.length > 600) {
    errors.message = 'Please keep your message under 600 characters.';
  }

  if (!values.consent) {
    errors.consent = 'Please confirm that we may contact you about this request.';
  }

  return errors;
}

export function firstErrorField(errors) {
  return Object.keys(errors)[0];
}
