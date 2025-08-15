export const formatCurrency = (amount: number, locale: string = 'en-US', currency: string = 'USD'): string => {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(amount);
};

export const parseCurrency = (currencyString: string): number => {
  return Number(currencyString.replace(/[^0-9.-]+/g, ''));
};