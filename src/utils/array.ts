export const removeDuplicates = <T>(array: T[]): T[] => {
  return Array.from(new Set(array));
};

export const shuffleArray = <T>(array: T[]): T[] => {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
};

export const findCommonElements = <T>(array1: T[], array2: T[]): T[] => {
  return array1.filter(value => array2.includes(value));
};