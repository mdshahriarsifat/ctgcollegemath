(() => {
const page = document.body.dataset.page, main = document.getElementById('pageContainer');
const R = (name, role, img, id, joined) => ({ name, role, img, id, joined });
const ROWS = [
  [R('Prof. Mohammad Morshed Alam','Professor & Head of Department','morshed','00012006','13/10/2026')],
  [R('Laila Arjuman Banu','Associate Professor','laila','017488','09/11/2014')],
  [R('Abdur Rahim','Associate Professor','rahim','1707066740057','19/08/2025'), R('Jesmin Akther','Associate Professor','jesmin','018007','06/03/2013')],
  [R('Faisal Mohammad Mainol Quader','Assistant Professor','faisal','00026137','05/07/2026'), R('Rezaur Rahman Azad','Assistant Professor','rezaur','0002642','14/09/2026'), R('Md. Sarwar Imran','Assistant Professor','sarwar','17135119013','04/04/2024')],
  [R('Md. Rahmat Ullah','Lecturer','rahma','19137119002','07/10/2024'), R('Mohammed Kamrul Hasan','Lecturer','kamrul-h','22140119027','15/12/2025')]
];
async function draw() {
  const card = document.getElementById('sectionContentCard');
  if (!card || card.querySelector('#live')) return;
  const sub = card.querySelector('h1')?.textContent || '';
  const faculty = ['faculty-staff','people'].includes(page) && /Faculty|Professors|Lecturers/.test(sub) && !/Guest/.test(sub);
  if (!faculty && page !== 'results' && page !== 'notice') return;
  const box = el('section'); box.id = 'live'; card.querySelector('.content-banner').after(box);
  if (faculty) {
    box.style.margin = '24px 0';
    const only = /^Assistant/.test(sub) ? /^(Assistant|Lecturer)/ : /^Professors/.test(sub) ? /^(Professor|Associate)/ : /./;
    const { data } = await db.from('teachers').select('*').order('row_no').order('sort');
    if (data?.length) ROWS.splice(0, ROWS.length, ...[...new Set(data.map(t => t.row_no))].map(n => data.filter(t => t.row_no === n).map(t => ({ name: t.name, role: t.role || '', id: t.id_no, joined: t.joined, details: t.details, src: !t.photo || t.photo.startsWith('images/') ? t.photo : db.storage.from('department-public').getPublicUrl(t.photo).data.publicUrl }))));
    for (const row of ROWS) {
      const people = row.filter(t => only.test(t.role)); if (!people.length) continue;
      const g = el('div', '', box); g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:20px;margin-bottom:20px';
      for (const t of people) {
        const f = el('figure', '', g); f.style.margin = 0;
        const i = el('img', '', f); i.src = t.src || `images/advisory/${t.img}.jpg`; i.alt = t.name; i.style.cssText = 'width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top;border-radius:8px';
        el('strong', t.name, el('figcaption', '', f)); el('div', t.role, f); el('div', 'ID No. ' + t.id, f); el('div', 'Joined ' + t.joined, f); if (t.details) el('div', t.details, f);
      }
    }
  } else {
    el('h2', 'Check your result', box);
    const f = el('form', '', box), css = 'display:block;width:100%;max-width:420px;margin:8px 0;padding:11px;font:inherit';
    for (const [k, label] of [['roll_number','Roll number'],['registration_number','Registration number'],['session','Session, e.g. 2022-23'],['exam_name','Exam name, as written in the notice']]) {
      const i = el('input', '', f); i.name = k; i.placeholder = i.ariaLabel = label; i.required = true; i.style.cssText = css;
    }
    el('button', 'Check result', f).style.cssText = css;
    const out = el('div', '', box); out.setAttribute('aria-live', 'polite');
    f.onsubmit = async e => {
      e.preventDefault(); out.textContent = 'Checking…';
      const { data, error } = await db.functions.invoke('student-result-lookup', { body: Object.fromEntries(new FormData(f)) });
      out.textContent = '';
      if (error) return void (out.textContent = 'The results service did not respond. Please try again later.');
      const r = data.result; if (!r) return void (out.textContent = 'No published result matches these details.');
      for (const [label, v] of [['Name', r.student_name], ['Roll', r.roll_number], ['Exam', r.exam_name], ['GPA', r.gpa], ['Result', r.result_status]]) el('p', `${label}: ${v ?? '—'}`, out);
    };
  }
}
new MutationObserver(draw).observe(main, { childList: true }); draw();
})();
addEventListener('hashchange', () => location.reload());
(() => {
  const main = document.getElementById('pageContainer');
  const add = () => {
    const card = document.getElementById('sectionContentCard');
    if (!card || card.querySelector('[data-contact-panel]') || card.querySelector('h1')?.textContent !== 'Contact Us') return;
    const box = el('section'); box.id = 'Contact Us'; box.className = 'contact-experience'; box.dataset.contactPanel = 'true';
    card.querySelector('.content-banner').after(box);

    const intro = el('div', '', box); intro.className = 'contact-intro';
    const kicker = el('span', 'WE WOULD BE GLAD TO HEAR FROM YOU', intro); kicker.className = 'contact-kicker';
    el('h2', 'How can we help?', intro);
    el('p', 'Send your question or enquiry to the Department of Mathematics. The department office will review your message and respond using the email address you provide.', intro);

    const layout = el('div', '', box); layout.className = 'contact-layout';
    const formCard = el('div', '', layout); formCard.className = 'contact-form-card';
    const formHead = el('div', '', formCard); formHead.className = 'contact-form-head';
    el('h3', 'Send a message', formHead);
    el('p', 'Fields marked with * are required.', formHead);
    const form = el('form', '', formCard); form.className = 'contact-form';
    const grid = el('div', '', form); grid.className = 'contact-fields-grid';
    const field = (parent, name, label, type, max, required = false, placeholder = '') => {
      const wrap = el('label', '', parent); wrap.className = 'contact-field';
      const caption = el('span', label + (required ? ' *' : ''), wrap);
      const input = el(type === 'textarea' ? 'textarea' : 'input', '', wrap);
      if (type === 'textarea') { input.rows = 5; input.maxLength = max; } else { input.type = type; input.maxLength = max; }
      input.name = name; input.placeholder = placeholder; input.required = required; input.autocomplete = name === 'email' ? 'email' : name === 'name' ? 'name' : name === 'phone' ? 'tel' : 'off';
      if (required) input.setAttribute('aria-required','true');
      return input;
    };
    field(grid, 'name', 'Your name', 'text', 100, true, 'Enter your full name');
    field(grid, 'email', 'Email address', 'email', 150, true, 'you@example.com');
    field(grid, 'phone', 'Phone number (optional)', 'tel', 30, false, 'A number we can reach you on');
    field(grid, 'subject', 'Subject', 'text', 150, true, 'What is your message about?');
    const message = field(form, 'message', 'Your message', 'textarea', 2000, true, 'Write your question or enquiry here…'); message.classList.add('contact-message-input');
    const hidden = field(form, 'website', 'Leave this field empty', 'text', 100, false, ''); hidden.tabIndex = -1; hidden.autocomplete = 'off'; hidden.className = 'contact-honeypot'; hidden.setAttribute('aria-hidden','true'); hidden.parentElement.hidden = true;
    const actions = el('div', '', form); actions.className = 'contact-form-actions';
    const send = el('button', '', actions); send.type = 'submit'; send.className = 'contact-send-button';
    el('span', 'Send message', send); el('span', '→', send).setAttribute('aria-hidden','true');
    el('p', 'Your details will only be used to respond to this enquiry.', actions).className = 'contact-privacy-note';
    const status = el('div', '', form); status.className = 'contact-form-status'; status.setAttribute('role','status'); status.setAttribute('aria-live','polite');

    const aside = el('aside', '', layout); aside.className = 'contact-side-card';
    el('span', 'DEPARTMENT OFFICE', aside).className = 'contact-kicker';
    el('h3', 'Visit the department', aside);
    const address = el('p', 'Department of Mathematics, Chittagong College, College Road, Chawkbazar, Chattogram 4203, Bangladesh', aside); address.className = 'contact-address';
    const links = el('div', '', aside); links.className = 'contact-quick-links';
    for (const [label, href] of [['Get directions', 'https://www.google.com/maps/search/?api=1&query=Chittagong+College+Chawkbazar'], ['Read notices', 'notice.html'], ['Check results', 'results.html'], ['Meet the faculty', 'faculty-staff.html']]) {
      const a = el('a', label + ' ↗', links); a.href = href; if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
    }
    const mapWrap = el('div', '', aside); mapWrap.className = 'contact-map-wrap';
    const map = el('iframe', '', mapWrap); map.src = 'https://www.google.com/maps?q=Chittagong+College&output=embed'; map.title = 'Map of Chittagong College'; map.loading = 'lazy'; map.referrerPolicy = 'no-referrer-when-downgrade';

    form.onsubmit = async event => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (data.website) return;
      delete data.website;
      data.name = String(data.name || '').trim(); data.email = String(data.email || '').trim();
      data.phone = String(data.phone || '').trim() || null; data.subject = String(data.subject || '').trim(); data.message = String(data.message || '').trim();
      if (!data.name || !data.email || !data.subject || !data.message) { status.textContent = 'Please complete all required fields.'; status.className = 'contact-form-status is-error'; return; }
      send.disabled = true; send.firstChild.textContent = 'Sending…'; status.textContent = '';
      try {
        const { error } = await db.from('contact_messages').insert(data);
        if (error) throw error;
        form.reset(); status.textContent = 'Thank you. Your message has been sent to the department office.'; status.className = 'contact-form-status is-success';
      } catch (error) {
        console.error('Contact message could not be submitted:', error);
        status.textContent = 'Your message could not be sent right now. Please try again later or contact the department office directly.'; status.className = 'contact-form-status is-error';
      } finally { send.disabled = false; send.firstChild.textContent = 'Send message'; }
    };
    if (decodeURIComponent(location.hash.slice(1)) === 'Contact Us') requestAnimationFrame(() => box.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  new MutationObserver(add).observe(main, { childList: true, subtree: true }); add();
})();

(async () => {
  const track = document.querySelector('.notice-ticker-track'); if (!track) return;
  const { data } = await db.from('notices').select('title,published_on,expires_on').eq('status', 'published').order('published_on', { ascending: false }).limit(30);
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
  const live = (data || []).filter(n => !n.expires_on || n.expires_on >= today); if (!live.length) return;
  const day = live.filter(n => n.published_on === live[0].published_on);
  track.textContent = '';
  for (let k = 0; k < 2; k++) for (const n of day) { el('span', n.title, track).className = 'notice-ticker-item'; el('span', '•', track).className = 'notice-ticker-sep'; }
})();
(async () => {
  const main = document.getElementById('pageContainer');
  const { data } = await db.from('site_text').select('key,value'); if (!data?.length) return;
  const T = Object.fromEntries(data.map(r => [r.key, r.value]));
  const put = (node, v) => { if (node && v && node.textContent !== v) { node.textContent = v; node.style.whiteSpace = 'pre-line'; } };
  const apply = () => {
    const body = main.querySelector('.welcome-body-copy'); put(body, T.welcome);
    put(main.querySelector('.about-overview-grid p'), T.about);
    const card = document.getElementById('sectionContentCard'); if (!card) return;
    put(card.querySelector('.content-split-grid p'), T[card.querySelector('h1')?.textContent]);
    put(card.querySelector('p'), T[document.body.dataset.page]);
  };
  new MutationObserver(apply).observe(main, { childList: true }); apply();
})();
