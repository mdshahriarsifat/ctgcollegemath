(() => {
const page = document.body.dataset.page, main = document.getElementById('pageContainer');
const T = [['Mohammad Morshed Alam','Professor, Head of the Department','morshed','Prof. '],['Laila Arjuman Banu','Associate Professor','laila'],['Abdur Rahim','Associate Professor','rahim'],['Jesmin Akter','Associate Professor','jesmin'],['Faisal Mohammad Mainol Quader','Assistant Professor','faisal'],['Rezaur Rahman Azad','Assistant Professor','rezaur'],['Md. Sarwar Imran','Assistant Professor','sarwar'],['Md. Rahmat Ullah','Lecturer','rahma'],['Mohammed Kamrul Hasan','Lecturer','kamrul-h']];
async function draw() {
  const card = document.getElementById('sectionContentCard');
  if (!card || card.querySelector('#live')) return;
  const sub = card.querySelector('h1')?.textContent || '';
  const faculty = ['faculty-staff','people'].includes(page) && /Faculty|Professors|Lecturers/.test(sub) && !/Guest/.test(sub);
  if (!faculty && page !== 'results' && page !== 'notice') return;
  const box = el('section'); box.id = 'live'; card.querySelector('.content-banner').after(box);
  if (faculty) {
    box.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:20px;margin:24px 0';
    const only = /^Assistant/.test(sub) ? /^(Assistant|Lecturer)/ : /^Professors/.test(sub) ? /^(Professor|Associate)/ : /./;
    for (const [name, role, img, pre = ''] of T.filter(t => only.test(t[1]))) {
      const f = el('figure', '', box); f.style.margin = 0;
      const i = el('img', '', f); i.src = `images/advisory/${img}.jpg`; i.alt = name; i.style.cssText = 'width:100%;aspect-ratio:4/5;object-fit:cover;object-position:top;border-radius:8px';
      el('strong', pre + name, el('figcaption', '', f)); el('div', role, f);
    }
  } else if (page === 'notice') {
    el('h2', 'Latest notices', box);
    const { data, error } = await db.from('notices').select('title,body,category,file_path,published_on,expires_on').eq('status', 'published').order('published_on', { ascending: false }).limit(50);
    if (error) return void el('p', 'Notices could not be loaded. Refresh to try again.', box);
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
    const list = data.filter(n => !n.expires_on || n.expires_on >= today);
    if (!list.length) el('p', 'No notices published yet.', box);
    for (const n of list) {
      const d = el('details', '', box); d.style.margin = '12px 0';
      el('summary', [n.published_on, n.title].filter(Boolean).join('  '), d);
      el('p', n.body, d).style.whiteSpace = 'pre-wrap';
      if (n.file_path) el('a', 'Open attachment', d).href = db.storage.from('department-public').getPublicUrl(n.file_path).data.publicUrl;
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
    const map = el('iframe', '', box); map.src = 'https://www.google.com/maps?q=Chittagong+College&output=embed'; map.title = 'Map of Chittagong College'; map.loading = 'lazy'; map.style.cssText = 'width:100%;height:320px;border:0;margin-top:12px';
  };
  new MutationObserver(add).observe(main, { childList: true }); add();
})();
