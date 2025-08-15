/* Address utilities */
/**
 * Validate a postal code based on country-specific rules.
 * @param postalCode The postal code to validate.
 * @param countryCode The country code (e.g., 'US').
 * @returns True if the postal code is valid, false otherwise.
 */
export function validatePostalCode(postalCode: string, countryCode: string): boolean {
  const patterns: { [key: string]: RegExp } = {
    'US': /^[0-9]{5}(-[0-9]{4})?$/,
    'CA': /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/,
  };
  const pattern = patterns[countryCode];
  if (!pattern) {
    throw new Error(`Unsupported country code: ${countryCode}`);
  }
  return pattern.test(postalCode);
}

/**
 * Format an address to a standard format.
 * @param address The address object.
 * @returns A formatted address string.
 */
export function formatAddress(address: { street: string, city: string, state: string, postalCode: string, country: string }): string {
  return `${address.street}, ${address.city}, ${address.state} ${address.postalCode}, ${address.country}`;
}