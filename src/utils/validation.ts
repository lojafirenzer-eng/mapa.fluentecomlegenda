export interface CustomerFormData {
  fullName: string;
  email: string;
  whatsapp: string;
  cpf: string;
}

export type CustomerFieldErrors = Partial<Record<keyof CustomerFormData, string>>;

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, '');
}

export function formatWhatsAppMask(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function formatCpfMask(value: string): string {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`;
}

export function isValidFullName(name: string): boolean {
  const normalized = name.trim().replace(/\s+/g, ' ');
  if (normalized.length < 4 || normalized.length > 120) return false;
  const parts = normalized.split(' ').filter((part) => part.length >= 2);
  return parts.length >= 2;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 180) return false;
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/.test(
    trimmed,
  );
}

const VALID_BR_DDDS = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19,
  21, 22, 24, 27, 28,
  31, 32, 33, 34, 35, 37, 38,
  41, 42, 43, 44, 45, 46, 47, 48, 49,
  51, 53, 54, 55,
  61, 62, 63, 64, 65, 66, 67, 68, 69,
  71, 73, 74, 75, 77, 79,
  81, 82, 83, 84, 85, 86, 87, 88, 89,
  91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

export function isValidWhatsApp(phone: string): boolean {
  const digits = onlyDigits(phone);
  if (digits.length !== 10 && digits.length !== 11) return false;
  const ddd = Number(digits.slice(0, 2));
  if (!VALID_BR_DDDS.has(ddd)) return false;
  if (/^(\d)\1+$/.test(digits)) return false;
  if (digits.length === 11 && digits[2] !== '9') return false;
  return true;
}

export function isValidCpf(cpf: string): boolean {
  const digits = onlyDigits(cpf);
  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  let sum1 = 0;
  for (let i = 0; i < 9; i++) {
    sum1 += Number(digits[i]) * (10 - i);
  }
  let check1 = (sum1 * 10) % 11;
  if (check1 === 10) check1 = 0;
  if (check1 !== Number(digits[9])) return false;

  let sum2 = 0;
  for (let i = 0; i < 10; i++) {
    sum2 += Number(digits[i]) * (11 - i);
  }
  let check2 = (sum2 * 10) % 11;
  if (check2 === 10) check2 = 0;
  return check2 === Number(digits[10]);
}

export function validateCustomerForm(data: CustomerFormData): CustomerFieldErrors {
  const errors: CustomerFieldErrors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'Informe seu nome completo.';
  } else if (!isValidFullName(data.fullName)) {
    errors.fullName = 'Digite nome e sobrenome.';
  }

  if (!data.email.trim()) {
    errors.email = 'Informe seu e-mail.';
  } else if (!isValidEmail(data.email)) {
    errors.email = 'Digite um e-mail válido (ex.: nome@dominio.com).';
  }

  if (!onlyDigits(data.whatsapp)) {
    errors.whatsapp = 'Informe seu WhatsApp com DDD.';
  } else if (!isValidWhatsApp(data.whatsapp)) {
    errors.whatsapp = 'Digite um WhatsApp válido com DDD (ex.: (11) 99999-9999).';
  }

  if (!onlyDigits(data.cpf)) {
    errors.cpf = 'Informe seu CPF.';
  } else if (!isValidCpf(data.cpf)) {
    errors.cpf = 'CPF inválido. Confira os 11 números informados.';
  }

  return errors;
}

export const ALLOWED_UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

export type UtmParams = Partial<Record<(typeof ALLOWED_UTM_KEYS)[number], string>>;

export function extractUtmsFromSearch(search: string): UtmParams {
  const params = new URLSearchParams(search);
  const utms: UtmParams = {};

  for (const key of ALLOWED_UTM_KEYS) {
    const raw = params.get(key);
    if (raw && raw.trim().length > 0) {
      utms[key] = raw.trim().slice(0, 120);
    }
  }

  return utms;
}

export function buildUtmQueryString(search: string): string {
  const utms = extractUtmsFromSearch(search);
  const entries = Object.entries(utms);
  if (entries.length === 0) return '';
  const qs = new URLSearchParams();
  for (const [key, value] of entries) {
    if (value) qs.set(key, value);
  }
  const encoded = qs.toString();
  return encoded ? `?${encoded}` : '';
}
