import test from 'node:test';
import assert from 'node:assert/strict';
import { buildRequestMessage, whatsappUrl } from './whatsappRequest.js';
import { limits } from '../quote/model.js';

test('message keeps every filled field in order and skips empty optional ones', () => {
  const message = buildRequestMessage('Cotización', [['Nombre', ' Ana '], ['Empresa', ''], ['País', undefined], ['¿Detalle?', 'línea 1\nlínea 2']]);
  assert.equal(message, '*Cotización*\n\n*Nombre:* Ana\n*¿Detalle?* línea 1\nlínea 2');
});
test('link targets the CerTech number and round-trips special characters', () => {
  const text = 'a&text=otro#x ¿ñ? 100% +57\n😀';
  const url = new URL(whatsappUrl(text));
  assert.equal(url.origin + url.pathname, 'https://wa.me/573143608576');
  assert.equal(url.hash, '');
  assert.deepEqual([...url.searchParams], [['text', text]]);
});
test('the longest possible quote stays within a safe link length', () => {
  const rows = Object.entries(limits).map(([key, [, max]]) => [key, 'palabra é '.repeat(max).slice(0, max)]);
  assert.ok(whatsappUrl(buildRequestMessage('Solicitud', rows)).length < 6000);
});
