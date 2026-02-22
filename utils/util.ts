/**
 * Formats numbers into the Indian numbering system with commas.
 * Example: 1234567 -> 12,34,567
 */
export const formatWithCommas = (num: number | string): string => {
  const value = typeof num === 'string' ? parseFloat(num) : num;
  
  if (isNaN(value)) return "0";

  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0, // Set to 2 if you want to show paise
    useGrouping: true,
  }).format(value);
};