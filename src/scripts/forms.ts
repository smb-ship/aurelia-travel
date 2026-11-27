const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

async function send(endpoint: string | undefined, data: Record<string, string>) {
  if (!endpoint) return { ok: true, demo: true };
  try {
    const r = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
    return { ok: r.ok, demo: false };
  } catch { return { ok: false, demo: false }; }
}
function setErr(form: HTMLFormElement, name: string, msg: string) {
  const el = form.querySelector<HTMLElement>(`[data-err="${name}"]`);
  if (el) el.textContent = msg;
  const field = form.elements.namedItem(name);
  if (field instanceof HTMLElement) field.setAttribute('aria-invalid', String(!!msg));
  return !msg;
}

// Enquiry forms
document.querySelectorAll<HTMLElement>('[data-enquiry-root]').forEach((root) => {
  const form = root.querySelector<HTMLFormElement>('form')!;
  const done = root.querySelector<HTMLElement>('[data-confirm]')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const sel = form.elements.namedItem('destination') as HTMLSelectElement;
  const pre = new URLSearchParams(location.search).get('destination') || form.dataset.default;
  if (pre) sel.value = pre;
  (form.elements.namedItem('start') as HTMLInputElement).min = new Date().toISOString().slice(0, 10);

  form.addEventListener('input', (ev) => { const t = ev.target as HTMLInputElement; if (t.name) setErr(form, t.name, ''); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const v = (k: string) => String(f.get(k) || '').trim();
    const n = Number(v('travelers'));
    const checks = [
      setErr(form, 'name', v('name').length < 2 ? 'Please tell us your name.' : ''),
      setErr(form, 'email', emailRe.test(v('email')) ? '' : 'Please enter a valid email address.'),
      setErr(form, 'destination', v('destination') ? '' : 'Choose a destination, or “Not sure yet”.'),
      setErr(form, 'end', v('start') && v('end') && v('end') < v('start') ? 'Return date must be after departure.' : ''),
      setErr(form, 'travelers', n >= 1 && n <= 30 ? '' : 'Enter between 1 and 30 travellers.'),
      setErr(form, 'message', v('message').length < 10 ? 'Tell us a little more (at least 10 characters).' : ''),
    ];
    if (checks.includes(false)) { form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(); return; }
    const btn = form.querySelector<HTMLButtonElement>('[type=submit]')!;
    const label = btn.textContent;
    btn.disabled = true; btn.textContent = 'Sending…'; status.textContent = '';
    const r = await send(form.dataset.endpoint, Object.fromEntries(f.entries()) as Record<string, string>);
    btn.disabled = false; btn.textContent = label;
    if (!r.ok) { status.textContent = 'Something went wrong. Please try again in a moment.'; return; }
    done.querySelector('[data-name]')!.textContent = v('name').split(' ')[0];
    done.querySelector<HTMLElement>('[data-demo]')!.hidden = !r.demo;
    form.hidden = true; done.hidden = false; done.focus();
  });
});

// Newsletter forms
document.querySelectorAll<HTMLFormElement>('[data-newsletter]').forEach((form) => {
  const msg = form.querySelector<HTMLElement>('[data-msg]')!;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = String(new FormData(form).get('email') || '').trim();
    const input = form.elements.namedItem('email') as HTMLInputElement;
    if (!emailRe.test(email)) { input.setAttribute('aria-invalid', 'true'); msg.textContent = 'Please enter a valid email address.'; input.focus(); return; }
    input.removeAttribute('aria-invalid');
    const r = await send(form.dataset.endpoint, { email });
    msg.textContent = r.ok ? (r.demo ? 'Thank you. This is a demo, so nothing was stored or sent.' : 'Thank you, you’re on the list.') : 'Something went wrong. Please try again.';
    if (r.ok) form.reset();
  });
});
