/* Object utilities */

/**
 * Deep merge two objects.
 * @param target The target object to merge into.
 * @param source The source object to merge from.
 * @returns A new object with merged values.
 */
export function deepMerge(target: any, source: any): any {
  if (typeof target !== 'object' || typeof source !== 'object') {
    throw new Error('Both target and source must be objects');
  }

  const output = { ...target };
  for (const key in source) {
    if (source.hasOwnProperty(key)) {
      if (typeof source[key] === 'object' && source[key] !== null) {
        output[key] = deepMerge(target[key], source[key]);
      } else {
        output[key] = source[key];
      }
    }
  }
  return output;
}

/**
 * Safely access a nested object property.
 * @param obj The object to access.
 * @param path The path of the property to access.
 * @returns The value at the path or undefined.
 */
export function getNestedProperty(obj: any, path: string): any {
  return path.split('.').reduce((o, p) => (o ? o[p] : undefined), obj);
}