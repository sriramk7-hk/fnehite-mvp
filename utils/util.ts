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

export function formatDateWithTime(date: string | Date | undefined) {
  if (!date) return "Invalid date";
  const d = new Date(date);
  const now = new Date();
  const diff = now.getDate() - d.getDate();
  if (diff === 0) return `Today • ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  if (diff === 1) return `Yesterday • ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
  return `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} • ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
}