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
  const isSameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  const isYesterday = (() => { const y = new Date(now); y.setDate(y.getDate() - 1); return d.getFullYear() === y.getFullYear() && d.getMonth() === y.getMonth() && d.getDate() === y.getDate(); })();
  const isSameYear = d.getFullYear() === now.getFullYear();
  const time = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  if (isSameDay) return `Today • ${time}`;
  if (isYesterday) return `Yesterday • ${time}`;
  const dateOpts: Intl.DateTimeFormatOptions = isSameYear
    ? { month: 'short', day: 'numeric' }
    : { month: 'short', day: 'numeric', year: 'numeric' };
  return `${d.toLocaleDateString([], dateOpts)} • ${time}`;
}

export const getMaskedPAN = (p?: string, masked?: boolean) => {
  if (!p) return 'Not provided';
  if (!masked) return p;
  if (p.length <= 4) return '****';
  const start = p.slice(0, 3);
  const end = p.slice(-2);
  return `${start}*****${end}`;
};

export const getMaskedAccount = (acct?: string, masked?: boolean) => {
    if (!acct) return 'Not provided';
    if (!masked) return acct;
    const last = acct.slice(-4);
    return `**** **** ${last}`;
  };

/**
 * Returns a foreground color for a given status string.
 * Covers success/fail/pending and their common synonyms.
 */
export const getStatusColor = (status: string | undefined | null): string => {
  const s = (status || '').toLowerCase();
  if (s.includes('success') || s.includes('completed') || s.includes('confirmed') || s.includes('paid')) return '#16a34a';
  if (s.includes('fail') || s.includes('cancelled') || s.includes('rejected') || s.includes('error')) return '#EF4444';
  if (s.includes('pending') || s.includes('processing') || s.includes('review') || s.includes('submitted')) return '#f59e0b';
  return '#6b7280';
};

/**
 * Returns a light background tint matching the status for pill/badge backgrounds.
 */
export const getStatusBg = (status: string | undefined | null): string => {
  const s = (status || '').toLowerCase();
  if (s.includes('success') || s.includes('completed') || s.includes('confirmed') || s.includes('paid')) return '#dcfce7';
  if (s.includes('fail') || s.includes('cancelled') || s.includes('rejected') || s.includes('error')) return '#fef2f2';
  if (s.includes('pending') || s.includes('processing') || s.includes('review') || s.includes('submitted')) return '#fef3c7';
  return '#f3f4f6';
};