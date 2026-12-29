(() => {
  'use strict';
  const main = document.getElementById('pageContainer');
  let all = [], loaded = false, failed = false;
  const el = (tag, text, parent) => window.el(tag, text, parent);

  function mount() {
    const root = document.getElementById('noticeRoot');
    if (!root || root.dataset.ready === '1') return;
    root.dataset.ready = '1';
    root.className = 'notice-experience';
    root.innerHTML = `
      <section class="notice-hero">
        <div class="notice-hero-copy">
          <span class="notice-kicker">DEPARTMENT OF MATHEMATICS · CHITTAGONG COLLEGE</span>
          <h1>Notice Board</h1>
          <p>Official announcements, academic updates and important information for students.</p>
        </div>
        <div class="notice-hero-mark" aria-hidden="true">নোটিশ</div>
      </section>
      <section class="notice-tools" aria-label="Notice filters">
        <form class="notice-search" id="noticeSearchForm">
          <label class="notice-query"><span>Search notices</span><input id="noticeQuery" type="search" placeholder="Search by title or notice number" autocomplete="off"></label>
          <label><span>From</span><input id="noticeFrom" type="date"></label>
          <label><span>To</span><input id="noticeTo" type="date"></label>
          <button class="notice-search-button" type="submit">Search notices</button>
          <button class="notice-reset-button" id="noticeReset" type="button">Reset</button>
        </form>
      </section>
      <div class="notice-results-head">
        <div><span class="notice-kicker">LATEST UPDATES</span><h2>Published notices</h2><p id="noticeCount">Loading notices…</p></div>
        <div class="notice-view-tools">
          <div class="notice-view-switch" role="group" aria-label="Display style"><button type="button" class="is-active" data-view="cards">Cards</button><button type="button" data-view="table">Table</button></div>
          <label class="notice-per-page">Show <select id="noticePerPage"><option>10</option><option>20</option><option>50</option></select></label>
        </div>
      </div>
      <section id="noticeList" class="notice-list" aria-live="polite"><div class="notice-loading">Loading notices…</div></section>
      <nav id="noticePagination" class="notice-pagination" aria-label="Notice pages"></nav>`;

    const query = root.querySelector('#noticeQuery');
    const from = root.querySelector('#noticeFrom');
    const to = root.querySelector('#noticeTo');
    const count = root.querySelector('#noticeCount');
    const list = root.querySelector('#noticeList');
    const pages = root.querySelector('#noticePagination');
    const form = root.querySelector('#noticeSearchForm');
    const perPage = root.querySelector('#noticePerPage');
    const reset = root.querySelector('#noticeReset');
    let q = '', start = '', end = '', page = 0, pageSize = 10, view = 'cards';

    const viewButtons = [...root.querySelectorAll('[data-view]')];
    viewButtons.forEach(button => button.addEventListener('click', () => {
      view = button.dataset.view;
      viewButtons.forEach(b => b.classList.toggle('is-active', b === button));
      draw();
    }));
    form.addEventListener('submit', event => {
      event.preventDefault(); q = query.value.trim().toLowerCase(); start = from.value; end = to.value; page = 0; draw();
    });
    reset.addEventListener('click', () => {
      form.reset(); q = ''; start = ''; end = ''; page = 0; draw();
    });
    perPage.addEventListener('change', () => { pageSize = Number(perPage.value) || 10; page = 0; draw(); });

    function fileUrl(item) {
      return item.file_path ? db.storage.from('department-public').getPublicUrl(item.file_path).data.publicUrl : '';
    }
    function openFile(item, parent) {
      const url = fileUrl(item);
      if (!url) return;
      const link = el('a', '', parent); link.href = url; link.target = '_blank'; link.rel = 'noopener';
      link.className = 'notice-file-link'; link.textContent = /\.pdf$/i.test(item.file_path) ? 'View PDF ↗' : 'View attachment ↗';
    }
    function draw() {
      list.textContent = ''; pages.textContent = '';
      if (!loaded) { el('div', 'Loading published notices…', list).className = 'notice-loading'; return; }
      if (failed) { el('div', 'Notices could not be loaded. Please refresh the page or try again later.', list).className = 'notice-empty'; return; }
      const rows = all.filter(item => {
        const title = (item.title || '').toLowerCase();
        const numberMatch = String(item.no).includes(q);
        return (!q || title.includes(q) || numberMatch) && (!start || item.published_on >= start) && (!end || item.published_on <= end);
      });
      count.textContent = `${rows.length} ${rows.length === 1 ? 'notice' : 'notices'} found`;
      if (!rows.length) { el('div', 'No notices match your search. Try changing the keywords or date range.', list).className = 'notice-empty'; return; }
      page = Math.min(page, Math.max(0, Math.ceil(rows.length / pageSize) - 1));
      const visible = rows.slice(page * pageSize, (page + 1) * pageSize);
      if (view === 'table') {
        const wrap = el('div', '', list); wrap.className = 'notice-table-wrap';
        const table = el('table', '', wrap); const head = el('thead', '', table); const headerRow = el('tr', '', head);
        ['Notice', 'Category', 'Published', 'Attachment'].forEach(label => el('th', label, headerRow));
        const body = el('tbody', '', table);
        visible.forEach(item => {
          const tr = el('tr', '', body); el('td', item.title, tr); el('td', item.category || 'General', tr);
          el('td', formatDate(item.published_on), tr);
          const file = el('td', '', tr); openFile(item, file); if (!item.file_path) el('span', '—', file);
        });
      } else {
        visible.forEach(item => {
          const card = el('article', '', list); card.className = 'notice-card';
          const date = el('div', '', card); date.className = 'notice-date-tile';
          const parts = (item.published_on || '').split('-');
          el('strong', parts[2] || '—', date);
          el('span', parts[1] ? new Date(Number(parts[0]), Number(parts[1]) - 1, 1).toLocaleString('en', { month: 'short' }) : 'DATE', date);
          el('small', parts[0] || '', date);
          const body = el('div', '', card); body.className = 'notice-card-body';
          const meta = el('div', '', body); meta.className = 'notice-meta';
          const tag = el('span', item.category || 'General', meta); tag.className = 'notice-category';
          el('span', `Notice #${item.no}`, meta).className = 'notice-number';
          el('h3', item.title, body);
          if (item.body) {
            const details = el('details', '', body); el('summary', 'Read notice details', details);
            el('p', item.body, details).className = 'notice-body-copy';
          }
          const actions = el('div', '', card); actions.className = 'notice-card-actions';
          if (item.file_path) openFile(item, actions); else el('span', 'No attachment', actions).className = 'notice-no-file';
        });
      }
      const totalPages = Math.ceil(rows.length / pageSize);
      if (totalPages > 1) {
        const label = el('span', `Page ${page + 1} of ${totalPages}`, pages); label.className = 'notice-page-label';
        const prev = el('button', 'Previous', pages); prev.disabled = page === 0; prev.addEventListener('click', () => { page--; draw(); });
        const next = el('button', 'Next', pages); next.disabled = page >= totalPages - 1; next.addEventListener('click', () => { page++; draw(); });
      }
    }
    function formatDate(value) {
      if (!value) return '—';
      const [y, m, d] = value.split('-'); return `${d}/${m}/${y}`;
    }
    root.drawNotices = draw;
    draw();
  }

  const observer = new MutationObserver(mount);
  observer.observe(main, { childList: true, subtree: true });
  mount();

  (async () => {
    const { data, error } = await db.from('notices').select('title,body,category,file_path,published_on,expires_on').eq('status', 'published').order('published_on', { ascending: false }).order('created_at', { ascending: false }).limit(1000);
    loaded = true; failed = !!error;
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Dhaka' });
    all = (data || []).filter(item => (!item.expires_on || item.expires_on >= today) && !(item.category || '').toLowerCase().startsWith('routine')).map((item, index) => ({ ...item, no: index + 1 }));
    document.getElementById('noticeRoot')?.drawNotices?.();
  })();
})();
