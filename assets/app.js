(function () {
      const IMAGES = [
        'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=1200&q=80'
      ];
      const HOD_IMAGE_URL = 'https://i.ibb.co.com/B2wt7sFB/IMG-20261201-WA0036-768x993.webp';
      const HOD_NAME = 'Professor Mohammad Morshed Alam';

      const TICKER_NOTICES = [
        'সাময়িক পরীক্ষার সময়সূচি',
        '২০২৪-২০২৫ শিক্ষাবর্ষের মাস্টার্স শেষপর্ব (নিয়মিত) ভর্তি সংক্রান্ত বিজ্ঞপ্তি',
        'প্রিলিমিনারী টু মাস্টার্স-২০২৪ এর ইনকোর্স পরীক্ষার ফলাফল',
        'বি.এসসি (অনার্স) চূড়ান্ত পরীক্ষা-২০২৫ এর ফলাফল সংক্রান্ত নোটিশ',
        'জাতীয় গণিত অলিম্পিয়াড-২০২৬ এর রেজিস্ট্রেশন কার্যক্রম চলমান'
      ];

      const VT_SCENES = [
        { id: 1, name: 'Main Academic Building', mapX: '42%', mapY: '42%', thumb: IMAGES[3], pano: 'https://pannellum.org/images/alma.jpg' },
        { id: 2, name: 'Mathematics Department Corridor', mapX: '24%', mapY: '56%', thumb: IMAGES[0], pano: 'https://pannellum.org/images/bma-0.jpg' },
        { id: 3, name: 'Seminar Library & Hall', mapX: '62%', mapY: '34%', thumb: IMAGES[5], pano: 'https://pannellum.org/images/bma-1.jpg' },
        { id: 4, name: 'Central Campus Lawn', mapX: '54%', mapY: '64%', thumb: IMAGES[1], pano: 'https://pannellum.org/images/cerro-toco-0.jpg' },
        { id: 5, name: 'Lecture Gallery', mapX: '76%', mapY: '52%', thumb: IMAGES[4], pano: 'https://pannellum.org/images/from-tree.jpg' }
      ];

      const SECTIONS = {
        about: {
 title: 'About',
 intro: 'The history, purpose and facilities of the Department of Mathematics.',
          image: IMAGES[3],
          items: ["Head's Welcome", 'Department Overview', 'History & Heritage', 'Mission & Vision', 'Campus & Facilities', 'Contact Us']
        },
        'faculty-staff': {
 title: 'Faculty & Staff',
 intro: 'The teachers of the Department of Mathematics.',
          image: IMAGES[4],
          items: ['All Faculty', 'Professors & Associate Professors', 'Assistant Professors & Lecturers', 'Guest / Visiting Faculty', 'Administration (Head & Office)', 'Office Staff']
        },
        results: {
 title: 'Results',
 intro: 'Search published examination results.',
          image: IMAGES[5],
          items: ['Undergraduate Results', 'Honours Final Year Results', 'M.Sc Results', 'Exam Schedules & Routines', 'Academic Calendar', 'Grading Policy']
        },
        notice: {
 title: 'Notice',
 intro: 'Official notices from the department.',
          image: IMAGES[1],
          items: ['All notices']
        },
        academics: {
 title: 'Academics',
 intro: 'Explore undergraduate and graduate mathematics programs, curricula, and academic support at Chittagong College.',
          image: IMAGES[0],
          groups: [
            { name: 'Undergraduate', items: ['Why Mathematics?', 'B.Sc (Honours) Curriculum', 'Courses & Syllabus', 'Calculus & Core Track', 'Math Help Desk / Tutorial', 'Honours Program', 'Practical / Lab Work', 'Careers in Mathematics', 'Teaching Pathways', 'M.Sc Progression', 'Reading & Seminar Group', 'Math Club & Olympiad', 'Undergraduate FAQ'] },
            { name: 'Graduate', items: ['M.Sc Admissions', 'Graduate Programs & Courses', 'Degree Requirements', 'Current M.Sc Students', 'Alumni Network', 'Graduate FAQ & Contact'] }
          ]
        },
        research: {
 title: 'Research',
 intro: 'Discover research activities, faculty specializations, publications, and academic collaborations in the Department of Mathematics. Sed ut perspiciatis unde omnis iste natus error.',
          image: IMAGES[2],
          items: ['Research Highlights', 'Publications & Grants', 'Faculty by Specialty', 'Journals & Academic Roles']
        },
        people: {
 title: 'People',
 intro: 'Meet the faculty members, administrative leadership, office staff, and student representatives of the department.',
          image: IMAGES[4],
          items: ['Administration (Head & Office)', 'All Faculty', 'Professors & Associate Professors', 'Assistant Professors & Lecturers', 'Guest / Visiting Faculty', 'Office Staff', 'Student Representatives', 'Former / Retired Faculty', 'In Memoriam']
        },
        'news-events': {
 title: 'News & Events',
 intro: 'Stay updated with departmental notices, colloquiums, seminars, workshops, and academic outreach programs.',
          image: IMAGES[1],
          items: ['Department News', 'Upcoming Events & Notices', 'Colloquium / Guest Lectures', 'Seminars & Workshops', 'Annual Math Conference / Olympiad', 'Community & School Outreach']
        },
        resources: {
 title: 'Resources',
 intro: 'Access dedicated academic resources, references, and materials for faculty and students.',
          image: IMAGES[5],
          items: ['Faculty Resources', 'Student Resources (Honours & M.Sc)']
        },
      };

      const toggleBtn = document.getElementById('menuToggleBtn');
      const drawer = document.getElementById('menuDrawer');
      const backdrop = document.getElementById('drawerBackdrop');
      const pageContainer = document.getElementById('pageContainer');
      const footerTourCard = document.getElementById('footerTourCard');
      const searchForm = document.getElementById('drawerSearchForm');
      const searchInput = document.getElementById('drawerSearchInput');
      const searchResultsEl = document.getElementById('drawerSearchResults');

      // Keep Routine in the expandable Menu list, not as a separate top-navigation button.
      function ensureRoutineMenuItem() {
        const menuList = document.querySelector('.drawer-accordion');
        if (!menuList || menuList.querySelector('[data-routine-menu-item]')) return;
        const item = document.createElement('li');
        item.className = 'accordion-item';
        const link = document.createElement('button');
        link.type = 'button';
        link.className = 'drawer-section-link';
        link.setAttribute('data-route-link', 'routine');
        link.setAttribute('data-routine-menu-item', 'true');
        link.innerHTML = '<span class="section-circle-icon" aria-hidden="true">+</span><span>Class Routines</span>';
        item.append(link);
        const resultsItem = menuList.querySelector('[data-route-link="results"]')?.closest('.accordion-item');
        const resourcesItem = menuList.querySelector('[data-route-link="resources"]')?.closest('.accordion-item');
        if (resultsItem) resultsItem.after(item); else if (resourcesItem) resourcesItem.after(item); else menuList.append(item);
      }
      ensureRoutineMenuItem();

      let noticeChooser = null;
      function openNoticeChooser(trigger) {
        if (noticeChooser) { noticeChooser.querySelector('.notice-choice-close')?.focus(); return; }
        setMenuState(false);
        if (!document.getElementById('ccmcNoticeChooserStyles')) {
          const style = document.createElement('style');
          style.id = 'ccmcNoticeChooserStyles';
          style.textContent = `
            .notice-choice-overlay{position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:22px;background:rgba(6,30,69,.62);backdrop-filter:blur(5px)}
            .notice-choice-dialog{width:min(760px,100%);padding:clamp(22px,4vw,36px);border:1px solid #e2e9ee;border-radius:22px;background:#fff;box-shadow:0 26px 90px rgba(0,0,0,.24);color:#10243a}
            .notice-choice-head{display:flex;justify-content:space-between;align-items:flex-start;gap:18px;margin-bottom:22px}
            .notice-choice-kicker{color:#16804e;font-size:11px;font-weight:800;letter-spacing:.13em;text-transform:uppercase}
            .notice-choice-head h2{margin:7px 0 5px;color:#10243a;font:800 clamp(23px,3vw,30px)/1.2 'Inter',sans-serif}
            .notice-choice-head p{margin:0;color:#647482;font-size:14px;line-height:1.6}
            .notice-choice-close{width:38px;height:38px;flex:0 0 38px;border:1px solid #dce5e9;border-radius:50%;background:#f7faf8;color:#33495a;font-size:23px;line-height:1;cursor:pointer}
            .notice-choice-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
            .notice-choice-card{display:flex;flex-direction:column;align-items:flex-start;min-height:190px;padding:22px;border:1px solid #dfe9e4;border-radius:16px;background:linear-gradient(145deg,#fbfdfb,#f1f8f3);text-align:left;cursor:pointer;transition:transform .18s,border-color .18s,box-shadow .18s}
            .notice-choice-card:hover,.notice-choice-card:focus-visible{transform:translateY(-3px);border-color:#78b99a;box-shadow:0 14px 28px rgba(16,60,40,.1);outline:none}
            .notice-choice-icon{display:grid;place-items:center;width:48px;height:48px;margin-bottom:18px;border-radius:13px;background:#e0f1e6;color:#176b53;font-size:24px}
            .notice-choice-card strong{color:#10243a;font-size:19px;font-weight:800}
            .notice-choice-card span:last-child{margin-top:8px;color:#647482;font-size:13px;line-height:1.6}
            @media(max-width:560px){.notice-choice-grid{grid-template-columns:1fr}.notice-choice-card{min-height:150px}.notice-choice-dialog{padding:20px}}
          `;
          document.head.append(style);
        }
        const overlay = document.createElement('div');
        overlay.className = 'notice-choice-overlay';
        overlay.innerHTML = `
          <section class="notice-choice-dialog" role="dialog" aria-modal="true" aria-labelledby="noticeChoiceTitle">
            <div class="notice-choice-head">
              <div><span class="notice-choice-kicker">Department of Mathematics</span><h2 id="noticeChoiceTitle">Notices &amp; Routines</h2><p>Choose the information you would like to browse.</p></div>
              <button type="button" class="notice-choice-close" aria-label="Close">×</button>
            </div>
            <div class="notice-choice-grid">
              <button type="button" class="notice-choice-card" data-choice-route="notice"><span class="notice-choice-icon" aria-hidden="true">▤</span><strong>Notice Board</strong><span>Official announcements, academic updates and department circulars.</span></button>
              <button type="button" class="notice-choice-card" data-choice-route="routine"><span class="notice-choice-icon" aria-hidden="true">▦</span><strong>Class Routines</strong><span>Find your class and open its latest published PDF routine.</span></button>
            </div>
          </section>`;
        const close = () => {
          overlay.remove();
          noticeChooser = null;
          document.removeEventListener('keydown', onKeyDown);
          trigger?.focus?.();
        };
        const onKeyDown = event => { if (event.key === 'Escape') close(); };
        overlay.addEventListener('click', event => {
          if (event.target === overlay || event.target.closest('.notice-choice-close')) { close(); return; }
          const choice = event.target.closest('[data-choice-route]');
          if (choice) { const route = choice.dataset.choiceRoute; close(); navigateToRoute(route); }
        });
        document.addEventListener('keydown', onKeyDown);
        document.body.append(overlay);
        noticeChooser = overlay;
        overlay.querySelector('.notice-choice-close').focus();
      }

      let autoCollapseTimer = null;
      let lastMobileToggleTime = 0;
      let lastScrollY = window.scrollY;
      let currentRouteState = { sectionKey: null, subItem: null };
      let lastOverscrollTime = 0;
      let vtCleanup = null;

      /* BUILD SEARCH INDEX */
      function buildSearchIndex() {
        const index = [];
        Object.entries(SECTIONS).forEach(([key, sec]) => {
          index.push({ type: 'Section', title: sec.title, subtitle: sec.intro.slice(0, 70) + '...', sectionKey: key, subItem: null });
          if (Array.isArray(sec.groups)) {
            sec.groups.forEach(g => {
              g.items.forEach(item => {
                index.push({ type: 'Subpage', title: item, subtitle: `${sec.title} • ${g.name}`, sectionKey: key, subItem: item });
              });
            });
          } else {
            sec.items.forEach(item => {
              index.push({ type: 'Subpage', title: item, subtitle: sec.title, sectionKey: key, subItem: item });
            });
          }
        });
        index.push({ type: 'Page', title: '360° Virtual Tour', subtitle: 'Interactive campus tour', sectionKey: 'virtual-tour', subItem: null });
        index.push({ type: 'Page', title: 'Class Routines', subtitle: 'Class-wise PDF examination routines', sectionKey: 'routine', subItem: null });
        TICKER_NOTICES.forEach(n => {
          index.push({ type: 'Notice', title: n, subtitle: 'Official Notice Board', sectionKey: 'notice', subItem: null });
        });
        return index;
      }
      const SEARCH_INDEX = buildSearchIndex();

      function renderSearchResults(query) {
        const q = (query || '').trim().toLowerCase();
        if (!q) {
          searchResultsEl.classList.remove('is-visible');
          searchResultsEl.innerHTML = '';
          return;
        }
        const matches = SEARCH_INDEX.filter(item =>
          item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q) || item.type.toLowerCase().includes(q)
        ).slice(0, 8);

        if (!matches.length) {
          searchResultsEl.innerHTML = `<div class="search-empty">No results found for "<strong>${query.replace(/</g,'&lt;')}</strong>". Try "Results", "Notice", "M.Sc", or "Faculty".</div>`;
          searchResultsEl.classList.add('is-visible');
          return;
        }

        searchResultsEl.innerHTML = matches.map((m, idx) => `
          <button type="button" class="search-result-item" data-search-idx="${idx}">
            <span class="search-result-badge">${m.type}</span>
            <span class="search-result-text">
              <span class="search-result-title">${m.title}</span>
              <span class="search-result-sub">${m.subtitle}</span>
            </span>
          </button>
        `).join('');
        searchResultsEl.classList.add('is-visible');

        searchResultsEl.querySelectorAll('.search-result-item').forEach((btn, i) => {
          btn.addEventListener('click', function () {
            const item = matches[i];
            searchResultsEl.classList.remove('is-visible');
            searchInput.value = '';
            navigateToRoute(item.sectionKey, item.subItem);
          });
        });
      }

      if (searchInput) {
        searchInput.addEventListener('input', function () {
          renderSearchResults(searchInput.value);
        });
        searchInput.addEventListener('focus', function () {
          if (searchInput.value.trim()) renderSearchResults(searchInput.value);
        });
      }
      if (searchForm) {
        searchForm.addEventListener('submit', function (e) {
          e.preventDefault();
          const q = (searchInput.value || '').trim().toLowerCase();
          if (!q) return;
          const first = SEARCH_INDEX.find(item =>
            item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
          );
          if (first) {
            searchResultsEl.classList.remove('is-visible');
            searchInput.value = '';
            navigateToRoute(first.sectionKey, first.subItem);
          } else {
            renderSearchResults(searchInput.value);
          }
        });
      }

      function clearAutoCollapseTimer() {
        if (autoCollapseTimer) { clearTimeout(autoCollapseTimer); autoCollapseTimer = null; }
      }
      function cleanupVirtualTour() {
        if (typeof vtCleanup === 'function') { vtCleanup(); vtCleanup = null; }
      }
      function resetScrollToTop() {
        const html = document.documentElement;
        const prev = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        window.scrollTo(0, 0);
        document.body.scrollTop = 0;
        html.scrollTop = 0;
        lastScrollY = 0;
        html.style.scrollBehavior = prev;
      }
      function setMenuState(isOpen) {
        toggleBtn.classList.toggle('is-active', isOpen);
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        drawer.classList.toggle('is-open', isOpen);
        drawer.setAttribute('aria-hidden', String(!isOpen));
        backdrop.classList.toggle('is-open', isOpen);
        backdrop.setAttribute('aria-hidden', String(!isOpen));
        document.body.classList.toggle('menu-open', isOpen);
        if (!isOpen && searchResultsEl) {
          searchResultsEl.classList.remove('is-visible');
        }
      }

      toggleBtn.addEventListener('click', function () {
        setMenuState(!drawer.classList.contains('is-open'));
      });
      backdrop.addEventListener('click', function () { setMenuState(false); });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) setMenuState(false);
      });

      if (footerTourCard) {
        footerTourCard.addEventListener('click', function () { navigateToRoute('virtual-tour'); });
        footerTourCard.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateToRoute('virtual-tour'); }
        });
      }

      function getFlatItems(sectionKey) {
        const section = SECTIONS[sectionKey];
        if (!section) return [];
        if (Array.isArray(section.groups)) {
          const flat = [];
          section.groups.forEach(g => flat.push(...g.items));
          return flat;
        }
        return [...section.items];
      }

      function renderHomePage() {
        clearAutoCollapseTimer();
        cleanupVirtualTour();
        currentRouteState = { sectionKey: null, subItem: null };
        const tickerSequence = [...TICKER_NOTICES, ...TICKER_NOTICES];

        pageContainer.innerHTML = `
          <div class="home-wrapper page-transition">
            <div class="notice-ticker-bar animate-rise delay-1" id="noticeTickerBar" role="button" tabindex="0" aria-label="Open Notice Board">
              <span class="notice-ticker-badge">NOTICE</span>
              <div class="notice-ticker-viewport">
                <div class="notice-ticker-track">
                  <span class="notice-ticker-item">Open the notice board for the latest department notices</span>
                </div>
              </div>
            </div>
            <section class="welcome-section animate-rise">
              <div class="hod-photo-wrap" id="hodPhotoWrap" tabindex="0" aria-label="Department Head Photo - Tap or hover to view name">
                <img src="images/advisory/morshed.jpg" alt="Prof. Mohammad Morshed Alam, Head of Department" />
                <div class="hod-caption">
                  <strong>Prof. Mohammad Morshed Alam</strong>
                  <span>Head of the Department, Mathematics</span>
                </div>
              </div>
              <div class="welcome-text">
                <div class="welcome-intro-head">
                  <span class="section-eyebrow">Head's Welcome Note</span>
                  <h1>Welcome to the Department of Mathematics</h1>
                </div>
                <div class="welcome-body-copy">
                  <p>It is my pleasure to welcome students, guardians, former students and visitors to the Department of Mathematics, Chittagong College. Our college has served learners since 1869, and we are proud to continue that tradition of serious study.</p><p>Mathematics is more than calculation. It teaches us to think clearly, question carefully and support every conclusion with reason. These habits serve our students in science, technology, teaching, public service and daily life.</p><p>My colleagues and I aim to provide a welcoming place where no honest question is too small. I encourage our students to attend regularly, practise patiently, help one another and take part in seminars and competitions. I wish you a rewarding journey with us.</p>
                  
                  
                  <div class="hod-signature">
                    <div>
                      <strong>Prof. Mohammad Morshed Alam</strong>
                      <span>Head of the Department</span>
                    </div>
                    <button type="button" class="card-link-btn" data-nav-route="about">Read Full Message →</button>
                  </div>
                </div>
              </div>
            </section>

            

            

            <section class="about-overview-grid animate-rise delay-3">
              <div class="about-text-card">
                <span class="section-eyebrow">About The Department</span>
                <h2>Tradition of Rigor, Innovation &amp; Discovery</h2>
                <p>Established within historic Chittagong College in 1869, the Department of Mathematics offers comprehensive B.Sc (Honours) and M.Sc programs designed to cultivate deep mathematical intuition and analytical precision.</p><p>Teaching brings together core theory, problem practice and guidance from our teachers.</p>
                
                
                <div style="margin-top: 20px; display: flex; gap: 12px; flex-wrap: wrap;">
                  <button type="button" class="btn-primary" data-nav-route="virtual-tour">Launch 360° Virtual Tour</button>
                  
                </div>
              </div>
              <div class="image-collage">
                <div class="collage-item"><img src="images/about/1.jpg" alt="Mathematics graduates celebrating at Chittagong College" /></div>
                <div class="collage-item"><img src="images/about/2.jpg" alt="Department of Mathematics farewell celebration" /></div>
                <div class="collage-item"><img src="images/about/3.jpg" alt="Vice Chancellor Award for Musammat Ummey Nayma" /></div>
              </div>
            </section>
<div id="facultyWords"></div>
<div id="academicHost"></div>

            <section class="animate-rise delay-4">
              <h2 class="premium-grid-title">Explore Key Sections</h2>
              <div class="feature-grid">
                <article class="feature-card">
                  <div class="feature-card-img"><img src="${IMAGES[0]}" alt="Academics" /></div>
                  <div class="feature-card-body"><h3>Academic Programs</h3><p>Explore Undergraduate Honours and Graduate M.Sc curricula, course tracks, calculus labs, and math club activities.</p><button type="button" class="card-link-btn" data-nav-route="academics">Open Academics →</button></div>
                </article>
                <article class="feature-card">
                  <div class="feature-card-img"><img src="${IMAGES[2]}" alt="Research" /></div>
                  <div class="feature-card-body"><h3>Research &amp; Publications</h3><p>Discover faculty research highlights, grants, journals, and academic seminars hosted throughout the year.</p><button type="button" class="card-link-btn" data-nav-route="research">Open Research →</button></div>
                </article>
                <article class="feature-card">
                  <div class="feature-card-img"><img src="${IMAGES[1]}" alt="Notices and Events" /></div>
                  <div class="feature-card-body"><h3>Notices &amp; Events</h3><p>Stay up to date with admission notices, examination schedules, colloquium lectures, and recruitment announcements.</p><button type="button" class="card-link-btn" data-nav-route="notice">Open Notice Board →</button></div>
                </article>
              </div>
            </section>
          </div>
        `;

        updateActiveNavLinks('home');
        bindHomePageEvents();
      }

      function bindHomePageEvents() {
        document.querySelectorAll('[data-nav-route]').forEach(btn => {
          btn.addEventListener('click', function () { navigateToRoute(btn.getAttribute('data-nav-route')); });
        });
        const tickerBar = document.getElementById('noticeTickerBar');
        if (tickerBar) {
          tickerBar.addEventListener('click', function () { navigateToRoute('notice'); });
          tickerBar.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); navigateToRoute('notice'); } });
        }
        const hodWrap = document.getElementById('hodPhotoWrap');
        if (hodWrap) {
          hodWrap.addEventListener('click', function (e) {
            e.stopPropagation();
            hodWrap.classList.toggle('is-revealed');
          });
          document.addEventListener('click', function () {
            if (hodWrap.classList.contains('is-revealed')) hodWrap.classList.remove('is-revealed');
          });
        }
      }

      function renderVirtualTourPage() {
        clearAutoCollapseTimer();
        cleanupVirtualTour();
        currentRouteState = { sectionKey: 'virtual-tour', subItem: null };
        updateActiveNavLinks('virtual-tour');

        pageContainer.innerHTML = `
          <div class="vt-wrapper page-transition">
            <div class="vt-stage" id="vtStage">
              <div id="vtCanvasContainer"></div>
              <div class="vt-top-banner" id="vtInstructionBanner">Click and drag the panorama and use the + and – buttons to zoom in and out.</div>
              <div class="vt-top-controls">
                <button type="button" class="vt-ctrl-btn" id="vtZoomInBtn" title="Zoom in">+</button>
                <button type="button" class="vt-ctrl-btn" id="vtZoomOutBtn" title="Zoom out">−</button>
                <button type="button" class="vt-ctrl-btn" id="vtResetBtn" title="Reset view">↺</button>
                <button type="button" class="vt-ctrl-btn" id="vtFullscreenBtn" title="Fullscreen">⛶</button>
              </div>
              <button type="button" class="vt-left-fab" id="vtLeftInfoBtn" title="Tour Information">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="13" y2="16"/></svg>
              </button>
              <div class="vt-minimap" id="vtMinimap">
                <span class="vt-map-label">MAP</span>
                ${VT_SCENES.map((s, i) => `<button type="button" class="vt-hotspot ${i === 0 ? 'is-active' : ''}" data-scene-index="${i}" style="left: ${s.mapX}; top: ${s.mapY};" title="${s.name}">${s.id}</button>`).join('')}
                <div class="vt-map-btns">
                  <button type="button" class="vt-map-small-btn" id="vtResetMapBtn" title="Center view">⌖</button>
                  <button type="button" class="vt-map-small-btn" title="Expand map">⤢</button>
                </div>
              </div>
              <div class="vt-thumbnails" id="vtThumbnails">
                ${VT_SCENES.map((s, i) => `<div class="vt-thumb ${i === 0 ? 'is-active' : ''}" data-scene-index="${i}" title="${s.name}"><img src="${s.thumb}" alt="${s.name}" /><span>${s.id}. ${s.name.split(' ')[0]}</span></div>`).join('')}
              </div>
              <button type="button" class="vt-bottom-info" id="vtBottomInfoBtn" title="Scene Info">i</button>
            </div>
          </div>
        `;

        loadThree(initThreeVirtualTour);
      }

      function loadThree(done){const go=()=>{if(document.getElementById('vtCanvasContainer'))done()};if(window.THREE)return go();const t=document.createElement('script');t.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';t.onload=go;document.head.append(t)}
      function initThreeVirtualTour() {
        const container = document.getElementById('vtCanvasContainer');
        if (!container) return;
        let lon = 0, lat = 0, fov = 75, isUserInteracting = false;
        let onPointerDownMouseX = 0, onPointerDownMouseY = 0, onPointerDownLon = 0, onPointerDownLat = 0, rafId = null;
        const width = container.clientWidth || window.innerWidth;
        const height = container.clientHeight || 560;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(fov, width / height, 0.1, 1100);
        camera.target = new THREE.Vector3(0, 0, 0);
        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(width, height);
        container.innerHTML = '';
        container.appendChild(renderer.domElement);
        const geometry = new THREE.SphereGeometry(500, 60, 40);
        geometry.scale(-1, 1, 1);

        function createFallbackPanoramaTexture(label) {
          const c = document.createElement('canvas');
          c.width = 2048; c.height = 1024;
          const ctx = c.getContext('2d');
          const sky = ctx.createLinearGradient(0, 0, 0, 560);
          sky.addColorStop(0, '#1E6FD9'); sky.addColorStop(0.65, '#7CC4FA'); sky.addColorStop(1, '#E8F4FD');
          ctx.fillStyle = sky; ctx.fillRect(0, 0, 2048, 560);
          const ground = ctx.createLinearGradient(0, 560, 0, 1024);
          ground.addColorStop(0, '#2E7D32'); ground.addColorStop(1, '#1B5E20');
          ctx.fillStyle = ground; ctx.fillRect(0, 560, 2048, 464);
          ctx.fillStyle = '#F4F1EA'; ctx.fillRect(250, 320, 1548, 260);
          ctx.fillStyle = '#007A33'; ctx.fillRect(930, 350, 180, 230);
          ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 28px sans-serif'; ctx.textAlign = 'center';
          ctx.fillText('CHITTAGONG COLLEGE', 1020, 460);
          ctx.font = '20px sans-serif'; ctx.fillText(label, 1020, 500);
          const tex = new THREE.CanvasTexture(c);
          tex.wrapS = THREE.RepeatWrapping;
          return tex;
        }

        const material = new THREE.MeshBasicMaterial({ map: createFallbackPanoramaTexture(VT_SCENES[0].name) });
        const mesh = new THREE.Mesh(geometry, material);
        scene.add(mesh);
        const loader = new THREE.TextureLoader();
        loader.setCrossOrigin('anonymous');

        function loadScenePano(idx) {
          const s = VT_SCENES[idx];
          lon = 0; lat = 0;
          loader.load(s.pano, texture => { texture.wrapS = THREE.RepeatWrapping; material.map = texture; material.needsUpdate = true; }, undefined, () => { material.map = createFallbackPanoramaTexture(s.name); material.needsUpdate = true; });
          document.querySelectorAll('.vt-hotspot').forEach((el, i) => el.classList.toggle('is-active', i === idx));
          document.querySelectorAll('.vt-thumb').forEach((el, i) => el.classList.toggle('is-active', i === idx));
          const banner = document.getElementById('vtInstructionBanner');
          if (banner) banner.textContent = `${s.name} — Click and drag to look around, use + and – to zoom.`;
        }

        const dom = renderer.domElement;
        function onPointerDown(e) { isUserInteracting = true; const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; onPointerDownMouseX = cx; onPointerDownMouseY = cy; onPointerDownLon = lon; onPointerDownLat = lat; }
        function onPointerMove(e) { if (!isUserInteracting) return; const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; lon = (onPointerDownMouseX - cx) * 0.15 + onPointerDownLon; lat = (cy - onPointerDownMouseY) * 0.15 + onPointerDownLat; }
        function onPointerUp() { isUserInteracting = false; }
        dom.addEventListener('mousedown', onPointerDown);
        window.addEventListener('mousemove', onPointerMove);
        window.addEventListener('mouseup', onPointerUp);
        dom.addEventListener('touchstart', onPointerDown, { passive: true });
        window.addEventListener('touchmove', onPointerMove, { passive: true });
        window.addEventListener('touchend', onPointerUp, { passive: true });
        dom.addEventListener('wheel', e => { e.preventDefault(); fov = Math.min(100, Math.max(35, fov + e.deltaY * 0.05)); camera.fov = fov; camera.updateProjectionMatrix(); }, { passive: false });

        const zoomInBtn = document.getElementById('vtZoomInBtn');
        const zoomOutBtn = document.getElementById('vtZoomOutBtn');
        const resetBtn = document.getElementById('vtResetBtn');
        const fullscreenBtn = document.getElementById('vtFullscreenBtn');
        const resetMapBtn = document.getElementById('vtResetMapBtn');
        if (zoomInBtn) zoomInBtn.addEventListener('click', () => { fov = Math.max(35, fov - 8); camera.fov = fov; camera.updateProjectionMatrix(); });
        if (zoomOutBtn) zoomOutBtn.addEventListener('click', () => { fov = Math.min(100, fov + 8); camera.fov = fov; camera.updateProjectionMatrix(); });
        const onReset = () => { lon = 0; lat = 0; fov = 75; camera.fov = fov; camera.updateProjectionMatrix(); };
        if (resetBtn) resetBtn.addEventListener('click', onReset);
        if (resetMapBtn) resetMapBtn.addEventListener('click', onReset);
        if (fullscreenBtn) fullscreenBtn.addEventListener('click', () => { const stage = document.getElementById('vtStage'); if (!document.fullscreenElement && stage) stage.requestFullscreen && stage.requestFullscreen(); else if (document.exitFullscreen) document.exitFullscreen(); });

        document.querySelectorAll('[data-scene-index]').forEach(el => el.addEventListener('click', () => { const idx = parseInt(el.getAttribute('data-scene-index'), 10); if (!isNaN(idx) && VT_SCENES[idx]) loadScenePano(idx); }));
        [document.getElementById('vtLeftInfoBtn'), document.getElementById('vtBottomInfoBtn')].forEach(btn => { if (btn) btn.addEventListener('click', () => alert('360° Virtual Tour — Department of Mathematics, Chittagong College\n\nUse the numbered hotspots on the mini-map or thumbnails below to switch scenes.')); });

        function onResize() { const w = container.clientWidth || window.innerWidth; const h = container.clientHeight || 560; camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.setSize(w, h); }
        window.addEventListener('resize', onResize);

        function animate() {
          rafId = requestAnimationFrame(animate);
          lat = Math.max(-85, Math.min(85, lat));
          const phi = THREE.MathUtils.degToRad(90 - lat);
          const theta = THREE.MathUtils.degToRad(lon);
          camera.target.x = 500 * Math.sin(phi) * Math.cos(theta);
          camera.target.y = 500 * Math.cos(phi);
          camera.target.z = 500 * Math.sin(phi) * Math.sin(theta);
          camera.lookAt(camera.target);
          renderer.render(scene, camera);
        }
        loadScenePano(0);
        animate();
        vtCleanup = function () { cancelAnimationFrame(rafId); window.removeEventListener('mousemove', onPointerMove); window.removeEventListener('mouseup', onPointerUp); window.removeEventListener('touchmove', onPointerMove); window.removeEventListener('touchend', onPointerUp); window.removeEventListener('resize', onResize); renderer.dispose(); };
      }

      function renderSectionPage(sectionKey, activeSubItem, preserveMobileState = false) {
        clearAutoCollapseTimer();
        cleanupVirtualTour();
        const section = SECTIONS[sectionKey];
        if (!section) { renderHomePage(); return; }

        if (sectionKey === 'notice') {
          currentRouteState = {};
          pageContainer.innerHTML = '<div id="noticeRoot"></div>';
          document.getElementById('noticeRoot').dataset.sub = activeSubItem || '';
          updateActiveNavLinks(sectionKey);
          return;
        }
        const allItems = getFlatItems(sectionKey);
        const isNested = Array.isArray(section.groups);
        let currentSub = activeSubItem && allItems.includes(activeSubItem) ? activeSubItem : allItems[0];
        const currentIndex = allItems.indexOf(currentSub);
        const hasNextSub = currentIndex < allItems.length - 1;
        const hasPrevSub = currentIndex > 0;
        currentRouteState = { sectionKey, subItem: currentSub };

        let activeGroupName = null;
        if (isNested) {
          const foundGroup = section.groups.find(g => g.items.includes(currentSub));
          if (foundGroup) activeGroupName = foundGroup.name;
        }

        const secondInfoLabel = isNested ? 'Subsection' : 'Section';
        const secondInfoValue = isNested && activeGroupName ? activeGroupName : section.title;
        const thirdInfoLabel = isNested ? 'Subpage' : 'Subsection';
        const prevSidebar = document.querySelector('.section-sidebar');
        const wasCollapsed = preserveMobileState && prevSidebar ? prevSidebar.classList.contains('is-mobile-collapsed') : false;

        let sidebarInnerHTML = '';
        if (isNested) {
          sidebarInnerHTML = `
            <ul class="sidebar-nested-list">
              ${section.groups.map((group, idx) => {
                const groupHasActive = group.items.includes(currentSub);
                const expanded = idx === 0 || groupHasActive;
                return `
                  <li class="sidebar-nested-item">
                    <button type="button" class="sidebar-nested-btn ${expanded ? 'is-expanded' : ''}" aria-expanded="${expanded ? 'true' : 'false'}">
                      <span class="sidebar-nested-left"><span class="nested-plus" aria-hidden="true">${expanded ? '−' : '+'}</span><span>${group.name}</span></span>
                    </button>
                    <div class="nested-panel"><div class="nested-panel-inner"><ul class="nested-sublist">
                      ${group.items.map(item => `<li><button type="button" class="sidebar-nested-sublink ${item === currentSub ? 'is-active' : ''}" data-subitem="${item}">${item}</button></li>`).join('')}
                    </ul></div></div>
                  </li>
                `;
              }).join('')}
            </ul>
          `;
        } else {
          sidebarInnerHTML = `
            <ul class="sidebar-sublist">
              ${section.items.map(item => `<li><button type="button" class="sidebar-sublink ${item === currentSub ? 'is-active' : ''}" data-subitem="${item}">${item}</button></li>`).join('')}
            </ul>
          `;
        }

        let breadcrumbHTML = '';
        if (isNested && activeGroupName) {
          const firstGroupItem = section.groups[0].items[0];
          const activeGroupObj = section.groups.find(g => g.name === activeGroupName);
          const groupFirstItem = activeGroupObj ? activeGroupObj.items[0] : firstGroupItem;
          breadcrumbHTML = `
            <button type="button" class="breadcrumb-item" data-bc-section="${sectionKey}" data-bc-sub="${firstGroupItem}">${section.title}</button>
            <span class="breadcrumb-sep">/</span>
            <button type="button" class="breadcrumb-item" data-bc-section="${sectionKey}" data-bc-sub="${groupFirstItem}">${activeGroupName}</button>
            <span class="breadcrumb-sep">/</span>
            <button type="button" class="breadcrumb-item is-current" data-bc-current="true">${currentSub}</button>
          `;
        } else {
          const sectionDefaultSub = allItems[0];
          breadcrumbHTML = `
            <button type="button" class="breadcrumb-item" data-bc-section="${sectionKey}" data-bc-sub="${sectionDefaultSub}">${section.title}</button>
            <span class="breadcrumb-sep">/</span>
            <button type="button" class="breadcrumb-item is-current" data-bc-current="true">${currentSub}</button>
          `;
        }

        const imgIndex = currentSub.length % IMAGES.length;
        const bannerImg = section.image || IMAGES[imgIndex];
        const secondaryImg = IMAGES[(imgIndex + 2) % IMAGES.length];
        const nextSubItem = hasNextSub ? allItems[currentIndex + 1] : null;
        const prevSubItem = hasPrevSub ? allItems[currentIndex - 1] : null;

        pageContainer.innerHTML = `
          <section class="section-layout page-transition">
            <aside class="section-sidebar is-expanded ${wasCollapsed ? 'is-mobile-collapsed' : ''}" aria-label="${section.title} Subsections">
              <div class="sidebar-header-row">
                <button type="button" class="sidebar-toggle-btn is-expanded" id="sidebarMainToggle" aria-expanded="${wasCollapsed ? 'false' : 'true'}" aria-label="Toggle ${section.title} subsections">
                  <span class="sidebar-toggle-left"><span class="sidebar-plus" aria-hidden="true">−</span><span class="sidebar-title-desktop">${section.title}</span></span>
                </button>
                <span class="mobile-centered-title">${section.title}</span>
              </div>
              <div class="sidebar-panel"><div class="sidebar-panel-inner">${sidebarInnerHTML}</div></div>
            </aside>

            <article class="section-content-card" id="sectionContentCard">
              <nav class="breadcrumb" aria-label="Breadcrumb">${breadcrumbHTML}</nav>
              <div class="content-banner">
                <img src="${bannerImg}" alt="${currentSub}" />
                <div class="content-banner-overlay"><h1>${currentSub}</h1></div>
              </div>
              <p>${INTRO[sectionKey] || section.intro}</p>
              <div class="content-split-grid">
                <div><p>${TEXT[currentSub] || ""}</p>
                  
                  
                </div>
                <div class="content-split-img"><img src="${secondaryImg}" alt="${currentSub} illustration" /></div>
              </div>

              <div class="scroll-next-hint">
                <span>${nextSubItem ? 'Keep scrolling down to continue to the next subpage' : 'You have reached the last subpage in this section'}</span>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  ${prevSubItem ? `<button type="button" class="scroll-next-btn" id="prevSubBtn">← Previous: ${prevSubItem}</button>` : ''}
                  ${nextSubItem ? `<button type="button" class="scroll-next-btn" id="nextSubBtn">Next: ${nextSubItem} →</button>` : ''}
                </div>
              </div>
            </article>
          </section>
        `;

        updateActiveNavLinks(sectionKey);
        bindSectionPageEvents(sectionKey);

        const isMobile = window.matchMedia('(max-width: 1023px)').matches;
        const sidebarEl = document.querySelector('.section-sidebar');
        if (isMobile && sidebarEl && !wasCollapsed) {
          autoCollapseTimer = setTimeout(function () {
            sidebarEl.classList.add('is-mobile-collapsed');
            const btn = document.getElementById('sidebarMainToggle');
            if (btn) btn.setAttribute('aria-expanded', 'false');
            autoCollapseTimer = null;
          }, 1000);
        }
      }

      function advanceSubpage(direction) {
        const now = Date.now();
        if (now - lastOverscrollTime < 650) return;
        if (!currentRouteState.sectionKey || !currentRouteState.subItem) return;
        const allItems = getFlatItems(currentRouteState.sectionKey);
        const idx = allItems.indexOf(currentRouteState.subItem);
        const targetIdx = idx + direction;
        if (targetIdx >= 0 && targetIdx < allItems.length) {
          lastOverscrollTime = now;
          renderSectionPage(currentRouteState.sectionKey, allItems[targetIdx], true);
          resetScrollToTop();
        }
      }

      function bindSectionPageEvents(sectionKey) {
        const sidebar = document.querySelector('.section-sidebar');
        const mainToggle = document.getElementById('sidebarMainToggle');
        if (mainToggle && sidebar) {
          mainToggle.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            lastMobileToggleTime = Date.now();
            const isMobile = window.matchMedia('(max-width: 1023px)').matches;
            if (isMobile) {
              clearAutoCollapseTimer();
              const isCurrentlyCollapsed = sidebar.classList.contains('is-mobile-collapsed');
              sidebar.classList.toggle('is-mobile-collapsed', !isCurrentlyCollapsed);
              mainToggle.setAttribute('aria-expanded', String(isCurrentlyCollapsed));
            } else {
              const isExpanded = sidebar.classList.toggle('is-expanded');
              mainToggle.classList.toggle('is-expanded', isExpanded);
              mainToggle.setAttribute('aria-expanded', String(isExpanded));
              const plus = mainToggle.querySelector('.sidebar-plus');
              if (plus) plus.textContent = isExpanded ? '−' : '+';
            }
          });
        }

        document.querySelectorAll('.sidebar-nested-btn').forEach(btn => {
          btn.addEventListener('click', function (e) {
            e.stopPropagation();
            lastMobileToggleTime = Date.now();
            clearAutoCollapseTimer();
            const isExpanded = btn.classList.toggle('is-expanded');
            btn.setAttribute('aria-expanded', String(isExpanded));
            const plus = btn.querySelector('.nested-plus');
            if (plus) plus.textContent = isExpanded ? '−' : '+';
          });
        });

        document.querySelectorAll('[data-subitem]').forEach(btn => {
          btn.addEventListener('click', function () {
            lastMobileToggleTime = Date.now();
            renderSectionPage(sectionKey, btn.getAttribute('data-subitem'), true);
            resetScrollToTop();
          });
        });

        document.querySelectorAll('.breadcrumb-item').forEach(btn => {
          btn.addEventListener('click', function () {
            clearAutoCollapseTimer();
            const targetSection = btn.getAttribute('data-bc-section');
            const targetSub = btn.getAttribute('data-bc-sub');
            const isCurrent = btn.getAttribute('data-bc-current') === 'true';
            if (targetSection && targetSub) {
              renderSectionPage(targetSection, targetSub, false);
              resetScrollToTop();
            } else if (isCurrent) {
              const card = document.getElementById('sectionContentCard');
              if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
              else resetScrollToTop();
            }
          });
        });

        const nextBtn = document.getElementById('nextSubBtn');
        const prevBtn = document.getElementById('prevSubBtn');
        if (nextBtn) nextBtn.addEventListener('click', () => advanceSubpage(1));
        if (prevBtn) prevBtn.addEventListener('click', () => advanceSubpage(-1));
      }

      window.addEventListener('scroll', function () {
        const currentY = window.scrollY;
        const isMobile = window.matchMedia('(max-width: 1023px)').matches;
        const sidebarEl = document.querySelector('.section-sidebar');
        if (isMobile && sidebarEl && !sidebarEl.classList.contains('is-mobile-collapsed') && Date.now() - lastMobileToggleTime > 900 && currentY > lastScrollY + 6 && currentY > 30) {
          clearAutoCollapseTimer();
          sidebarEl.classList.add('is-mobile-collapsed');
          const btn = document.getElementById('sidebarMainToggle');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
        lastScrollY = currentY;
      }, { passive: true });

      window.addEventListener('wheel', function (e) {
        const isMobile = window.matchMedia('(max-width: 1023px)').matches;
        const sidebarEl = document.querySelector('.section-sidebar');
        if (isMobile && sidebarEl && !sidebarEl.classList.contains('is-mobile-collapsed')) return;
        const scrollBottom = window.innerHeight + window.scrollY;
        const docHeight = document.documentElement.scrollHeight;
        const atBottom = scrollBottom >= docHeight - 12;
        const atTop = window.scrollY <= 4;
        if (atBottom && e.deltaY > 18) advanceSubpage(1);
        else if (atTop && e.deltaY < -18) advanceSubpage(-1);
      }, { passive: true });

      let touchStartY = 0;
      window.addEventListener('touchstart', function (e) { if (e.touches.length === 1) touchStartY = e.touches[0].clientY; }, { passive: true });
      window.addEventListener('touchend', function (e) {
        if (!e.changedTouches.length) return;
        const isMobile = window.matchMedia('(max-width: 1023px)').matches;
        const sidebarEl = document.querySelector('.section-sidebar');
        if (isMobile && sidebarEl && !sidebarEl.classList.contains('is-mobile-collapsed')) return;
        const deltaY = touchStartY - e.changedTouches[0].clientY;
        const scrollBottom = window.innerHeight + window.scrollY;
        const docHeight = document.documentElement.scrollHeight;
        const atBottom = scrollBottom >= docHeight - 10;
        const atTop = window.scrollY <= 4;
        if (atBottom && deltaY > 55) advanceSubpage(1);
        else if (atTop && deltaY < -55) advanceSubpage(-1);
      }, { passive: true });

      function updateActiveNavLinks(activeKey) {
        document.querySelectorAll('[data-route-link]').forEach(el => {
          const key = el.getAttribute('data-route-link');
          el.classList.toggle('is-active', key === activeKey || (key === 'notice' && activeKey === 'routine'));
        });
      }

      /* UPDATED ROUTE NAVIGATION SUPPORTS OPTIONAL SUBITEM */
      function navigateToRoute(route, subItem = null) {
        setMenuState(false);
        const r = (route || '').replace(/^#\/?/, '') || 'home';
        const key = (r === 'virtual-tour' || r === 'gallery' || r === 'routine' || r === 'alumni' || r === 'portal' || SECTIONS[r]) ? r : 'home';
        if (key !== document.body.dataset.page) { location.href = (key === 'home' ? 'index' : key) + '.html' + (subItem ? '#' + encodeURIComponent(subItem) : ''); return; }
        if (key === 'alumni' || key === 'portal') { currentRouteState = {}; pageContainer.innerHTML = `<section style="max-width:760px;margin:48px auto;padding:48px 24px;text-align:center;background:#fff;border:2px dashed #007A33;border-radius:18px;color:#061E45"><div style="font-size:48px">🚧</div><h1>${key === 'alumni' ? 'Alumni' : 'Student Portal'}</h1><p><strong>Under construction.</strong> This page will be available soon.</p><p><a href="index.html" style="color:#007A33">Back to Home</a></p></section>`; } else if (key === 'gallery') { currentRouteState = {}; pageContainer.innerHTML = '<div id="galleryRoot"></div>'; window.dispatchEvent(new CustomEvent('ccmc:gallery-mount')); } else if (key === 'routine') { currentRouteState = {}; pageContainer.innerHTML = '<div id="routineRoot"></div>'; updateActiveNavLinks('routine'); window.dispatchEvent(new CustomEvent('ccmc:routine-mount')); } else if (key === 'home') renderHomePage(); else if (key === 'virtual-tour') renderVirtualTourPage(); else renderSectionPage(key, subItem);
        resetScrollToTop();
      }

      document.querySelectorAll('[data-route-link]').forEach(btn => {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          const route = btn.getAttribute('data-route-link');
          if (route === 'notice') openNoticeChooser(btn);
          else navigateToRoute(route);
        });
      });

      document.addEventListener('click', function (e) {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor || anchor.hasAttribute('data-route-link')) return;
        const href = anchor.getAttribute('href');
        if (!href) return;
        e.preventDefault();
        const route = href.replace(/^#\/?/, '');
        if (!route || route === 'home' || route === 'virtual-tour' || SECTIONS[route]) {
          navigateToRoute(route);
        } else {
          setMenuState(false);
          resetScrollToTop();
        }
      });

      const old = location.hash.match(/^#\/([\w-]+)$/);
      navigateToRoute(old ? old[1] : document.body.dataset.page, old ? null : decodeURIComponent(location.hash.slice(1)));
    })();
  