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
    if (!card || card.querySelector('#contact') || card.querySelector('h1')?.textContent !== 'Contact Us') return;
    const box = el('section'); box.id = 'contact'; card.querySelector('.content-banner').after(box);
    el('h2', 'Visit the department', box);
    el('p', 'Department of Mathematics, Chittagong College, College Road, Chawkbazar, Chattogram, Bangladesh', box);
    el('p', 'For admission, examinations, certificates and other enquiries, visit the department office during college working hours. Bring your student ID or academic documents.', box);
    for (const [label, href] of [['Get directions', 'https://www.google.com/maps/search/?api=1&query=Chittagong+College+Chawkbazar'], ['Read notices', 'notice.html'], ['Check results', 'results.html'], ['Meet the faculty', 'faculty-staff.html']]) {
      const a = el('a', label, box); a.href = href; a.className = 'btn-outline-navy'; a.style.cssText = 'display:inline-block;margin:4px 8px 4px 0;text-decoration:none';
    }
    const form = el('form', '', box);
    el('h2', 'Send us your question', form);
    const css = 'display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:11px;font:inherit;border:1px solid #cbd5e1;border-radius:8px';
    for (const [name, label, type, max, required] of [['name','Your name','text',100,true],['email','Email','email',150,true],['phone','Phone (optional)','tel',30],['subject','Subject','text',150,true],['message','Your question','textarea',2000,true],['website','Leave this empty','text',100]]) {
      const i = el(type === 'textarea' ? 'textarea' : 'input', '', form);
      if (type === 'textarea') i.rows = 5; else i.type = type;
      i.name = name; i.placeholder = i.ariaLabel = label; i.maxLength = max; i.required = !!required; i.style.cssText = css;
      if (name === 'website') { i.style.display = 'none'; i.tabIndex = -1; i.autocomplete = 'off'; }
    }
    const send = el('button', 'Send message', form); send.className = 'btn-outline-navy';
    const status = el('p', '', form); status.setAttribute('role', 'status');
    form.onsubmit = async e => {
      e.preventDefault(); const { website, ...data } = Object.fromEntries(new FormData(form));
      if (website) return;
      send.disabled = true; status.textContent = 'Sending…';
      const { error } = await db.from('contact_messages').insert(data);
      send.disabled = false;
      if (error) return void (status.textContent = 'Your message could not be sent. Please try again or visit the office.');
      form.reset(); status.textContent = 'Thank you. Your message has been sent to the department.';
    };
    const map = el('iframe', '', box); map.src = 'https://www.google.com/maps?q=Chittagong+College&output=embed'; map.title = 'Map of Chittagong College'; map.loading = 'lazy'; map.style.cssText = 'width:100%;height:320px;border:0;margin-top:12px';
  };
  new MutationObserver(add).observe(main, { childList: true }); add();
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
