const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates whether a contact string is either a valid email address
 * or a Brazilian phone number with 10 to 11 digits (including DDD).
 */
export function isValidContact(value: string): boolean {
  const trimmed = value.trim();
  if (EMAIL_REGEX.test(trimmed)) {
    return true;
  }

  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 11;
}

export function isEmailContact(value: string): boolean {
  return EMAIL_REGEX.test(value.trim());
}
