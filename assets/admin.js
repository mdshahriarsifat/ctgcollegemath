const $ = id => document.getElementById(id), say = t => $('msg').textContent = t;
const ok = ({ data, error }) => { if (error) throw error; return data; };
const guard = fn => async e => { e?.preventDefault(); say('Working…'); try { await fn(e); } catch (x) { say(x.message); } };
const btn = (text, parent, fn, cls) => { const b = el('button', text, parent); b.type = 'button'; if (cls) b.className = cls; b.onclick = guard(fn); return b; };
let role = '', uid = '';
let knownNoticeCategories = [];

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
  notices: ['Notices', [F, S, C], 'title', ['title', 'body:area', 'category', 'status:published,draft,archived', 'published_on:date', 'file_path:file']],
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
  if ([F, S].includes(role)) tabs.push(['Class routines', listRoutines]);
  if (role !== C) tabs.push(['Results', results], ['Messages', inbox]);
  if (role === F) tabs.push(['Storage insights', storageInsights], ['Activity & versions', history]);
  $('tabs').textContent = '';
  for (const [name, fn] of tabs) btn(name, $('tabs'), async e => { for (const b of $('tabs').children) b.classList.toggle('on', b === e.currentTarget); await fn(); say(''); }, 'alt');
  $('tabs').firstElementChild?.classList.add('on');
  await list('notices');
}
const view = () => { $('view').textContent = ''; return $('view'); };
async function list(k) {
  const [title, , label] = TABLES[k], rows = ok(await db.from(k).select('*').limit(500)), v = view();
  if (k === 'notices') {
    const categoryRows = ok(await db.from('notice_categories').select('name').order('name', { ascending: true })) || [];
    knownNoticeCategories = [...new Set([
      ...categoryRows.map(item => (item.name || '').trim()),
      ...rows.map(row => (row.category || '').trim())
    ].filter(category => category && !/^routine/i.test(category)))].sort((a, b) => a.localeCompare(b));
  }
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
    let i;
    if (k === 'notices' && name === 'category') {
      i = el('input', '', wrap); i.type = 'text'; i.setAttribute('list', 'noticeCategorySuggestions');
      const suggestions = el('datalist', '', form); suggestions.id = 'noticeCategorySuggestions';
      ['General', ...knownNoticeCategories].filter((value, index, all) => all.indexOf(value) === index).forEach(value => { const option = el('option', '', suggestions); option.value = value; });
      i.placeholder = 'Choose an existing category or type a new one';
    } else {
      i = el(type === 'area' ? 'textarea' : options ? 'select' : 'input', '', wrap);
      if (options) for (const o of type.split(',')) el('option', o || 'Notice', i).value = o; else if (type !== 'area') i.type = type; else i.rows = 6;
    }
    inputs[name] = i;
    if (type !== 'file') i.value = row[name] ?? (options ? type.split(',')[0] : name === 'category' && k === 'notices' ? 'General' : name === 'published_on' ? new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' }) : '');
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
    if (k === 'notices') {
      data.body ??= '';
      data.category = (inputs.category.value || '').trim() || 'General';
      if (/^routine(?:\b|[-\s/])/i.test(data.category)) throw Error('Routine is managed separately under Class routines. Choose another notice category.');
      if (!row.id) data.created_by = uid;
      if (!knownNoticeCategories.includes(data.category)) {
        ok(await db.from('notice_categories').upsert({ name: data.category, created_by: uid }, { onConflict: 'name', ignoreDuplicates: true }).select('name'));
        knownNoticeCategories.push(data.category);
      }
    }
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
    const orderLabel = el('label', 'Display position (1 = first)', card);
    const orderInput = el('input', '', orderLabel); orderInput.type = 'number'; orderInput.min = '1'; orderInput.step = '1'; orderInput.value = String(photos.findIndex(item => item.id === photo.id) + 1); orderInput.className = 'gallery-order-input';
    btn('Save display order', card, async () => {
      const requested = Number(orderInput.value);
      if (!Number.isInteger(requested) || requested < 1 || requested > photos.length) throw Error(`Choose a position from 1 to ${photos.length}.`);
      const reordered = [...photos].filter(item => item.id !== photo.id);
      reordered.splice(requested - 1, 0, photo);
      for (let index = 0; index < reordered.length; index++) {
        ok(await db.from('gallery_photos').update({ sort_order: index }).eq('id', reordered[index].id).select('id').single());
      }
      await manageGalleryPhotos(event); say('Photo display order updated.');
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

async function listRoutines() {
  if (![F, S].includes(role)) throw Error('You do not have permission to manage class routines.');
  const rows = ok(await db.from('class_routines').select('*').order('sort_order', { ascending: true }).order('class_name', { ascending: true }));
  const v = view();
  el('h2', 'Class routines', v);
  el('p', 'Manage the PDF routine for each class and academic session. Published entries appear on the public Routine page.', v);
  btn('+ Add class routine', v, () => editRoutine({}));
  if (!rows.length) { el('p', 'No class routines have been added yet.', v); return; }
  const tableWrap = el('div', '', v); tableWrap.className = 'scroll';
  const table = el('table', '', tableWrap); const head = el('tr', '', el('thead', '', table));
  ['Class', 'Session / year', 'Status', 'Order', 'Actions'].forEach(label => el('th', label, head));
  const body = el('tbody', '', table);
  for (const row of rows) {
    const tr = el('tr', '', body);
    el('td', row.class_name, tr); el('td', `${row.session_label}${row.academic_year ? ` · ${row.academic_year}` : ''}`, tr); el('td', row.status, tr); el('td', String(row.sort_order), tr);
    const actions = el('td', '', tr); btn('Edit', actions, () => editRoutine(row), 'alt');
    btn('Delete', actions, async () => {
      if (!confirm(`Delete the routine for ${row.class_name} (${row.session_label})?`)) return;
      ok(await db.from('class_routines').delete().eq('id', row.id).select('id'));
      if (row.routine_path) { const { error } = await db.storage.from('department-public').remove([row.routine_path]); if (error) say('Routine record deleted, but its old PDF could not be removed from Storage.'); }
      await listRoutines(); if (!$('msg').textContent.startsWith('Routine record deleted')) say('Class routine deleted.');
    }, 'danger');
  }
}

function editRoutine(row) {
  if (![F, S].includes(role)) throw Error('You do not have permission to manage class routines.');
  const v = view(); el('h2', row.id ? 'Edit class routine' : 'Add class routine', v);
  const form = el('form', '', v);
  const addField = (label, name, type, value, required = false) => {
    const wrap = el('label', label, form); const input = el('input', '', wrap); input.type = type; input.name = name; input.value = value ?? ''; input.required = required; return input;
  };
  const className = addField('Class / programme name', 'class_name', 'text', row.class_name, true); className.placeholder = 'e.g. Honours 1st Year';
  const session = addField('Session', 'session_label', 'text', row.session_label, true); session.placeholder = 'e.g. 2024–2025';
  const year = addField('Academic year (optional)', 'academic_year', 'text', row.academic_year); year.placeholder = 'e.g. 2025';
  const description = el('label', 'Additional information (optional)', form); const note = el('textarea', '', description); note.rows = 3; note.value = row.description || '';
  const fileWrap = el('label', 'Upload PDF routine (maximum 25 MB)', form); const file = el('input', '', fileWrap); file.type = 'file'; file.accept = 'application/pdf,.pdf'; file.required = !row.id;
  if (row.routine_path) {
    const current = el('a', 'Open current PDF ↗', fileWrap); current.href = db.storage.from('department-public').getPublicUrl(row.routine_path).data.publicUrl; current.target = '_blank'; current.rel = 'noopener';
    el('small', `Current file: ${row.routine_path}`, fileWrap);
  }
  const statusLabel = el('label', 'Publication status', form); const status = el('select', '', statusLabel);
  for (const [value, label] of [['published','Published (visible publicly)'],['draft','Draft (hidden)'],['archived','Archived (hidden)']]) { const option = el('option', label, status); option.value = value; }
  status.value = row.status || 'published';
  const sort = addField('Display order (lower numbers appear first)', 'sort_order', 'number', row.sort_order ?? 0); sort.step = '1';
  const save = el('button', row.id ? 'Save routine' : 'Create routine', form); save.type = 'submit'; btn('Cancel', form, listRoutines, 'alt');
  form.onsubmit = guard(async () => {
    const pdf = file.files?.[0];
    if (pdf && (pdf.type !== 'application/pdf' || pdf.size > 25 * 1024 * 1024)) throw Error('Choose a PDF file no larger than 25 MB.');
    if (!row.id && !pdf) throw Error('Please upload the class routine PDF.');
    let path = row.routine_path || null;
    if (pdf) {
      path = `routines/${crypto.randomUUID()}.pdf`;
      ok(await db.storage.from('department-public').upload(path, pdf, { cacheControl: '3600', upsert: false, contentType: 'application/pdf' }));
    }
    const payload = { class_name: className.value.trim(), session_label: session.value.trim(), academic_year: year.value.trim() || null, description: note.value.trim() || null, routine_path: path, status: status.value, sort_order: Number(sort.value) || 0, updated_by: uid, updated_at: new Date().toISOString() };
    if (!payload.class_name || !payload.session_label) throw Error('Class name and session are required.');
    if (!row.id) payload.created_by = uid;
    try {
      const query = row.id ? db.from('class_routines').update(payload).eq('id', row.id) : db.from('class_routines').insert(payload);
      ok(await query.select().single());
    } catch (error) {
      if (pdf && path) await db.storage.from('department-public').remove([path]);
      throw error;
    }
    if (pdf && row.routine_path) await db.storage.from('department-public').remove([row.routine_path]);
    await listRoutines(); say('Class routine saved.');
  });
}

function formatStorageBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB','MB','GB','TB']; let value = bytes / 1024, index = 0;
  while (value >= 1024 && index < units.length - 1) { value /= 1024; index++; }
  return `${value.toFixed(value >= 100 ? 0 : value >= 10 ? 1 : 2)} ${units[index]}`;
}

async function scanStorageBucket(bucket) {
  const storage = db.storage.from(bucket), queue = [''], files = [];
  while (queue.length) {
    const folder = queue.shift(); let offset = 0;
    while (true) {
      const entries = ok(await storage.list(folder, { limit: 500, offset, sortBy: { column: 'name', order: 'asc' } })) || [];
      for (const entry of entries) {
        const path = folder ? `${folder}/${entry.name}` : entry.name;
        if (entry.id == null || !entry.metadata) {
          if (entry.name && !entry.name.startsWith('.')) queue.push(path);
        } else {
          const size = Number(entry.metadata.size ?? entry.metadata.contentLength ?? 0);
          files.push({ path, size: Number.isFinite(size) ? size : 0, bucket });
        }
      }
      if (entries.length < 500) break;
      offset += entries.length;
    }
  }
  return files;
}

async function storageInsights() {
  if (role !== F) throw Error('Storage insights are restricted to Super Admins.');
  const v = view(); el('h2', 'Storage insights', v);
  el('p', 'Live inventory of files in the department’s Supabase Storage buckets. Usage is grouped by storage folder, which maps to website content areas.', v);
  const summary = el('div', '', v); summary.className = 'storage-summary-grid';
  const chart = el('div', '', v); chart.className = 'storage-insights-layout';
  const left = el('section', '', chart); left.className = 'storage-panel';
  const right = el('section', '', chart); right.className = 'storage-panel';
  el('h3', 'Usage by content area', left);
  el('h3', 'Bucket distribution', right);
  const capForm = el('form', '', right); capForm.className = 'storage-capacity-form';
  el('p', 'Enter the total storage allowance shown in your Supabase plan. The remaining figure below is calculated against this configured allowance; Supabase controls the actual quota.', capForm);
  const capLabel = el('label', 'Configured project allowance (GB)', capForm); const capInput = el('input', '', capLabel); capInput.type = 'number'; capInput.min = '0.01'; capInput.step = '0.01'; capInput.placeholder = 'e.g. 1';
  const saveCap = el('button', 'Save allowance', capForm); saveCap.type = 'submit';
  const refresh = btn('↻ Refresh storage scan', v, async () => runScan(), 'alt');
  const feedback = el('p', 'Scanning storage inventory…', v); feedback.className = 'storage-scan-status';

  const settingsResult = await db.from('site_settings').select('settings').eq('id', 'global').maybeSingle();
  const settingsRow = ok(settingsResult); const settings = settingsRow?.settings || {};
  capInput.value = settings.storage_capacity_gb ?? '';
  capForm.onsubmit = guard(async () => {
    const allowance = Number(capInput.value);
    if (!Number.isFinite(allowance) || allowance <= 0) throw Error('Enter a storage allowance greater than zero.');
    const merged = { ...settings, storage_capacity_gb: allowance };
    ok(await db.from('site_settings').upsert({ id: 'global', settings: merged, updated_by: uid, updated_at: new Date().toISOString() }).select().single());
    settings.storage_capacity_gb = allowance; await runScan(); say('Storage allowance saved.');
  });
  async function runScan() {
    if (role !== F) throw Error('Storage insights are restricted to Super Admins.');
    refresh.disabled = true; feedback.textContent = 'Scanning public and private storage buckets…';
    try {
      const files = (await Promise.all(['department-public','department-private'].map(scanStorageBucket))).flat();
      const total = files.reduce((sum, file) => sum + file.size, 0);
      const publicBytes = files.filter(file => file.bucket === 'department-public').reduce((sum, file) => sum + file.size, 0);
      const privateBytes = files.filter(file => file.bucket === 'department-private').reduce((sum, file) => sum + file.size, 0);
      const allowanceGB = Number(settings.storage_capacity_gb) || 0;
      const allowance = allowanceGB * 1024 ** 3;
      const remaining = allowance ? Math.max(0, allowance - total) : null;
      summary.textContent = '';
      const metric = (label, value, note) => { const tile = el('article', '', summary); tile.className = 'storage-metric'; el('span', label, tile); el('strong', value, tile); el('small', note, tile); };
      metric('Files inventoried', String(files.length), 'Across public and private buckets');
      metric('Storage currently used', formatStorageBytes(total), 'Based on file metadata returned by Storage');
      metric('Public bucket', formatStorageBytes(publicBytes), 'Public website assets and routines');
      metric('Private bucket', formatStorageBytes(privateBytes), 'Staff-only files');
      metric('Remaining vs. allowance', allowance ? (allowance >= total ? formatStorageBytes(allowance - total) : `Over by ${formatStorageBytes(total - allowance)}`) : 'Not configured', allowance ? `${(allowanceGB).toFixed(2)} GB configured` : 'Set your plan allowance below');
      const categories = new Map();
      for (const file of files) {
        const first = file.path.includes('/') ? file.path.split('/')[0] : 'root';
        const labels = { gallery: 'Gallery', routines: 'Class routines', notices: 'Notices', teachers: 'Faculty & staff', results: 'Results', academics: 'Academics', research: 'Research', resources: 'Resources', words: 'Faculty messages', root: 'Root / other assets' };
        const label = labels[first] || `${first.charAt(0).toUpperCase()}${first.slice(1)}`;
        categories.set(label, (categories.get(label) || 0) + file.size);
      }
      left.querySelectorAll('.storage-chart-list').forEach(node => node.remove());
      const catList = el('div', '', left); catList.className = 'storage-chart-list';
      const max = Math.max(1, ...categories.values());
      [...categories.entries()].sort((a,b) => b[1] - a[1]).forEach(([label, bytes]) => {
        const row = el('div', '', catList); row.className = 'storage-bar-row';
        const top = el('div', '', row); top.className = 'storage-bar-labels'; el('span', label, top); el('strong', formatStorageBytes(bytes), top);
        const bar = el('div', '', row); bar.className = 'storage-bar-track'; const fill = el('span', '', bar); fill.style.width = `${Math.max(1, bytes / max * 100)}%`;
      });
      left.querySelectorAll('.storage-largest-files').forEach(node => node.remove());
      const largest = el('div', '', left); largest.className = 'storage-largest-files';
      el('h3', 'Largest files', largest);
      const topFiles = [...files].sort((a,b) => b.size - a.size).slice(0, 6);
      if (!topFiles.length) el('p', 'No uploaded files were found.', largest);
      for (const file of topFiles) {
        const item = el('div', '', largest); item.className = 'storage-top-file';
        el('span', file.path, item); el('strong', formatStorageBytes(file.size), item);
      }
      const donut = right.querySelector('.storage-donut-wrap') || el('div', '', right); donut.className = 'storage-donut-wrap'; donut.textContent = '';
      const pct = total ? publicBytes / total * 100 : 50;
      const ring = el('div', '', donut); ring.className = 'storage-donut'; ring.style.background = `conic-gradient(#176b53 0 ${pct}%, #d8e5eb ${pct}% 100%)`;
      const center = el('div', '', ring); center.className = 'storage-donut-center'; el('strong', formatStorageBytes(total), center); el('span', 'Total', center);
      const key = el('div', '', donut); key.className = 'storage-donut-key';
      const pub = el('span', '', key); pub.textContent = `Public · ${formatStorageBytes(publicBytes)}`;
      const priv = el('span', '', key); priv.textContent = `Private · ${formatStorageBytes(privateBytes)}`;
      feedback.textContent = `Last scanned ${new Date().toLocaleString()} · ${files.length} files inspected.`;
      if (!files.length) feedback.textContent += ' If you expected files here, check the Storage list permissions.';
    } finally { refresh.disabled = false; }
  }
  await runScan();
}

async function restoreRevision(revision) {
  if (role !== F) throw Error('Only Super Admin can restore page versions.');
  if (!revision.page_id) throw Error('This saved version does not contain a page reference and cannot be restored automatically.');
  const page = ok(await db.from('pages').select('id,slug,title').eq('id', revision.page_id).maybeSingle());
  if (!page) throw Error(`The original page record for ${revision.slug} no longer exists.`);
  const confirmed = confirm(`Restore this version of "${revision.title}" from ${new Date(revision.changed_at || revision.created_at).toLocaleString()}?\n\nThe current page content will first be saved as a new version, so you can restore it later.`);
  if (!confirmed) return;
  ok(await db.from('pages').update({
    title: revision.title,
    status: revision.status,
    sections: revision.sections,
    updated_by: uid,
    updated_at: new Date().toISOString()
  }).eq('id', revision.page_id).select('id').single());
  say(`Restored "${revision.title}". The state replaced by this restore was saved in version history.`);
  await history();
}

async function history() {
  if (role !== F) throw Error('Activity logs and version history are restricted to Super Admins.');
  const [auditResult, revisionsResult, settingsResult] = await Promise.all([
    db.from('audit_logs').select('id,actor_id,action,entity_type,entity_id,summary,created_at').order('created_at', { ascending: false }).limit(150),
    db.from('page_revisions').select('id,page_id,slug,title,status,sections,changed_by,changed_at,created_at').order('changed_at', { ascending: false }).limit(100),
    db.from('site_settings').select('settings').eq('id', 'global').maybeSingle()
  ]);
  const auditRows = ok(auditResult) || [], revisions = ok(revisionsResult) || [], settingsRow = ok(settingsResult), v = view();
  el('h2', 'Activity & version history', v);
  el('p', 'This area is restricted to Super Admins. Page restores create a fresh snapshot of the current state before replacing it.', v);

  const retentionPanel = el('section', '', v); retentionPanel.className = 'history-retention-panel';
  el('h3', 'Automatic activity-log cleanup', retentionPanel);
  el('p', 'Choose how long audit activity is retained. A daily database job removes older audit-log rows; page version snapshots are preserved.', retentionPanel);
  const settingForm = el('form', '', retentionPanel); settingForm.className = 'history-retention-form';
  const retentionLabel = el('label', 'Keep activity for', settingForm);
  const retention = el('select', '', retentionLabel);
  for (const days of [30, 60, 90, 180, 365, 730, 1095]) { const option = el('option', `${days} days`, retention); option.value = String(days); }
  const currentSettings = settingsRow?.settings || {};
  retention.value = String([30, 60, 90, 180, 365, 730, 1095].includes(Number(currentSettings.activity_log_retention_days)) ? Number(currentSettings.activity_log_retention_days) : 365);
  const saveRetentionSetting = async () => {
    const latest = ok(await db.from('site_settings').select('settings').eq('id', 'global').maybeSingle());
    const merged = { ...(latest?.settings || {}), activity_log_retention_days: Number(retention.value) };
    ok(await db.from('site_settings').upsert({ id: 'global', settings: merged, updated_by: uid, updated_at: new Date().toISOString() }, { onConflict: 'id' }).select('id').single());
  };
  const saveRetention = el('button', 'Save retention period', settingForm); saveRetention.type = 'submit';
  settingForm.onsubmit = guard(async () => {
    await saveRetentionSetting();
    say(`Activity logs will be retained for ${retention.value} days. The scheduled cleanup runs daily when Supabase Cron is enabled.`);
  });
  btn('Run cleanup now', retentionPanel, async () => {
    if (!confirm(`Permanently delete activity-log records older than ${retention.value} days? Page version history will remain.`)) return;
    await saveRetentionSetting();
    const removed = ok(await db.rpc('prune_old_activity_logs'));
    say(`Cleanup complete. ${Number(removed) || 0} old activity record(s) removed.`);
    await history();
  }, 'alt');
  el('small', 'Note: this clears database audit records, not photos or PDFs in Supabase Storage. Version history is deliberately kept for restoring pages.', retentionPanel);

  el('h3', `Recent activity (${auditRows.length})`, v);
  if (!auditRows.length) el('p', 'No recorded activity is available yet.', v);
  for (const item of auditRows) {
    const details = el('details', '', v);
    const date = new Date(item.created_at).toLocaleString();
    el('summary', `${date} · ${item.action} · ${item.entity_type}${item.entity_id ? ` · ${item.entity_id}` : ''}`, details);
    el('p', item.summary || 'No additional details.', details);
    if (item.actor_id) el('small', `Actor ID: ${item.actor_id}`, details);
  }
  el('h3', `Page versions (${revisions.length})`, v);
  if (!revisions.length) el('p', 'No page revisions are available yet. Page revisions are created when a managed page is updated.', v);
  for (const revision of revisions) {
    const details = el('details', '', v);
    el('summary', `${new Date(revision.changed_at || revision.created_at).toLocaleString()} · ${revision.title} (${revision.slug})`, details);
    el('p', `Publication status: ${revision.status || '—'} · Previous page content snapshot`, details);
    const pre = el('pre', '', details);
    pre.textContent = JSON.stringify(revision.sections || {}, null, 2);
    btn('Restore this version', details, () => restoreRevision(revision), 'alt');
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
