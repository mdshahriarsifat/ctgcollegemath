(() => {
  'use strict';
  const main = document.getElementById('pageContainer');
  const mount = () => {
    const root = document.getElementById('routineRoot');
    if (!root || root.dataset.ready === '1') return;
    root.dataset.ready = '1'; root.className = 'routine-experience';
    root.innerHTML = `
      <header class="routine-hero"><span class="routine-kicker">DEPARTMENT OF MATHEMATICS · CHITTAGONG COLLEGE</span><h1>Class Routines</h1><p>Find the latest published class and examination routines. Choose your programme and session to open its official PDF.</p></header>
      <div class="routine-summary"><div><span class="routine-kicker">ACADEMIC RESOURCES</span><h2>Available class routines</h2><p id="routineCount">Loading published routines…</p></div></div>
      <section id="routineGrid" class="routine-grid" aria-live="polite"><div class="routine-empty">Loading routines…</div></section>
      <a class="routine-back" href="notice.html">← Back to Notice Board</a>`;
    load(root).catch(error => {
      const grid = root.querySelector('#routineGrid'); grid.textContent = '';
      const message = document.createElement('div'); message.className = 'routine-empty';
      message.textContent = 'Class routines could not be loaded. Please refresh the page or contact the department office.'; grid.append(message);
      console.error('Routine directory failed:', error);
    });
  };
  async function load(root) {
    if (!window.db) throw new Error('Database connection is unavailable');
    const { data, error } = await db.from('class_routines').select('id,class_name,session_label,academic_year,description,routine_path,sort_order').eq('status','published').order('sort_order',{ascending:true}).order('class_name',{ascending:true});
    if (error) throw error;
    const grid = root.querySelector('#routineGrid'); grid.textContent = '';
    root.querySelector('#routineCount').textContent = `${(data || []).length} published ${(data || []).length === 1 ? 'routine' : 'routines'}`;
    if (!data?.length) { const empty = document.createElement('div'); empty.className = 'routine-empty'; empty.textContent = 'No class routines have been published yet. Please check again later.'; grid.append(empty); return; }
    for (const row of data) {
      const card = document.createElement('article'); card.className = 'routine-card';
      const head = document.createElement('div'); head.className = 'routine-card-head';
      const icon = document.createElement('span'); icon.className = 'routine-class-icon'; icon.textContent = '∑'; icon.setAttribute('aria-hidden','true'); head.append(icon);
      const badge = document.createElement('span'); badge.className = 'routine-status'; badge.textContent = 'PDF ROUTINE'; head.append(badge);
      const pdfUrl = db.storage.from('department-public').getPublicUrl(row.routine_path).data.publicUrl;
      const titleLink = document.createElement('a'); titleLink.className = 'routine-title-link'; titleLink.href = pdfUrl; titleLink.target = '_blank'; titleLink.rel = 'noopener'; titleLink.setAttribute('aria-label', `Open routine PDF for ${row.class_name}, session ${row.session_label}`);
      const title = document.createElement('h3'); title.textContent = row.class_name;
      const session = document.createElement('p'); session.className = 'routine-session'; session.textContent = `Session: ${row.session_label}`;
      titleLink.append(title, session);
      const year = document.createElement('p'); year.className = 'routine-meta'; year.textContent = row.academic_year ? `Academic year: ${row.academic_year}` : '';
      const link = document.createElement('a'); link.className = 'routine-pdf'; link.href = pdfUrl; link.target = '_blank'; link.rel = 'noopener'; link.textContent = 'Open routine PDF ↗';
      card.append(head, titleLink); if (row.academic_year) card.append(year); if (row.description) { const desc = document.createElement('p'); desc.className = 'routine-meta'; desc.textContent = row.description; card.append(desc); } card.append(link); grid.append(card);
    }
  }
  new MutationObserver(mount).observe(main, { childList: true, subtree: true });
  window.addEventListener('ccmc:routine-mount', mount); mount();
})();
