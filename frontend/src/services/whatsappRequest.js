// Until the API is published, both forms hand the request over to WhatsApp.
// contactService.js and quoteService.js keep the API contract for when it is.
export const WHATSAPP_NUMBER = '573143608576';

const line = (label, value) => `*${label}${label.endsWith('?') ? '' : ':'}* ${String(value).trim()}`;

export function buildRequestMessage(title, rows) {
  return [`*${title}*`, '', ...rows.filter(([, value]) => String(value ?? '').trim()).map(([label, value]) => line(label, value))].join('\n');
}
export function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
// Must run inside the click/submit handler, or browsers block the new tab.
// With noopener the result is always null, so callers also show the link itself.
export function openWhatsApp(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}
