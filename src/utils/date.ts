import { format, parseISO } from 'date-fns';

export const formatDate = (date: Date | string, dateFormat: string = 'yyyy-MM-dd'): string => {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, dateFormat);
};

export const calculateTimeDifference = (startDate: Date, endDate: Date): number => {
  return Math.abs(startDate.getTime() - endDate.getTime());
};