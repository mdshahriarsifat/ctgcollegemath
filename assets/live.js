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
    for (const row of ROWS) {
      const people = row.filter(t => only.test(t.role)); if (!people.length) continue;
      const g = el('div', '', box); g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:20px;margin-bottom:20px';
      for (const t of people) {
        const f = el('figure', '', g); f.style.margin = 0;
        const i = el('img', '', f); i.src = `images/advisory/${t.img}.jpg`; i.alt = t.name; i.style.cssText = 'width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top;border-radius:8px';
        el('strong', t.name, el('figcaption', '', f)); el('div', t.role, f); el('div', 'ID No. ' + t.id, f); el('div', 'Joined ' + t.joined, f);
      }
    }
  } else if (page === 'notice') {
    el('h2', 'Latest notices', box);
    const { data, error } = await db.from('notices').select('title,body,file_path,published_on,expires_on').eq('status', 'published').order('published_on', { ascending: false }).order('created_at', { ascending: false }).limit(1000);
    if (error) return void el('p', 'Notices could not be loaded. Refresh to try again.', box);
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
    el('style', '.nl{list-style:none;padding:0}.nr{display:grid;grid-template-columns:48px 1fr 40px;gap:14px;align-items:center;background:#fff;border:1px solid #e3e8f0;border-left:4px solid #007A33;border-radius:12px;padding:14px 16px;margin:12px 0;box-shadow:0 6px 18px rgba(8,40,91,.06);transition:box-shadow .2s,transform .2s}.nr:hover{transform:translateY(-2px);box-shadow:0 12px 26px rgba(8,40,91,.12)}.nn{width:44px;height:44px;border-radius:50%;background:#061E45;color:#fff;display:grid;place-items:center;font-weight:700}.nr a{color:#061E45;text-decoration:none}.nt{font-weight:700;overflow-wrap:anywhere}.nr small{display:block;color:#5b6b85}.nr .ni{width:40px;height:40px;border-radius:10px;background:#e8f5ee;color:#007A33;display:grid;place-items:center;font-size:20px}', box);
    const ol = el('ol', '', box); ol.className = 'nl';
    data.forEach((n, i) => {
      if (n.expires_on && n.expires_on < today) return;
      const url = n.file_path && db.storage.from('department-public').getPublicUrl(n.file_path).data.publicUrl;
      const li = el('li', '', ol); li.className = 'nr';
      el('span', String(data.length - i), li).className = 'nn';
      const mid = el('div', '', li), title = el(url ? 'a' : 'span', n.title, mid); title.className = 'nt';
      el('small', (n.published_on || '').split('-').reverse().join('/'), mid);
      if (n.body) { const d = el('details', '', mid); el('summary', 'Details', d); el('p', n.body, d).style.whiteSpace = 'pre-wrap'; }
      if (url) { const icon = el('a', '↗', li); icon.className = 'ni'; icon.ariaLabel = 'Open file: ' + n.title; for (const a of [title, icon]) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; } }
    });
    if (!ol.children.length) el('p', 'No notices published yet.', box);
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
