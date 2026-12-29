const $ = id => document.getElementById(id), say = t => $('msg').textContent = t;
const ok = ({ data, error }) => { if (error) throw error; return data; };
const guard = fn => async e => { e?.preventDefault(); say('Working…'); try { await fn(e); } catch (x) { say(x.message); } };
const btn = (text, parent, fn, cls) => { const b = el('button', text, parent); b.type = 'button'; if (cls) b.className = cls; b.onclick = guard(fn); return b; };
let role = '', uid = '';
const who = () => ({ email: $('who').value.trim() });
$('login').onsubmit = guard(async () => { ok(await db.auth.signInWithPassword({ ...who(), password: $('pw').value })); await start(); });
$('forgot').onclick = guard(async () => {
  if (!$('who').value) throw Error('Enter your email first.');
  ok(await db.auth.resetPasswordForEmail(who().email));
  $('reset').hidden = false; say('If the account exists, a code has been sent.');
});
let verified = false;
$('reset').onsubmit = guard(async () => {
  if (!verified) { ok(await db.auth.verifyOtp({ ...who(), token: $('code').value.trim(), type: 'recovery' })); verified = true; }
  ok(await db.auth.updateUser({ password: $('npw').value })); $('reset').hidden = true; await start();
});
$('out').onclick = async () => { await db.auth.signOut(); location.reload(); };

