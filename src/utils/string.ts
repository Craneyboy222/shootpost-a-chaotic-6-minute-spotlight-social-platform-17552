export const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

export const truncateString = (string: string, length: number): string => {
  return string.length > length ? string.substring(0, length) + '...' : string;
};

export const generateRandomString = (length: number): string => {
  return Math.random().toString(36).substring(2, 2 + length);
};