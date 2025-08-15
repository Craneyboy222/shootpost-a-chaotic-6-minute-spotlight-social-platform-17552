/* Phone utilities */
import { parsePhoneNumberFromString } from 'libphonenumber-js';

/**
 * Validate a phone number.
 * @param phoneNumber The phone number to validate.
 * @param countryCode The country code (e.g., 'US').
 * @returns True if the phone number is valid, false otherwise.
 */
export function validatePhoneNumber(phoneNumber: string, countryCode: string): boolean {
  const number = parsePhoneNumberFromString(phoneNumber, countryCode);
  return number ? number.isValid() : false;
}

/**
 * Format a phone number to international format.
 * @param phoneNumber The phone number to format.
 * @param countryCode The country code (e.g., 'US').
 * @returns The formatted phone number.
 */
export function formatPhoneNumber(phoneNumber: string, countryCode: string): string {
  const number = parsePhoneNumberFromString(phoneNumber, countryCode);
  if (number) {
    return number.formatInternational();
  }
  throw new Error('Invalid phone number');
}