const F = 'super_admin', S = 'department_staff', C = 'content_editor';
const TABLES = {
  notices: ['Notices', [F, S, C], 'title', ['title', 'body:area', ['category:', 'Routine', ...['Honours 1st Year','Honours 2nd Year','Honours 3rd Year','Honours 4th Year','Masters 1st Year','Masters 2nd Year'].map(c => 'Routine - ' + c)].join(',').replace(':,', ':,'), 'status:published,draft,archived', 'published_on:date', 'file_path:file']],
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
  if ([F, C].includes(role)) tabs.push(['Gallery', listGallery]);
  if (role !== C) tabs.push(['Results', results], ['Messages', inbox]);
  if (role === F) tabs.push(['Activity & versions', history]);
  $('tabs').textContent = '';
  for (const [name, fn] of tabs) btn(name, $('tabs'), async e => { for (const b of $('tabs').children) b.classList.toggle('on', b === e.currentTarget); await fn(); say(''); }, 'alt');
  $('tabs').firstElementChild?.classList.add('on');
  await list('notices');
}
const view = () => { $('view').textContent = ''; return $('view'); };
async function list(k) {
  const [title, , label] = TABLES[k], rows = ok(await db.from(k).select('*').limit(500)), v = view();
  el('h2', title, v); btn('+ Add new', v, () => edit(k, {}));
  const table = el('table', '', el('div', '', v)); table.parentNode.className = 'scroll';
  const head = el('tr', '', table); el('th', 'Item', head); el('th', 'Actions', head);
  for (const r of rows.reverse()) { const tr = el('tr', '', table); el('td', r[label], tr); const d = el('td', '', tr); btn('Edit', d, () => edit(k, r), 'alt'); btn('Delete', d, async () => {
    if (!confirm(`Delete "${r[label]}"? A Full Admin can restore it from version history.`)) return;
    if (!ok(await db.from(k).delete().eq('id', r.id).select('id')).length) throw Error('Not permitted.');
    await list(k); say('Deleted.');
  }, 'danger'); }
  if (!rows.length) el('p', 'Nothing here yet. Use “Add new” to begin.', v);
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
async function listGallery() {
  const events = ok(await db.from('gallery_events').select('*').order('sort_order', { ascending: true }).order('event_date', { ascending: false }));
  let photoRows = [];
  if (events.length) {
    photoRows = ok(await db.from('gallery_photos').select('id,event_id').in('event_id', events.map(event => event.id)));
  }
  const counts = new Map();
  for (const photo of photoRows) counts.set(photo.event_id, (counts.get(photo.event_id) || 0) + 1);

  const v = view();
  el('h2', 'Department gallery', v);
  el('p', 'Create event albums, upload multiple photos, add captions, and publish the albums on the public Gallery page.', v);
  btn('+ Add event album', v, () => editGalleryEvent({}));
  if (!events.length) {
    el('p', 'No event albums have been created yet. Select “Add event album” to start.', v);
    return;
  }

  for (const event of events) {
    const card = el('article', '', v);
    card.className = 'gallery-event-card';
    const top = el('div', '', card);
    top.className = 'gallery-event-top';
    const info = el('div', '', top);
    el('h3', event.title, info);
    const dateText = event.event_date ? new Date(`${event.event_date}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'No event date';
    el('p', `${dateText} · ${counts.get(event.id) || 0} photos · ${event.status}`, info).className = 'gallery-meta';
    if (event.description) el('p', event.description, card);
    const actions = el('div', '', top);
    actions.className = 'gallery-actions';
    btn('Manage photos', actions, () => manageGalleryPhotos(event), 'alt');
    btn('Edit details', actions, () => editGalleryEvent(event), 'alt');
    btn('Delete album', actions, async () => {
      if (!confirm(`Delete the album “${event.title}” and all its photo records?`)) return;
      const photos = ok(await db.from('gallery_photos').select('image_path').eq('event_id', event.id));
      ok(await db.from('gallery_events').delete().eq('id', event.id).select('id'));
      let cleanupWarning = false;
      const paths = photos.map(photo => photo.image_path).filter(Boolean);
      if (paths.length) {
        const { error } = await db.storage.from('department-public').remove(paths);
        cleanupWarning = !!error;
      }
      await listGallery();
      say(cleanupWarning ? 'Album deleted. Some unused image files could not be removed from Storage; ask a Super Admin to clean them up.' : 'Album and photo files deleted.');
    }, 'danger');
  }
}

function editGalleryEvent(row) {
  const v = view();
  el('h2', row.id ? 'Edit gallery event' : 'Create gallery event', v);
  const form = el('form', '', v);
  const field = (name, label, type, value, required = false) => {
    const wrap = el('label', label, form);
    const input = el(type === 'area' ? 'textarea' : type === 'select' ? 'select' : 'input', '', wrap);
    if (type === 'area') input.rows = 4;
    else if (type === 'select') {
      for (const [valueText, labelText] of [['draft', 'Draft (not public)'], ['published', 'Published (visible to everyone)'], ['archived', 'Archived (hidden from public)']]) {
        const option = el('option', labelText, input); option.value = valueText;
      }
    } else input.type = type;
    if (type !== 'select') input.value = value ?? '';
    else input.value = value || 'draft';
    input.required = required;
    input.maxLength = name === 'title' ? 180 : 5000;
    return input;
  };
  const title = field('title', 'Event title', 'text', row.title, true);
  const date = field('event_date', 'Event date', 'date', row.event_date);
  const description = field('description', 'Event description (optional)', 'area', row.description);
  const status = field('status', 'Publication status', 'select', row.status || 'draft');
  const order = field('sort_order', 'Display order (lower numbers appear first)', 'number', row.sort_order ?? 0);
  order.step = '1';
  const save = el('button', row.id ? 'Save event details' : 'Create event album', form);
  save.type = 'submit';
  btn('Cancel', form, () => listGallery(), 'alt');

  form.onsubmit = guard(async () => {
    const payload = {
      title: title.value.trim(),
      event_date: date.value || null,
      description: description.value.trim() || null,
      status: status.value,
      sort_order: Number.isFinite(Number(order.value)) ? Number(order.value) : 0,
      updated_by: uid,
      updated_at: new Date().toISOString()
    };
    if (!payload.title) throw Error('Please enter an event title.');
    if (!row.id) payload.created_by = uid;
    const query = row.id
      ? db.from('gallery_events').update(payload).eq('id', row.id)
      : db.from('gallery_events').insert(payload);
    const saved = ok(await query.select().single());
    await manageGalleryPhotos(saved);
    say('Event saved. You can now upload photos below.');
  });
}

async function manageGalleryPhotos(event) {
  const photos = ok(await db.from('gallery_photos').select('*').eq('event_id', event.id).order('sort_order', { ascending: true }).order('created_at', { ascending: true }));
  const v = view();
  el('h2', `Photos: ${event.title}`, v);
  el('p', 'Upload images to this event album. Supported formats: JPG, PNG and WebP. Maximum size: 10 MB per photo.', v);
  btn('← Back to gallery albums', v, () => listGallery(), 'alt');

  const uploadBox = el('section', '', v);
  uploadBox.className = 'gallery-upload-box';
  el('h3', 'Add photos', uploadBox);
  const form = el('form', '', uploadBox);
  const fileLabel = el('label', 'Choose photos (you can select multiple files)', form);
  const files = el('input', '', fileLabel);
  files.type = 'file';
  files.accept = 'image/jpeg,image/png,image/webp';
  files.multiple = true;
  files.required = true;
  const captionLabel = el('label', 'Default caption for this upload batch (optional)', form);
  const defaultCaption = el('input', '', captionLabel);
  defaultCaption.type = 'text';
  defaultCaption.maxLength = 240;
  defaultCaption.placeholder = 'You can edit each photo caption separately below.';
  el('p', 'The selected files are uploaded to the existing department-public Supabase Storage bucket.', uploadBox).className = 'gallery-help';
  const uploadButton = el('button', 'Upload selected photos', form);
  uploadButton.type = 'submit';

  form.onsubmit = guard(async () => {
    const selected = Array.from(files.files || []);
    if (!selected.length) throw Error('Choose at least one photo.');
    const extensions = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' };
    for (const file of selected) {
      if (!extensions[file.type]) throw Error(`${file.name}: only JPG, PNG and WebP images are supported.`);
      if (file.size > 10 * 1024 * 1024) throw Error(`${file.name}: the maximum size is 10 MB per photo.`);
    }

    uploadButton.disabled = true;
    const uploadedPaths = [];
    const records = [];
    try {
      for (let index = 0; index < selected.length; index++) {
        const file = selected[index];
        const path = `gallery/${event.id}/${crypto.randomUUID()}.${extensions[file.type]}`;
        ok(await db.storage.from('department-public').upload(path, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type
        }));
        uploadedPaths.push(path);
        records.push({
          event_id: event.id,
          image_path: path,
          caption: defaultCaption.value.trim() || null,
          sort_order: photos.length + index,
          uploaded_by: uid
        });
      }
      ok(await db.from('gallery_photos').insert(records).select());
    } catch (error) {
      if (uploadedPaths.length) await db.storage.from('department-public').remove(uploadedPaths);
      throw error;
    } finally {
      uploadButton.disabled = false;
    }
    await manageGalleryPhotos(event);
    say(`${selected.length} photo${selected.length === 1 ? '' : 's'} uploaded successfully.`);
  });

  if (!photos.length) {
    el('p', 'There are no photos in this album yet.', v);
    return;
  }

  const grid = el('div', '', v);
  grid.className = 'gallery-photo-grid';
  for (const photo of photos) {
    const card = el('article', '', grid);
    card.className = 'gallery-photo-card';
    const image = el('img', '', card);
    image.src = db.storage.from('department-public').getPublicUrl(photo.image_path).data.publicUrl;
    image.alt = photo.caption || event.title;
    image.loading = 'lazy';
    const captionLabel = el('label', 'Photo caption', card);
    const caption = el('input', '', captionLabel);
    caption.type = 'text';
    caption.maxLength = 240;
    caption.value = photo.caption || '';
    btn('Save caption', card, async () => {
      ok(await db.from('gallery_photos').update({ caption: caption.value.trim() || null }).eq('id', photo.id).select().single());
      await manageGalleryPhotos(event);
      say('Caption saved.');
    }, 'alt');
    btn('Delete photo', card, async () => {
      if (!confirm('Delete this photo from the gallery?')) return;
      ok(await db.from('gallery_photos').delete().eq('id', photo.id).select('id'));
      const { error } = await db.storage.from('department-public').remove([photo.image_path]);
      await manageGalleryPhotos(event);
      say(error ? 'Photo removed from the gallery. Its unused Storage file could not be deleted.' : 'Photo deleted.');
    }, 'danger');
  }
}

async function history() {
  const rows = ok(await db.from('content_history').select('*').order('id', { ascending: false }).limit(200)), v = view();
  el('h2', 'Activity log and version history', v);
  for (const h of rows) {
    const d = el('details', '', v), o = h.old_data || {}, n = h.new_data || {}, item = n.title || n.name || n.key || n.exam_name || o.title || o.name || o.key || o.exam_name;
    el('summary', `${new Date(h.at).toLocaleString()} · ${h.actor_name || 'SQL editor'} · ${h.action} ${h.table_name}: ${item}`, d);
    el('p', `${h.actor_role || ''} ${h.actor_email || ''}`, d);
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
