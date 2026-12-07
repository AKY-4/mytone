// Cloudflare Pages Function: POST /api/kontakt
// Przyjmuje zgłoszenie z formularza, odsiewa spam, pilnuje limitu wysyłek i wysyła e-mail przez Resend.
//
// Zmienne środowiskowe (Cloudflare Pages → Settings → Variables and Secrets):
//   RESEND_API_KEY  klucz API Resend (sekret)
//   MAIL_TO         adres, na który trafiają zgłoszenia
//   MAIL_FROM       nadawca ze zweryfikowanej domeny, np. "Mytome <formularz@twojadomena.pl>"
//   MAIL_DRY_RUN    "1" = tryb testowy: nic nie wysyła, tylko wypisuje zgłoszenie w logu
// Powiązanie KV (opcjonalne, zalecane):
//   RATE_LIMIT      trwały licznik wysyłek; bez niego limit działa tylko w pamięci jednej instancji

interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
}

interface Env {
  RESEND_API_KEY?: string;
  MAIL_TO?: string;
  MAIL_FROM?: string;
  MAIL_DRY_RUN?: string;
  RATE_LIMIT?: KV;
}

interface Context {
  request: Request;
  env: Env;
}

const LIMIT = 5; // tyle zgłoszeń z jednego adresu IP...
const WINDOW_S = 10 * 60; // ...w ciągu 10 minut
const MIN_FILL_MS = 2000; // człowiek nie wypełni trzech kroków szybciej
const MAX_BODY = 20_000;

const memory = new Map<string, { count: number; reset: number }>();

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
  });

const errorPage = (message: string, status: number) =>
  new Response(
    `<!doctype html><html lang="pl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Nie udało się wysłać | Mytome</title><style>body{margin:0;padding:15vh 1.25rem;background:#F7F6F3;color:#2E3742;font:400 1.125rem/1.6 Arial,sans-serif}main{max-width:34rem;margin:auto}h1{font-size:2rem;line-height:1.2}a{color:inherit;font-weight:700}</style></head><body><main><h1>Nie udało się wysłać wiadomości</h1><p>${message}</p><p><a href="/#kontakt">Wróć do formularza</a></p></main></body></html>`,
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } },
  );

async function hash(value: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)]
    .slice(0, 16)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/** Zwraca true, jeśli zgłoszenie mieści się w limicie, i od razu je zlicza. */
async function withinLimit(ip: string, env: Env): Promise<boolean> {
  const key = `rl:${await hash(`mytome:${ip}`)}`; // w liczniku nie trzymamy samego adresu IP
  const now = Date.now();

  if (env.RATE_LIMIT) {
    const saved = await env.RATE_LIMIT.get(key);
    const entry = saved ? (JSON.parse(saved) as { count: number; reset: number }) : null;
    const fresh = !entry || entry.reset < now;
    const count = fresh ? 1 : entry.count + 1;
    const reset = fresh ? now + WINDOW_S * 1000 : entry.reset;
    if (count > LIMIT) return false;
    await env.RATE_LIMIT.put(key, JSON.stringify({ count, reset }), {
      expirationTtl: Math.max(60, Math.ceil((reset - now) / 1000)),
    });
    return true;
  }

  const entry = memory.get(key);
  if (!entry || entry.reset < now) {
    memory.set(key, { count: 1, reset: now + WINDOW_S * 1000 });
    return true;
  }
  entry.count += 1;
  return entry.count <= LIMIT;
}

export async function onRequestPost({ request, env }: Context): Promise<Response> {
  const url = new URL(request.url);
  const wantsJson = (request.headers.get('accept') || '').includes('application/json');
  const ok = () => (wantsJson ? json({ ok: true }) : Response.redirect(new URL('/dziekujemy/', url).href, 303));
  const fail = (status: number, message: string) =>
    wantsJson ? json({ ok: false, error: message }, status) : errorPage(message, status);

  // Zgłoszenia przyjmujemy tylko z naszej własnej strony.
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return fail(403, 'Formularz można wysłać tylko z naszej strony.');

  if (Number(request.headers.get('content-length') || 0) > MAX_BODY) {
    return fail(413, 'Wiadomość jest za długa. Skróć ją i spróbuj ponownie.');
  }

  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return fail(400, 'Nie udało się odczytać formularza. Spróbuj ponownie.');
  }
  const get = (name: string) => String(data.get(name) ?? '').trim();

  // Pułapki na boty: wypełnione ukryte pole albo formularz wysłany w mgnieniu oka.
  // Botowi odpowiadamy jak po sukcesie, żeby nie próbował dalej.
  const loadedAt = Number(get('t'));
  const tooFast = loadedAt > 0 && Date.now() - loadedAt < MIN_FILL_MS;
  if (get('website') || tooFast) return ok();

  const lead = {
    imie: get('imie').slice(0, 80),
    firma: get('firma').slice(0, 120),
    email: get('email').slice(0, 160),
    telefon: get('telefon').slice(0, 20),
    wiadomosc: get('wiadomosc').slice(0, 2000),
  };

  if (!lead.imie) return fail(422, 'Podaj swoje imię.');
  if (!lead.firma) return fail(422, 'Podaj nazwę firmy.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) return fail(422, 'Sprawdź adres e-mail.');
  if (lead.telefon && !/^[0-9 +()-]{7,20}$/.test(lead.telefon)) return fail(422, 'Sprawdź numer telefonu.');
  if (!get('zgoda')) return fail(422, 'Zaznacz zgodę, żebyśmy mogli Ci odpowiedzieć.');

  const ip = request.headers.get('cf-connecting-ip') || 'nieznany';
  if (!(await withinLimit(ip, env))) {
    return fail(429, 'Za dużo zgłoszeń naraz. Spróbuj ponownie za kilka minut.');
  }

  const text = [
    'Nowe zgłoszenie ze strony Mytome',
    '',
    `Imię: ${lead.imie}`,
    `Firma: ${lead.firma}`,
    `E-mail: ${lead.email}`,
    `Telefon: ${lead.telefon || '(nie podano)'}`,
    '',
    'Wiadomość:',
    lead.wiadomosc || '(brak)',
  ].join('\n');

  if (env.MAIL_DRY_RUN === '1') {
    console.log(`[tryb testowy] e-mail nie został wysłany\n${text}`);
    return ok();
  }

  if (!env.RESEND_API_KEY || !env.MAIL_TO || !env.MAIL_FROM) {
    console.error('Formularz: brakuje RESEND_API_KEY, MAIL_TO lub MAIL_FROM.');
    return fail(500, 'Formularz chwilowo nie działa. Spróbuj ponownie później.');
  }

  const sent = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM,
      to: [env.MAIL_TO],
      reply_to: lead.email,
      subject: `Nowe zgłoszenie: ${lead.firma}`.replace(/[\r\n]+/g, ' '),
      text,
    }),
  });

  if (!sent.ok) {
    console.error(`Formularz: Resend odpowiedział ${sent.status}: ${await sent.text()}`);
    return fail(502, 'Nie udało się wysłać wiadomości. Spróbuj ponownie za chwilę.');
  }

  return ok();
}
