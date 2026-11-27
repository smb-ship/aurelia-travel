// Generic search + chip filter. Bar: [data-filter-bar][data-target=ID]. Items: #ID > [data-item] with data-text and data-<group>.
document.querySelectorAll<HTMLElement>('[data-filter-bar]').forEach((bar) => {
  const id = bar.dataset.target!;
  const list = document.getElementById(id);
  if (!list) return;
  const items = [...list.querySelectorAll<HTMLElement>('[data-item]')];
  const input = bar.querySelector<HTMLInputElement>('[data-search]');
  const count = document.querySelector<HTMLElement>(`[data-count="${id}"]`);
  const empty = document.querySelector<HTMLElement>(`[data-empty="${id}"]`);
  const params = new URLSearchParams(location.search);
  const state: Record<string, string> = {};
  bar.querySelectorAll<HTMLElement>('[data-group]').forEach((b) => { state[b.dataset.group!] = 'all'; });

  const apply = () => {
    const q = (input?.value || '').trim().toLowerCase();
    let n = 0;
    items.forEach((it) => {
      const okQ = !q || (it.dataset.text || '').includes(q);
      const okG = Object.entries(state).every(([g, v]) => v === 'all' || it.dataset[g] === v);
      it.hidden = !(okQ && okG);
      if (!it.hidden) n++;
    });
    if (count) count.textContent = `${n} ${n === 1 ? 'result' : 'results'}`;
    if (empty) empty.hidden = n !== 0;
  };
  bar.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-group]');
    if (!b) return;
    const g = b.dataset.group!;
    state[g] = b.dataset.value!;
    bar.querySelectorAll<HTMLElement>(`[data-group="${g}"]`).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    apply();
  });
  input?.addEventListener('input', apply);
  if (input && params.get('q')) input.value = params.get('q')!;
  Object.keys(state).forEach((g) => {
    const v = params.get(g);
    if (v) bar.querySelectorAll<HTMLElement>(`[data-group="${g}"]`).forEach((b) => { if (b.dataset.value === v) b.click(); });
  });
  apply();
});
