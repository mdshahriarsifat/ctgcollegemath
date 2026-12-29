(() => {
const main = document.getElementById('pageContainer');
let all = [], failed = false, loaded = false;
const css = `.nx{max-width:1100px;margin:0 auto;padding:16px;color:#061E45}.nx-hero{background:#061E45;color:#fff;border-radius:16px;padding:32px 28px 56px;border-bottom:5px solid #007A33}.nx-hero small{letter-spacing:.14em;font-weight:700;color:#8fe0b0}.nx-hero h1{color:#fff;margin:6px 0}.nx-box{background:#fff;border:1px solid #e3e8f0;border-radius:12px;box-shadow:0 8px 22px rgba(8,40,91,.08)}.nx-search{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:12px;align-items:end;margin:-32px 18px 0;padding:16px;position:relative}.nx label{display:grid;gap:4px;font-size:.8rem;font-weight:600}.nx input,.nx select,.nx button{font:inherit;padding:9px 12px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;color:#061E45;min-width:0}.nx button{cursor:pointer}.nx button.on,.nx .go{background:#007A33;border-color:#007A33;color:#fff}.nx-bar{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;align-items:center;margin:20px 0}.nx-row{display:flex;gap:16px;align-items:center;padding:14px 16px;margin-bottom:12px}.nx-date{width:68px;flex:none;text-align:center;background:#e8f5ee;border-radius:10px;padding:8px 0;font-size:.75rem}.nx-date b{display:block;font-size:1.5rem;line-height:1.1}.nx-mid{flex:1;min-width:0;overflow-wrap:anywhere}.nx-mid span{display:block;font-size:.82rem;color:#5b6b85}.nx a{color:#061E45;font-weight:700;text-decoration:none}.nx .view{border:1px solid #007A33;color:#007A33;border-radius:8px;padding:7px 14px}.nx .type{background:#eef2f9;border-radius:6px;padding:4px 8px;font-size:.72rem;font-weight:700}.nx-table{overflow-x:auto}.nx table{width:100%;border-collapse:collapse}.nx th,.nx td{text-align:left;padding:11px 12px;border-bottom:1px solid #e3e8f0}.nx p.body{white-space:pre-wrap}@media(max-width:700px){.nx-search{grid-template-columns:1fr 1fr;margin:-32px 8px 0}.nx-search .wide,.nx-search .go{grid-column:1/-1}.nx-row{flex-wrap:wrap}}`;

function build(root) {
  let routine = root.dataset.sub === 'Routine', table = false, per = 10, page = 0, cls = '', q = '', from = '', to = '';
  root.className = 'nx'; el('style', css, root);
  const hero = el('div', '', root); hero.className = 'nx-hero';
  el('small', 'DEPARTMENT OF MATHEMATICS', hero); el('h1', 'Notice Board', hero); el('p', 'Official announcements and class or examination routines.', hero);
  const form = el('form', '', root); form.className = 'nx-box nx-search';
  const field = (text, type, cls) => { const l = el('label', text, form); if (cls) l.className = cls; const i = el('input', '', l); i.type = type; return i; };
  const s = field('Title or number', 'search', 'wide'), f = field('From date', 'date'), t = field('To date', 'date');
  el('button', 'Search', form).className = 'go';
  const bar = el('div', '', root); bar.className = 'nx-bar';
  const left = el('div', '', bar), right = el('div', '', bar), out = el('div', '', root);
  const tabs = [['All notices', false], ['Routine', true]].map(([name, v]) => { const b = el('button', name, left); b.onclick = () => { routine = v; page = 0; draw(); }; return [b, v]; });
  tabs[1][0].textContent = '📅 Routine'; tabs[1][0].style.cssText = 'margin-left:14px;border:2px solid #007A33;font-weight:700';
  const classes = el('div', '', root); root.insertBefore(classes, out); classes.style.marginBottom = '14px';
  const chips = ['', 'Honours 1st Year', 'Honours 2nd Year', 'Honours 3rd Year', 'Honours 4th Year', 'Masters 1st Year', 'Masters 2nd Year'].map(v => { const b = el('button', v || 'All classes', classes); b.style.margin = '0 6px 6px 0'; b.onclick = () => { cls = v; page = 0; draw(); }; return [b, v]; });
  const count = el('span', '', left); count.style.marginLeft = '10px';
  const views = [['Card', false], ['Table', true]].map(([name, v]) => { const b = el('button', name, right); b.onclick = () => { table = v; draw(); }; return [b, v]; });
  const sel = el('select', '', right); sel.ariaLabel = 'Per page';
  for (const n of [10, 20, 50]) el('option', n + ' per page', sel).value = n;
  sel.onchange = () => { per = +sel.value; page = 0; draw(); };
  form.onsubmit = e => { e.preventDefault(); q = s.value.trim().toLowerCase(); from = f.value; to = t.value; page = 0; draw(); };

  function link(parent, n, text, cls) { if (!n.url) return el('span', text, parent); const a = el('a', text, parent); a.href = n.url; a.target = '_blank'; a.rel = 'noopener'; if (cls) a.className = cls; return a; }
  function draw() {
    classes.hidden = !routine; chips.forEach(([b, v]) => b.classList.toggle('on', v === cls)); tabs.forEach(([b, v]) => b.classList.toggle('on', v === routine)); views.forEach(([b, v]) => b.classList.toggle('on', v === table));
    out.textContent = '';
    if (failed || !loaded) { el('p', failed ? 'Notices could not be loaded. Refresh to try again.' : 'Loading…', out); return; }
    const list = all.filter(n => (!routine || (n.category || '').startsWith('Routine')) && (!routine || !cls || n.category === 'Routine - ' + cls) && (!q || n.title.toLowerCase().includes(q) || String(n.no) === q) && (!from || n.published_on >= from) && (!to || n.published_on <= to));
    count.textContent = `${list.length} result${list.length === 1 ? '' : 's'}`;
    if (!list.length) { el('p', 'No notices found.', out); return; }
    page = Math.min(page, Math.ceil(list.length / per) - 1);
    let tbody;
    if (table) {
      const w = el('div', '', out); w.className = 'nx-box nx-table'; const tb = el('table', '', w), h = el('tr', '', el('thead', '', tb));
      for (const x of ['No.', 'Title', 'Date', 'File']) el('th', x, h);
      tbody = el('tbody', '', tb);
    }
    for (const n of list.slice(page * per, (page + 1) * per)) {
      const [y, m, d] = (n.published_on || '--').split('-');
      if (table) {
        const tr = el('tr', '', tbody); el('td', String(n.no), tr); link(el('td', '', tr), n, n.title); el('td', `${d}/${m}/${y}`, tr);
        const c = el('td', '', tr); n.url ? link(c, n, `View ${n.type}`) : el('span', '—', c); continue;
      }
      const row = el('div', '', out); row.className = 'nx-box nx-row';
      const date = el('div', '', row); date.className = 'nx-date'; el('b', d, date); el('div', new Date(2000, m - 1).toLocaleString('en', { month: 'short' }), date); el('div', y, date);
      const mid = el('div', '', row); mid.className = 'nx-mid'; link(mid, n, n.title);
      el('span', `Notice no. ${n.no} · ${d}/${m}/${y} · ${n.url ? '1 file' : 'No file'}`, mid);
      if (n.body) { const dt = el('details', '', mid); el('summary', 'Read notice', dt); el('p', n.body, dt).className = 'body'; }
      if (n.url) { el('b', n.type, row).className = 'type'; link(row, n, 'View', 'view'); }
    }
    const pages = Math.ceil(list.length / per);
    if (pages > 1) for (let i = 0; i < pages; i++) { const b = el('button', String(i + 1), out); if (i === page) b.className = 'on'; b.onclick = () => { page = i; draw(); }; }
  }
  root.redraw = draw; draw();
}
const mount = () => { const root = document.getElementById('noticeRoot'); if (root && !root.redraw) build(root); };
new MutationObserver(mount).observe(main, { childList: true }); mount();
(async () => {
  const { data, error } = await db.from('notices').select('title,body,category,file_path,published_on,expires_on').eq('status', 'published').order('published_on', { ascending: false }).order('created_at', { ascending: false }).limit(1000);
  loaded = true; failed = !!error;
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
  all = (data || []).filter(n => !n.expires_on || n.expires_on >= today).map((n, i) => ({ ...n, no: i + 1, url: n.file_path && db.storage.from('department-public').getPublicUrl(n.file_path).data.publicUrl, type: /\.pdf$/i.test(n.file_path || '') ? 'PDF' : 'IMG' }));
  document.getElementById('noticeRoot')?.redraw?.();
})();
})();
