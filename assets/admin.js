const $ = id => document.getElementById(id), say = t => $('msg').textContent = t;
const ok = ({ data, error }) => { if (error) throw error; return data; };
async function show() {
  const { data: { user } } = await db.auth.getUser();
  $('login').hidden = !!user; $('panel').hidden = true; if (!user) return;
  const p = ok(await db.from('profiles').select('role,is_active').eq('id', user.id).maybeSingle());
  if (!p?.is_active || !['super_admin','department_staff'].includes(p.role)) { await db.auth.signOut(); $('login').hidden = false; return say('This account cannot publish. Ask a super administrator for access.'); }
  $('panel').hidden = false; say('Signed in as ' + p.role); await list(); await inbox();
}
async function list() {
  const rows = ok(await db.from('notices').select('id,title,file_path').order('created_at', { ascending: false }).limit(200));
  $('list').textContent = '';
  for (const n of rows) el('button', 'Delete: ' + n.title, $('list')).onclick = async () => {
    if (!confirm(`Permanently delete "${n.title}" and its file? This cannot be undone.`)) return;
    try {
      const gone = ok(await db.from('notices').delete().eq('id', n.id).select('id'));
      if (!gone.length) throw Error('Nothing was deleted. Check your permission.');
      let note = 'Notice deleted.';
      if (n.file_path) {
        const { data, error } = await db.storage.from('department-public').remove([n.file_path]);
        if (error || !data.length) note = 'Notice deleted, but remove its file in Supabase Storage: ' + n.file_path;
      }
      await list(); say(note);
    } catch (e) { say(e.message); }
  };
}
async function inbox() {
  const rows = ok(await db.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100));
  const box = $('inbox'); box.textContent = rows.length ? '' : 'No messages yet.';
  for (const m of rows) {
    const d = el('details', '', box); el('summary', `${m.created_at.slice(0, 10)} · ${m.name}: ${m.subject}`, d);
    el('p', `${m.email} ${m.phone || ''}`, d); el('p', m.message, d).style.whiteSpace = 'pre-wrap';
    el('button', 'Delete message', d).onclick = async () => {
      if (!confirm('Delete this message permanently?')) return;
      try { ok(await db.from('contact_messages').delete().eq('id', m.id)); await inbox(); } catch (e) { say(e.message); }
    };
  }
}
const run = (id, fn) => $(id).onsubmit = async e => {
  e.preventDefault(); const f = e.target, b = f.querySelector('button'); b.disabled = true; say('Working…');
  try { await fn(Object.fromEntries(new FormData(f))); f.reset(); } catch (x) { say(x.message); } b.disabled = false;
};
run('login', async v => { ok(await db.auth.signInWithPassword(v)); await show(); });
$('out').onclick = async () => { await db.auth.signOut(); say(''); show(); };
run('notice', async ({ title, body, category, file }) => {
  let file_path = null;
  if (file.size) { file_path = `notices/${crypto.randomUUID()}.${file.name.split('.').pop().toLowerCase()}`; ok(await db.storage.from('department-public').upload(file_path, file)); }
  const { data: { user } } = await db.auth.getUser();
  ok(await db.from('notices').insert({ title, body, category: category || null, file_path, status: 'published', created_by: user.id, published_on: new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' }) }));
  await list(); say('Notice published.');
});
run('result', async ({ csv, ...exam }) => {
  for (const k in exam) exam[k] = exam[k].trim();
  const parsed = Papa.parse(await csv.text(), { header: true, skipEmptyLines: true, transformHeader: h => h.trim().toLowerCase() });
  const rows = parsed.data.map(r => ({ student_name: r.student_name?.trim(), roll_number: r.roll_number?.trim(), registration_number: r.registration_number?.trim(), gpa: r.gpa?.trim() ? Number(r.gpa) : null, result_status: r.result_status?.trim() }));
  if (!rows.length || parsed.errors.length || rows.some(r => !r.student_name || !r.roll_number || !r.registration_number || !r.result_status || Number.isNaN(r.gpa))) throw Error('Check the CSV: a column or value is missing or invalid.');
  let s = ok(await db.from('exam_sessions').select('id,import_status').match({ session: exam.session, programme: exam.programme, year_level: exam.year_level, exam_name: exam.exam_name }).maybeSingle());
  if (s) {
    const { count } = await db.from('student_results').select('id', { count: 'exact', head: true }).eq('exam_session_id', s.id);
    if (s.import_status === 'published' || count) throw Error('This exam already has results. Nothing was changed.');
  }
  if (!confirm(`Publish ${rows.length} results for ${exam.exam_name}, ${exam.session}?`)) return say('Cancelled.');
  const { data: { user } } = await db.auth.getUser();
  s ||= ok(await db.from('exam_sessions').insert({ ...exam, import_status: 'needs_review', uploaded_by: user.id }).select().single());
  ok(await db.from('student_results').insert(rows.map(r => ({ ...r, ...exam, exam_session_id: s.id, verified_by: user.id, verified_at: new Date().toISOString() }))));
  ok(await db.from('exam_sessions').update({ import_status: 'published', approved_by: user.id, published_at: new Date().toISOString() }).eq('id', s.id).select().single());
  say(`${rows.length} results published.`);
});
show().catch(e => say(e.message));
