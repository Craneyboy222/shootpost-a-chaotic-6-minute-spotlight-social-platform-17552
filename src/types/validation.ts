/* Validation types */

/**
 * Represents a validation result.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

/**
 * Validates user input data.
 */
export interface Validator<T> {
  validate(data: T): ValidationResult;
}