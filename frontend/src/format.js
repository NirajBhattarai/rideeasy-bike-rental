// <input type="datetime-local"> gives local time without a zone ("2027-01-10T09:00").
// The API expects ISO 8601 in UTC, so convert before sending.
export function localInputToIso(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

export const formatMoney = (amount) => `$${Number(amount).toFixed(2)}`;

export const formatDateTime = (iso) =>
  new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
