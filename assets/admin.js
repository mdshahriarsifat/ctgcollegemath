const $ = id => document.getElementById(id), say = t => $('msg').textContent = t;
const ok = ({ data, error }) => { if (error) throw error; return data; };
const guard = fn => async e => { e?.preventDefault(); say('Working…'); try { await fn(e); } catch (x) { say(x.message); } };
const btn = (text, parent, fn, cls) => { const b = el('button', text, parent); b.type = 'button'; if (cls) b.className = cls; b.onclick = guard(fn); return b; };
let phone = false, role = '', uid = '';
const who = () => phone ? { phone: '+' + $('who').value.replace(/\D/g, '') } : { email: $('who').value.trim() };
for (const [id, v] of [['byEmail', false], ['byPhone', true]]) $(id).onclick = () => {
  phone = v; $('byEmail').classList.toggle('on', !v); $('byPhone').classList.toggle('on', v); $('who').value = ''; $('who').placeholder = v ? '8801XXXXXXXXX' : 'name@example.com'; $('reset').hidden = true;
};
$('login').onsubmit = guard(async () => { ok(await db.auth.signInWithPassword({ ...who(), password: $('pw').value })); await start(); });
$('forgot').onclick = guard(async () => {
  if (!$('who').value) throw Error('Enter your email or WhatsApp number first.');
  ok(phone ? await db.auth.signInWithOtp({ ...who(), options: { channel: 'whatsapp', shouldCreateUser: false } }) : await db.auth.resetPasswordForEmail(who().email));
  $('reset').hidden = false; say('If the account exists, a code has been sent.');
});
let verified = false;
$('reset').onsubmit = guard(async () => {
  if (!verified) { ok(await db.auth.verifyOtp({ ...who(), token: $('code').value.trim(), type: phone ? 'sms' : 'recovery' })); verified = true; }
  ok(await db.auth.updateUser({ password: $('npw').value })); $('reset').hidden = true; await start();
});
$('out').onclick = async () => { await db.auth.signOut(); location.reload(); };

const F = 'super_admin', S = 'department_staff', C = 'content_editor';
const TABLES = {
  notices: ['Notices', [F, S, C], 'title', ['title', 'body:area', 'category:,Routine', 'status:published,draft,archived', 'published_on:date', 'file_path:file']],
  gallery_items: ['Gallery', [F, C], 'title', ['title', 'caption:area', 'image_path:file']],
  teachers: ['Teachers', [F], 'name', ['name', 'role', 'id_no', 'joined', 'details:area', 'row_no:number', 'sort:number', 'photo:file']],
  site_text: ['Website text', [F], 'key', ['key:' + ['welcome', 'about', ...Object.keys(INTRO), ...Object.keys(TEXT).filter(k => !(k in INTRO))].join(','), 'value:area']]
};
async function start() {
  const { data: { user } } = await db.auth.getUser(); if (!user) return say('');
  const p = ok(await db.from('profiles').select('role,is_active').eq('id', user.id).maybeSingle());
  if (!p?.is_active || ![F, S, C].includes(p.role)) { await db.auth.signOut(); return say('This account has no admin access.'); }
  role = p.role; uid = user.id; $('auth').hidden = true; $('panel').hidden = false; say('');
  $('role').textContent = { [F]: 'Full Admin', [S]: 'Department staff', [C]: 'Notice & Gallery Manager' }[role];
  const tabs = Object.entries(TABLES).filter(([, t]) => t[1].includes(role)).map(([k, t]) => [t[0], () => list(k)]);
  if (role !== C) tabs.push(['Results', results], ['Messages', inbox]);
  if (role === F) tabs.push(['Activity & versions', history]);
  $('tabs').textContent = '';
  for (const [name, fn] of tabs) btn(name, $('tabs'), async e => { for (const b of $('tabs').children) b.classList.toggle('on', b === e.target); await fn(); say(''); }, 'alt');
  await list('notices');
}
const view = () => { $('view').textContent = ''; return $('view'); };
async function list(k) {
  const [title, , label] = TABLES[k], rows = ok(await db.from(k).select('*').limit(500)), v = view();
  el('h2', title, v); btn('+ Add new', v, () => edit(k, {}));
  for (const r of rows.reverse()) { const d = el('div', '', v); el('span', r[label] + ' ', d); btn('Edit', d, () => edit(k, r), 'alt'); btn('Delete', d, async () => {
    if (!confirm(`Delete "${r[label]}"? A Full Admin can restore it from version history.`)) return;
    if (!ok(await db.from(k).delete().eq('id', r.id).select('id')).length) throw Error('Not permitted.');
    await list(k); say('Deleted.');
  }, 'alt'); }
}
function edit(k, row) {
  const v = view(), form = el('form', '', v), inputs = {}; say('');
  for (const spec of TABLES[k][3]) {
    const [name, type = 'text'] = spec.split(':'), wrap = el('label', name.replace('_', ' '), form), options = spec.includes(',');
    const i = el(type === 'area' ? 'textarea' : options ? 'select' : 'input', '', wrap); inputs[name] = i;
    if (options) for (const o of type.split(',')) el('option', o || 'Notice', i).value = o; else if (type !== 'area') i.type = type; else i.rows = 6;
    if (type !== 'file') i.value = row[name] ?? (options ? type.split(',')[0] : name === 'published_on' ? new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' }) : '');
    else if (row[name]) el('small', 'Current file: ' + row[name], wrap);
    i.required = ['title', 'name', 'key', 'value'].includes(name);
  }
  if (k === 'site_text' && !row.id) inputs.key.onchange = () => inputs.value.value = TEXT[inputs.key.value] || INTRO[inputs.key.value] || '';
  el('button', 'Save', form); btn('Cancel', form, () => list(k).then(() => say('')), 'alt');
  form.onsubmit = guard(async () => {
    const data = {};
    for (const [name, i] of Object.entries(inputs)) {
      if (i.type !== 'file') { data[name] = i.value === '' ? null : i.value; continue; }
      const file = i.files[0]; if (!file) continue;
      data[name] = `${k}/${crypto.randomUUID()}.${file.name.split('.').pop().toLowerCase()}`;
      ok(await db.storage.from('department-public').upload(data[name], file));
    }
    if (k === 'notices') { data.body ??= ''; if (!row.id) data.created_by = uid; }
    const q = row.id ? db.from(k).update(data).eq('id', row.id) : k === 'site_text' ? db.from(k).upsert(data, { onConflict: 'key' }) : db.from(k).insert(data);
    ok(await q.select().single()); await list(k); say('Saved.');
  });
}
async function history() {
  const rows = ok(await db.from('content_history').select('*').order('id', { ascending: false }).limit(200)), v = view();
  el('h2', 'Activity log and version history', v);
  for (const h of rows) {
    const d = el('details', '', v), o = h.old_data || {}, n = h.new_data || {}, item = n.title || n.name || n.key || n.exam_name || o.title || o.name || o.key || o.exam_name;
    el('summary', `${new Date(h.at).toLocaleString()} · ${h.actor_name || 'SQL editor'} · ${h.action} ${h.table_name}: ${item}`, d);
    el('p', `${h.actor_role || ''} ${h.actor_email || ''} ${h.actor_whatsapp || ''}`, d);
    el('pre', Object.keys({ ...o, ...n }).filter(x => JSON.stringify(o[x]) !== JSON.stringify(n[x])).map(x => `${x}\n  before: ${o[x] ?? '—'}\n  after:  ${n[x] ?? '—'}`).join('\n'), d);
    if (h.table_name === 'exam_sessions') continue;
    for (const [text, snap] of [['Restore this version', h.new_data], ['Restore the version before this change', h.old_data]]) if (snap) btn(text, d, async () => {
      if (!confirm(text + '?')) return;
      ok(await db.from(h.table_name).upsert(snap).select().single()); await history(); say('Restored. The restore is logged too.');
    }, 'alt');
  }
}
async function inbox() {
  const rows = ok(await db.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100)), v = view();
  el('h2', 'Student messages', v); if (!rows.length) el('p', 'No messages yet.', v);
  for (const m of rows) {
    const d = el('details', '', v); el('summary', `${m.name}: ${m.subject}`, d); el('p', `${m.email} ${m.phone || ''}`, d); el('p', m.message, d);
    btn('Delete message', d, async () => { if (confirm('Delete permanently?')) { ok(await db.from('contact_messages').delete().eq('id', m.id)); await inbox(); say(''); } }, 'alt');
  }
}
function results() {
  const form = el('form', '', view()), inp = {};
  el('h2', 'Publish results', form);
  for (const k of ['exam_name', 'session', 'programme', 'year_level', 'csv']) { const i = el('input', '', el('label', k === 'csv' ? 'CSV: student_name, roll_number, registration_number, gpa, result_status' : k.replace('_', ' '), form)); i.required = true; if (k === 'csv') { i.type = 'file'; i.accept = '.csv'; } inp[k] = i; }
  el('button', 'Publish results', form);
  form.onsubmit = guard(async () => {
    const exam = Object.fromEntries(['exam_name', 'session', 'programme', 'year_level'].map(k => [k, inp[k].value.trim()]));
    const parsed = Papa.parse(await inp.csv.files[0].text(), { header: true, skipEmptyLines: true, transformHeader: h => h.trim().toLowerCase() });
    const rows = parsed.data.map(r => ({ student_name: r.student_name?.trim(), roll_number: r.roll_number?.trim(), registration_number: r.registration_number?.trim(), gpa: r.gpa?.trim() ? Number(r.gpa) : null, result_status: r.result_status?.trim() }));
    if (!rows.length || rows.some(r => !r.student_name || !r.roll_number || !r.registration_number || !r.result_status || Number.isNaN(r.gpa))) throw Error('Check the CSV columns and values.');
    let s = ok(await db.from('exam_sessions').select('id,import_status').match(exam).maybeSingle());
    if (s?.import_status === 'published') throw Error('This exam already has results.');
    s ||= ok(await db.from('exam_sessions').insert({ ...exam, import_status: 'needs_review', uploaded_by: uid }).select().single());
    ok(await db.from('student_results').insert(rows.map(r => ({ ...r, ...exam, exam_session_id: s.id, verified_by: uid, verified_at: new Date().toISOString() }))));
    ok(await db.from('exam_sessions').update({ import_status: 'published', approved_by: uid, published_at: new Date().toISOString() }).eq('id', s.id).select().single());
    form.reset(); say(rows.length + ' results published.');
  });
}
start().catch(e => say(e.message));
