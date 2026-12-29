(()=>{const host=document.getElementById('academicHost');if(!host||host.shadowRoot)return;
const root=host.attachShadow({mode:'open'});host.style.setProperty('--hh',(document.querySelector('.site-header')?.offsetHeight||0)+'px');
root.innerHTML="<style>:host{display:block}\n    /* =====================================================================\n       ACADEMIC SECTION \u2014 SCOPED STYLES\n       ===================================================================== */\n    .academic-section {\n      --acad-navy: #0d2954;\n      --acad-purple: #6d28d9;\n      --acad-purple-dark: #4c1d95;\n      --acad-green: #007A33;\n      --acad-teal: #0f766e;\n      --acad-text: #140f2d;\n      --acad-muted: #556074;\n\n      position: relative;\n      width: 100%;\n      background:\n        radial-gradient(760px 360px at 12% 10%, rgba(109, 40, 217, 0.10), transparent 70%),\n        radial-gradient(640px 320px at 88% 14%, rgba(0, 122, 51, 0.08), transparent 70%),\n        linear-gradient(180deg, #f7f4ff 0%, #ffffff 52%, #f4f1ff 100%);\n      padding: 36px 16px 0;\n      overflow-x: clip;\n      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n      color: var(--acad-text);\n    }\n\n    .academic-container {\n      width: 100%;\n      max-width: 1320px;\n      margin: 0 auto;\n    }\n\n    /* Header \u2014 left aligned, refined neo-grotesque */\n    .academic-header {\n      text-align: left;\n      margin-bottom: 14px;\n      padding: 0 6px;\n    }\n\n    .academic-title {\n      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;\n      font-weight: 800;\n      font-size: clamp(1.45rem, 2.6vw, 1.95rem);\n      line-height: 1.15;\n      color: #1e293b;\n      letter-spacing: -0.035em;\n      margin: 0;\n    }\n\n    /* =====================================================================\n       PROGRAM HEADERS (Undergraduate / Graduate)\n       ===================================================================== */\n    .acad-col-head {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 12px;\n      padding: 0 2px;\n      width: 100%;\n    }\n\n    .acad-col-title-wrap {\n      display: flex;\n      align-items: center;\n      gap: 10px;\n      min-width: 0;\n    }\n\n    .acad-col-icon {\n      width: 36px;\n      height: 36px;\n      border-radius: 11px;\n      display: inline-flex;\n      align-items: center;\n      justify-content: center;\n      color: #fff;\n      background: linear-gradient(145deg, #6d28d9, #4c1d95);\n      box-shadow: 0 8px 18px rgba(76, 29, 149, 0.24);\n      flex-shrink: 0;\n    }\n\n    .acad-col--grad .acad-col-icon,\n    .acad-col-head--grad .acad-col-icon {\n      background: linear-gradient(145deg, #0f766e, #007A33);\n      box-shadow: 0 8px 18px rgba(0, 122, 51, 0.22);\n    }\n\n    .acad-col-title {\n      font-family: 'Merriweather', Georgia, serif;\n      font-size: 1.18rem;\n      font-weight: 900;\n      color: var(--acad-navy);\n      line-height: 1.2;\n      margin: 0;\n    }\n\n    .acad-col-sub {\n      font-size: 0.76rem;\n      font-weight: 600;\n      color: var(--acad-muted);\n      line-height: 1.25;\n    }\n\n    .acad-year-pills {\n      display: flex;\n      align-items: center;\n      gap: 6px;\n      flex-wrap: wrap;\n    }\n\n    .acad-pill {\n      border: 1px solid rgba(109, 40, 217, 0.18);\n      background: rgba(255, 255, 255, 0.9);\n      color: #4c1d95;\n      font-size: 11px;\n      font-weight: 700;\n      padding: 5px 10px;\n      border-radius: 999px;\n      cursor: pointer;\n      transition: all 0.22s ease;\n      white-space: nowrap;\n    }\n\n    .acad-pill:hover {\n      border-color: rgba(109, 40, 217, 0.42);\n      background: #fff;\n    }\n\n    .acad-pill.active {\n      background: linear-gradient(145deg, #6d28d9, #4c1d95);\n      color: #fff;\n      border-color: transparent;\n      box-shadow: 0 6px 14px rgba(76, 29, 149, 0.25);\n    }\n\n    .acad-col--grad .acad-pill.active {\n      background: linear-gradient(145deg, #0f766e, #007A33);\n      box-shadow: 0 6px 14px rgba(0, 122, 51, 0.22);\n    }\n\n    /* Desktop scroll track + sticky stage */\n    .academic-track {\n      position: relative;\n      width: 100%;\n      height: 460vh;\n    }\n\n    .academic-sticky {\n      position: sticky;\n      top: 0;\n      height: var(--app-vh, 100vh);\n      display: flex;\n      align-items: center;\n      justify-content: center;\n      padding: 0;\n      width: 100%;\n    }\n\n    /* Desktop heads layer \u2014 FIXED at top of sticky stage */\n    .academic-desktop-heads {\n      position: absolute;\n      left: 50%;\n      top: 18px;\n      transform: translate3d(-50%, 0, 0);\n      width: 100%;\n      max-width: 1280px;\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 2px minmax(0, 1fr);\n      gap: 28px;\n      align-items: center;\n      pointer-events: auto;\n      z-index: 80;\n      opacity: 1;\n    }\n\n    .desktop-heads-spacer {\n      width: 2px;\n      height: 1px;\n    }\n\n    /* Columns grid \u2014 centered vertically */\n    .academic-columns {\n      width: 100%;\n      max-width: 1280px;\n      margin: 0 auto;\n      display: grid;\n      grid-template-columns: minmax(0, 1fr) 2px minmax(0, 1fr);\n      gap: 28px;\n      align-items: center;\n    }\n\n    .academic-divider {\n      width: 2px;\n      height: 374px;\n      align-self: center;\n      background: linear-gradient(180deg, rgba(109, 40, 217, 0.10), #6d28d9 25%, #0f766e 75%, rgba(15, 118, 110, 0.10));\n      border-radius: 999px;\n    }\n\n    /* Program columns */\n    .acad-col {\n      position: relative;\n      min-width: 0;\n      width: 100%;\n    }\n\n    .acad-col-sticky {\n      display: flex;\n      flex-direction: column;\n      align-items: center;\n      justify-content: center;\n      width: 100%;\n    }\n\n    .acad-col-head--mobile {\n      display: none;\n    }\n\n    /* =====================================================================\n       STACKED CARD DECK \u2014 DESKTOP\n       ===================================================================== */\n    .acad-deck {\n      position: relative;\n      width: 100%;\n      height: 374px;\n      perspective: 1500px;\n      transform-style: preserve-3d;\n      overflow: visible;\n    }\n\n    .year-card {\n      position: absolute;\n      left: 0;\n      right: 0;\n      top: 0;\n      height: 374px;\n      width: 100%;\n      display: grid;\n      grid-template-columns: 33% 67%;\n      background: #ffffff;\n      border-radius: 22px;\n      border: 1px solid rgba(109, 40, 217, 0.15);\n      box-shadow:\n        0 24px 54px rgba(15, 23, 42, 0.13),\n        0 6px 16px rgba(76, 29, 149, 0.08);\n      overflow: hidden;\n      transform-origin: center top;\n      will-change: transform, opacity;\n      backface-visibility: hidden;\n      transition: box-shadow 0.25s ease, border-color 0.25s ease;\n    }\n\n    .acad-col--grad .year-card {\n      border-color: rgba(0, 122, 51, 0.17);\n    }\n\n    .year-card.is-active {\n      box-shadow:\n        0 28px 64px rgba(15, 23, 42, 0.16),\n        0 8px 20px rgba(76, 29, 149, 0.10);\n    }\n\n    /* Left visual panel */\n    .year-visual {\n      position: relative;\n      overflow: hidden;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      padding: 14px 14px 12px;\n      color: #fff;\n      background: var(--visual-bg);\n    }\n\n    .year-visual::after {\n      content: \"\";\n      position: absolute;\n      inset: 0;\n      background: radial-gradient(circle at 85% 18%, rgba(255, 255, 255, 0.20), transparent 58%);\n      pointer-events: none;\n    }\n\n    .year-visual-svg {\n      position: absolute;\n      inset: 0;\n      width: 100%;\n      height: 100%;\n      object-fit: cover;\n      opacity: 0.85;\n      pointer-events: none;\n    }\n\n    .year-visual-top,\n    .year-visual-bottom {\n      position: relative;\n      z-index: 2;\n    }\n\n    .year-level-tag {\n      display: inline-flex;\n      align-items: center;\n      gap: 5px;\n      padding: 4px 9px;\n      border-radius: 999px;\n      font-size: 9.5px;\n      font-weight: 800;\n      letter-spacing: 0.09em;\n      text-transform: uppercase;\n      background: rgba(8, 12, 28, 0.42);\n      backdrop-filter: blur(6px);\n      border: 1px solid rgba(255, 255, 255, 0.26);\n      color: #fff;\n      line-height: 1.2;\n    }\n\n    .year-big-num {\n      font-family: 'Merriweather', Georgia, serif;\n      font-size: 46px;\n      font-weight: 900;\n      line-height: 0.95;\n      color: rgba(255, 255, 255, 0.22);\n      letter-spacing: -0.03em;\n      margin-top: 6px;\n    }\n\n    .year-credits-badge {\n      font-size: 10px;\n      font-weight: 700;\n      color: rgba(255, 255, 255, 0.94);\n      background: rgba(8, 12, 28, 0.38);\n      backdrop-filter: blur(6px);\n      padding: 4px 8px;\n      border-radius: 8px;\n      display: inline-block;\n      border: 1px solid rgba(255, 255, 255, 0.18);\n      line-height: 1.2;\n    }\n\n    /* Themes */\n    .v-hons1 { --visual-bg: linear-gradient(145deg, #4c1d95 0%, #2e1065 56%, #17062c 100%); }\n    .v-hons2 { --visual-bg: linear-gradient(145deg, #1d4ed8 0%, #1e3a8a 56%, #0b1638 100%); }\n    .v-hons3 { --visual-bg: linear-gradient(145deg, #0f766e 0%, #115e59 56%, #042f2e 100%); }\n    .v-hons4 { --visual-bg: linear-gradient(145deg, #9f1239 0%, #6b1530 56%, #2a0713 100%); }\n    .v-mas1  { --visual-bg: linear-gradient(145deg, #0e7490 0%, #155e75 56%, #062c3a 100%); }\n    .v-mas2  { --visual-bg: linear-gradient(145deg, #007A33 0%, #064e3b 56%, #022c22 100%); }\n\n    /* Right content panel */\n    .year-content {\n      padding: 12px 15px 10px;\n      display: flex;\n      flex-direction: column;\n      justify-content: space-between;\n      min-width: 0;\n      background: #ffffff;\n    }\n\n    .year-head-row {\n      display: flex;\n      align-items: flex-start;\n      justify-content: space-between;\n      gap: 8px;\n      margin-bottom: 6px;\n      flex-shrink: 0;\n    }\n\n    .year-heading {\n      font-family: 'Merriweather', Georgia, serif;\n      font-size: 1.04rem;\n      font-weight: 900;\n      color: var(--acad-navy);\n      line-height: 1.18;\n    }\n\n    .year-subheading {\n      font-size: 0.68rem;\n      font-weight: 700;\n      color: var(--acad-purple);\n      text-transform: uppercase;\n      letter-spacing: 0.08em;\n      margin-top: 1px;\n    }\n\n    .acad-col--grad .year-subheading {\n      color: var(--acad-green);\n    }\n\n    .year-meta-pill {\n      font-size: 9.8px;\n      font-weight: 700;\n      color: #4c1d95;\n      background: rgba(109, 40, 217, 0.08);\n      border: 1px solid rgba(109, 40, 217, 0.15);\n      padding: 3px 7px;\n      border-radius: 7px;\n      white-space: nowrap;\n      flex-shrink: 0;\n    }\n\n    .acad-col--grad .year-meta-pill {\n      color: #065f46;\n      background: rgba(0, 122, 51, 0.08);\n      border-color: rgba(0, 122, 51, 0.16);\n    }\n\n    /* Course list */\n    .course-list {\n      list-style: none;\n      margin: 0;\n      padding: 0;\n      display: grid;\n      grid-template-columns: 1fr 1fr;\n      gap: 5px 7px;\n      min-height: 0;\n    }\n\n    .course-list.single-col {\n      grid-template-columns: 1fr;\n      gap: 4px 0;\n    }\n\n    .course-item {\n      display: flex;\n      flex-direction: column;\n      gap: 1px;\n      padding: 4px 7px;\n      border-radius: 8px;\n      background: rgba(109, 40, 217, 0.035);\n      border: 1px solid rgba(109, 40, 217, 0.09);\n      min-width: 0;\n    }\n\n    .acad-col--grad .course-item {\n      background: rgba(0, 122, 51, 0.035);\n      border-color: rgba(0, 122, 51, 0.09);\n    }\n\n    .course-code {\n      font-size: 8.8px;\n      font-weight: 800;\n      letter-spacing: 0.03em;\n      color: var(--acad-purple);\n      line-height: 1.15;\n    }\n\n    .acad-col--grad .course-code {\n      color: var(--acad-green);\n    }\n\n    .course-name {\n      font-size: 10.6px;\n      font-weight: 700;\n      color: #1e293b;\n      line-height: 1.22;\n      white-space: normal;\n      word-break: break-word;\n    }\n\n    .course-desc {\n      font-size: 9.4px;\n      color: #64748b;\n      line-height: 1.2;\n      white-space: normal;\n      word-break: break-word;\n    }\n\n    /* Footer with compact syllabus button */\n    .year-footer {\n      display: flex;\n      align-items: center;\n      justify-content: space-between;\n      gap: 8px;\n      padding-top: 6px;\n      margin-top: 5px;\n      border-top: 1px dashed rgba(109, 40, 217, 0.16);\n      flex-shrink: 0;\n      position: relative;\n      z-index: 10;\n    }\n\n    .acad-col--grad .year-footer {\n      border-top-color: rgba(0, 122, 51, 0.18);\n    }\n\n    .year-extra-note {\n      font-size: 9.4px;\n      font-weight: 600;\n      color: #64748b;\n      line-height: 1.25;\n      min-width: 0;\n      flex: 1 1 auto;\n    }\n\n    .syllabus-btn {\n      display: inline-flex !important;\n      align-items: center;\n      justify-content: center;\n      gap: 4px;\n      width: auto !important;\n      max-width: max-content;\n      flex: 0 0 auto !important;\n      margin-left: auto !important;\n      padding: 5px 10px;\n      border-radius: 999px;\n      font-size: 10.5px;\n      font-weight: 700;\n      line-height: 1.1;\n      text-decoration: none;\n      color: #fff;\n      background: linear-gradient(145deg, #6d28d9, #4c1d95);\n      box-shadow: 0 5px 12px rgba(76, 29, 149, 0.22);\n      transition: transform 0.2s ease, box-shadow 0.2s ease;\n      position: relative;\n      z-index: 400;\n      pointer-events: auto !important;\n    }\n\n    .syllabus-btn:hover {\n      transform: translateY(-1px);\n      box-shadow: 0 8px 16px rgba(76, 29, 149, 0.30);\n    }\n\n    .acad-col--grad .syllabus-btn {\n      background: linear-gradient(145deg, #0f766e, #007A33);\n      box-shadow: 0 5px 12px rgba(0, 122, 51, 0.22);\n    }\n\n    /* =====================================================================\n       MOBILE / TABLET \u2014 FIXED PROGRAM HEAD + CENTERED CARD\n       ===================================================================== */\n    @media (max-width: 980px) {\n      .academic-section {\n        padding: 18px 10px 0;\n      }\n\n      .academic-header {\n        margin-bottom: 6px;\n        padding: 0 4px;\n      }\n\n      .academic-desktop-heads {\n        display: none;\n      }\n\n      .academic-track {\n        height: auto !important;\n        width: 100%;\n      }\n\n      .academic-sticky {\n        position: relative;\n        height: auto;\n        display: block;\n        padding: 0;\n        width: 100%;\n      }\n\n      .academic-columns {\n        display: flex;\n        flex-direction: column;\n        align-items: stretch !important;\n        gap: 0;\n        width: 100%;\n      }\n\n      .academic-divider {\n        display: none;\n      }\n\n      .acad-col {\n        width: 100% !important;\n        max-width: 100% !important;\n      }\n\n      .acad-col--ug {\n        min-height: 390vh;\n      }\n\n      .acad-col--grad {\n        min-height: 230vh;\n      }\n\n      /* Sticky viewport per program \u2014 card centered vertically */\n      .acad-col-sticky {\n        position: sticky;\n        top: 0;\n        height: var(--app-vh, 100vh);\n        min-height: 0;\n        width: 100% !important;\n        display: flex;\n        align-items: center;\n        justify-content: center;\n        padding: 0;\n        gap: 0;\n      }\n\n      /* Fixed mobile head at top of sticky viewport, compact single row */\n      .acad-col-head--mobile {\n        display: flex;\n        flex-direction: row;\n        align-items: center;\n        justify-content: space-between;\n        gap: 8px;\n        padding: 6px 10px;\n        width: calc(100% - 8px);\n        max-width: 560px;\n        position: absolute;\n        left: 50%;\n        top: 8px;\n        transform: translate3d(-50%, 0, 0);\n        z-index: 80;\n        opacity: 1;\n        pointer-events: auto;\n        background: rgba(255, 255, 255, 0.86);\n        backdrop-filter: blur(8px);\n        border: 1px solid rgba(109, 40, 217, 0.14);\n        border-radius: 14px;\n        box-shadow: 0 6px 18px rgba(76, 29, 149, 0.08);\n      }\n\n      .acad-col--grad .acad-col-head--mobile {\n        border-color: rgba(0, 122, 51, 0.16);\n      }\n\n      .acad-col-head--mobile .acad-col-title-wrap {\n        gap: 7px;\n        flex-shrink: 0;\n      }\n\n      .acad-col-head--mobile .acad-year-pills {\n        gap: 4px;\n        flex-wrap: nowrap;\n        overflow-x: auto;\n        scrollbar-width: none;\n        justify-content: flex-end;\n      }\n\n      .acad-col-head--mobile .acad-year-pills::-webkit-scrollbar {\n        display: none;\n      }\n\n      .acad-col-head--mobile .acad-pill {\n        font-size: 9.5px;\n        padding: 3px 7px;\n        flex-shrink: 0;\n      }\n\n      .acad-col-head--mobile .acad-col-icon {\n        width: 28px;\n        height: 28px;\n        border-radius: 8px;\n      }\n\n      .acad-col-head--mobile .acad-col-title {\n        font-size: 0.92rem;\n        line-height: 1.1;\n      }\n\n      .acad-col-head--mobile .acad-col-sub {\n        font-size: 0.62rem;\n        line-height: 1.1;\n      }\n\n      .acad-deck {\n        position: relative;\n        width: 100%;\n        max-width: 560px;\n        margin: 0 auto;\n        height: 380px;\n        perspective: 1100px;\n        transform-style: preserve-3d;\n        overflow: visible;\n      }\n\n      .year-card {\n        position: absolute;\n        left: 0 !important;\n        right: 0 !important;\n        top: 0;\n        width: 100% !important;\n        height: 380px;\n        display: grid;\n        grid-template-columns: 1fr !important;\n        grid-template-rows: auto auto 1fr auto;\n        grid-template-areas:\n          \"head\"\n          \"visual\"\n          \"courses\"\n          \"footer\";\n        overflow: hidden;\n        border-radius: 16px;\n        box-shadow:\n          0 14px 30px rgba(15, 23, 42, 0.14),\n          0 4px 10px rgba(76, 29, 149, 0.08);\n        transform-origin: center top;\n      }\n\n      .acad-deck.is-measuring {\n        height: auto !important;\n      }\n\n      .acad-deck.is-measuring .year-card {\n        position: relative !important;\n        height: auto !important;\n        grid-template-rows: auto auto auto auto !important;\n      }\n\n      .year-content,\n      .year-content > div {\n        display: contents;\n      }\n\n      .year-head-row {\n        grid-area: head;\n        margin: 0;\n        padding: 6px 11px;\n        align-items: center;\n        border-bottom: 1px solid rgba(109, 40, 217, 0.10);\n        background: #fff;\n        position: relative;\n        z-index: 2;\n      }\n\n      .acad-col--grad .year-head-row {\n        border-bottom-color: rgba(0, 122, 51, 0.12);\n      }\n\n      .year-heading {\n        font-size: 1rem;\n        line-height: 1.15;\n      }\n\n      .year-subheading {\n        font-size: 0.64rem;\n        margin-top: 0;\n        line-height: 1.1;\n      }\n\n      .year-meta-pill {\n        font-size: 8.8px;\n        padding: 2px 5px;\n        border-radius: 5px;\n      }\n\n      .year-visual {\n        grid-area: visual;\n        height: 40px;\n        flex-direction: row;\n        align-items: center;\n        justify-content: space-between;\n        padding: 4px 11px;\n      }\n\n      .year-big-num {\n        display: none;\n      }\n\n      .year-level-tag {\n        font-size: 8.4px;\n        padding: 2px 6px;\n        letter-spacing: 0.05em;\n      }\n\n      .year-credits-badge {\n        font-size: 8.4px;\n        padding: 2px 6px;\n      }\n\n      .course-list {\n        grid-area: courses;\n        padding: 6px 10px 5px;\n        grid-template-columns: 1fr 1fr;\n        gap: 5px 6px;\n        overflow: visible;\n        align-content: start;\n      }\n\n      .course-list.single-col {\n        grid-template-columns: 1fr;\n        gap: 4px 0;\n      }\n\n      .course-item {\n        padding: 4px 7px;\n        border-radius: 7px;\n        gap: 1px;\n      }\n\n      .course-code {\n        font-size: 8px;\n        line-height: 1.12;\n      }\n\n      .course-name {\n        font-size: 9.8px;\n        line-height: 1.18;\n      }\n\n      .course-desc {\n        font-size: 8.6px;\n        line-height: 1.15;\n      }\n\n      /* Row layout with Syllabus button on the RIGHT */\n      .year-footer {\n        grid-area: footer;\n        margin: 0;\n        padding: 6px 12px 9px;\n        border-top: 1px dashed rgba(109, 40, 217, 0.14);\n        display: flex !important;\n        flex-direction: row !important;\n        align-items: center !important;\n        justify-content: space-between !important;\n        flex-wrap: nowrap !important;\n        gap: 8px;\n        position: relative;\n        z-index: 10;\n      }\n\n      .acad-col--grad .year-footer {\n        border-top-color: rgba(0, 122, 51, 0.16);\n      }\n\n      .year-extra-note {\n        font-size: 8.8px;\n        line-height: 1.2;\n        flex: 1 1 auto;\n        min-width: 0;\n        overflow: hidden;\n        text-overflow: ellipsis;\n        white-space: nowrap;\n        text-align: left;\n      }\n\n      .syllabus-btn {\n        width: auto !important;\n        max-width: max-content;\n        flex: 0 0 auto !important;\n        margin-left: auto !important;\n        padding: 5px 11px;\n        min-height: 0;\n        font-size: 9.8px;\n        border-radius: 999px;\n        line-height: 1.1;\n      }\n\n      /* Tight mode */\n      .academic-section.is-tight .year-head-row { padding: 5px 9px; }\n      .academic-section.is-tight .year-heading { font-size: 0.94rem; }\n      .academic-section.is-tight .year-subheading { font-size: 0.6rem; }\n      .academic-section.is-tight .year-visual { height: 34px; padding: 3px 9px; }\n      .academic-section.is-tight .course-list { padding: 5px 8px 4px; gap: 4px 5px; }\n      .academic-section.is-tight .course-item { padding: 3px 6px; }\n      .academic-section.is-tight .course-name { font-size: 9.2px; }\n      .academic-section.is-tight .course-code { font-size: 7.6px; }\n      .academic-section.is-tight .course-desc { font-size: 8.2px; }\n      .academic-section.is-tight .year-footer { padding: 5px 10px 7px; }\n      .academic-section.is-tight .syllabus-btn { padding: 4px 10px; font-size: 9.4px; }\n\n      /* Ultra mode */\n      .academic-section.is-ultra .year-subheading { display: none; }\n      .academic-section.is-ultra .course-desc { display: none; }\n      .academic-section.is-ultra .year-visual { height: 28px; padding: 2px 8px; }\n      .academic-section.is-ultra .course-list { padding: 4px 7px 3px; gap: 3px 4px; }\n      .academic-section.is-ultra .course-item { padding: 2px 5px; }\n      .academic-section.is-ultra .course-name { font-size: 8.8px; }\n      .academic-section.is-ultra .course-code { font-size: 7.2px; }\n      .academic-section.is-ultra .year-footer { padding: 4px 9px 6px; justify-content: flex-end !important; }\n      .academic-section.is-ultra .year-extra-note { display: none; }\n      .academic-section.is-ultra .syllabus-btn { padding: 4px 9px; font-size: 9px; }\n    }\n\n    @media (prefers-reduced-motion: reduce) {\n      .year-card {\n        transition: none !important;\n      }\n    }\n  \n@media(min-width:981px){.academic-sticky{top:var(--hh);height:calc(var(--app-vh,100vh) - var(--hh))}}@media(max-width:980px){.acad-col-sticky{top:var(--hh);height:calc(var(--app-vh,100vh) - var(--hh))}}@media(max-width:980px){.acad-col-head--mobile{backdrop-filter:none;background:#fff}.year-card{box-shadow:0 6px 16px rgba(15,23,42,.14)}}@media(min-width:981px){.acad-deck{margin-top:42px}}</style><section class=\"academic-section\" id=\"academicSection\" aria-labelledby=\"academicSectionTitle\">\n    <div class=\"academic-container\">\n\n      <header class=\"academic-header\">\n        <h2 class=\"academic-title\" id=\"academicSectionTitle\">Academic Programs</h2>\n      </header>\n\n      <div class=\"academic-track\" id=\"academicTrack\">\n        <div class=\"academic-sticky\" id=\"academicSticky\">\n\n          <!-- DESKTOP PROGRAM HEADS \u2014 FIXED at top of sticky stage -->\n          <div class=\"academic-desktop-heads\" id=\"desktopHeads\">\n            <div class=\"acad-col-head\">\n              <div class=\"acad-col-title-wrap\">\n                <span class=\"acad-col-icon\" aria-hidden=\"true\">\n                  <svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                    <path d=\"M22 10L12 5 2 10l10 5 10-5z\"/><path d=\"M6 12v5c3 2 9 2 12 0v-5\"/>\n                  </svg>\n                </span>\n                <div>\n                  <h3 class=\"acad-col-title\">Undergraduate</h3>\n                  <div class=\"acad-col-sub\">B.Sc. (Honours) \u00b7 4 Years</div>\n                </div>\n              </div>\n              <div class=\"acad-year-pills\" data-pills=\"ug\" aria-label=\"Undergraduate year selector\"></div>\n            </div>\n\n            <div class=\"desktop-heads-spacer\" aria-hidden=\"true\"></div>\n\n            <div class=\"acad-col-head acad-col-head--grad\">\n              <div class=\"acad-col-title-wrap\">\n                <span class=\"acad-col-icon\" aria-hidden=\"true\">\n                  <svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                    <path d=\"M12 2L2 7l10 5 10-5-10-5z\"/><path d=\"M2 17l10 5 10-5\"/><path d=\"M2 12l10 5 10-5\"/>\n                  </svg>\n                </span>\n                <div>\n                  <h3 class=\"acad-col-title\">Graduate</h3>\n                  <div class=\"acad-col-sub\">Master of Science \u00b7 2 Years</div>\n                </div>\n              </div>\n              <div class=\"acad-year-pills\" data-pills=\"grad\" aria-label=\"Graduate year selector\"></div>\n            </div>\n          </div>\n\n          <div class=\"academic-columns\">\n\n            <!-- UNDERGRADUATE COLUMN -->\n            <div class=\"acad-col acad-col--ug\" id=\"ugCol\">\n              <div class=\"acad-col-sticky\" id=\"ugSticky\">\n\n                <!-- Mobile-only head inside sticky, fixed at top -->\n                <div class=\"acad-col-head acad-col-head--mobile\" id=\"ugMobileHead\">\n                  <div class=\"acad-col-title-wrap\">\n                    <span class=\"acad-col-icon\" aria-hidden=\"true\">\n                      <svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                        <path d=\"M22 10L12 5 2 10l10 5 10-5z\"/><path d=\"M6 12v5c3 2 9 2 12 0v-5\"/>\n                      </svg>\n                    </span>\n                    <div>\n                      <h3 class=\"acad-col-title\">Undergraduate</h3>\n                      <div class=\"acad-col-sub\">B.Sc. (Honours) \u00b7 4 Years</div>\n                    </div>\n                  </div>\n                  <div class=\"acad-year-pills\" data-pills=\"ug\" aria-label=\"Undergraduate year selector\"></div>\n                </div>\n\n                <div class=\"acad-deck\" id=\"ugDeck\">\n\n                  <!-- 1ST YEAR -->\n                  <article class=\"year-card\" data-year=\"1\">\n                    <div class=\"year-visual v-hons1\">\n                      <svg class=\"year-visual-svg\" viewBox=\"0 0 280 380\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n                        <circle cx=\"220\" cy=\"70\" r=\"110\" fill=\"rgba(255,255,255,0.06)\"/>\n                        <path d=\"M15 310 C 85 200, 155 290, 270 170\" stroke=\"rgba(255,255,255,0.42)\" stroke-width=\"2.4\" stroke-dasharray=\"6 6\"/>\n                        <text x=\"24\" y=\"130\" fill=\"rgba(255,255,255,0.20)\" font-size=\"60\" font-family=\"serif\" font-weight=\"700\">&int;</text>\n                        <text x=\"120\" y=\"255\" fill=\"rgba(255,255,255,0.18)\" font-size=\"50\" font-family=\"serif\" font-weight=\"700\">&Sigma;</text>\n                      </svg>\n                      <div class=\"year-visual-top\">\n                        <span class=\"year-level-tag\">Year 01 \u00b7 Foundation</span>\n                        <div class=\"year-big-num\">01</div>\n                      </div>\n                      <div class=\"year-visual-bottom\">\n                        <span class=\"year-credits-badge\">4 Core Math + Lab</span>\n                      </div>\n                    </div>\n                    <div class=\"year-content\">\n                      <div>\n                        <div class=\"year-head-row\">\n                          <div>\n                            <h4 class=\"year-heading\">Honours 1st Year</h4>\n                            <div class=\"year-subheading\">Fundamentals &amp; Calculus</div>\n                          </div>\n                          <span class=\"year-meta-pill\">400 Marks Core</span>\n                        </div>\n                        <ul class=\"course-list\">\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">213701 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Fundamentals of Mathematics</span>\n                            <span class=\"course-desc\">Logic, matrices, real/complex numbers, functions, series</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">213703 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Fundamentals of Calculus I</span>\n                            <span class=\"course-desc\">Limits, derivatives, integrals, polar graphs, series</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">213705 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Linear Algebra &amp; Analytic Geometry</span>\n                            <span class=\"course-desc\">Matrices, vectors, coordinate geometry</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">213706 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Math Lab\u2013Practical I</span>\n                            <span class=\"course-desc\">Practical computing lab using Mathematica</span>\n                          </li>\n                        </ul>\n                      </div>\n                      <div class=\"year-footer\">\n                        <span class=\"year-extra-note\">Non-major: Physics / Stats / Econ / Chem \u00b7 History &amp; ICT (75+25)</span>\n                        <a class=\"syllabus-btn\" href=\"https://www.nu.ac.bd/Syllabus/Syllabus_Honours/BSc_Honours/Mathematics_Frist_Year_Pub_Date_12112025.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">\n                          Syllabus PDF\n                          <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M8 7h9v9\"/></svg>\n                        </a>\n                      </div>\n                    </div>\n                  </article>\n\n                  <!-- 2ND YEAR -->\n                  <article class=\"year-card\" data-year=\"2\">\n                    <div class=\"year-visual v-hons2\">\n                      <svg class=\"year-visual-svg\" viewBox=\"0 0 280 380\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n                        <path d=\"M15 270 Q 90 150, 180 240 T 270 130\" stroke=\"rgba(255,255,255,0.40)\" stroke-width=\"2.8\"/>\n                        <path d=\"M15 290 Q 90 170, 180 260 T 270 150\" stroke=\"rgba(255,255,255,0.20)\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/>\n                        <text x=\"30\" y=\"125\" fill=\"rgba(255,255,255,0.22)\" font-size=\"44\" font-family=\"serif\" font-weight=\"700\">\u2202y/\u2202x</text>\n                      </svg>\n                      <div class=\"year-visual-top\">\n                        <span class=\"year-level-tag\">Year 02 \u00b7 Core &amp; Computing</span>\n                        <div class=\"year-big-num\">02</div>\n                      </div>\n                      <div class=\"year-visual-bottom\">\n                        <span class=\"year-credits-badge\">950 Marks \u00b7 38 Credits</span>\n                      </div>\n                    </div>\n                    <div class=\"year-content\">\n                      <div>\n                        <div class=\"year-head-row\">\n                          <div>\n                            <h4 class=\"year-heading\">Honours 2nd Year</h4>\n                            <div class=\"year-subheading\">Differential Equations &amp; Programming</div>\n                          </div>\n                          <span class=\"year-meta-pill\">2024\u201325 Structure</span>\n                        </div>\n                        <ul class=\"course-list\">\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Core Units 1\u20134</span>\n                            <span class=\"course-name\">Differential Equations &amp; Calculus II</span>\n                            <span class=\"course-desc\">Multivariable calculus &amp; ODE foundations</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Core + Lab</span>\n                            <span class=\"course-name\">Programming &amp; Math Lab</span>\n                            <span class=\"course-desc\">Fortran / computational coding &amp; lab work</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Compulsory \u00b7 3 Papers</span>\n                            <span class=\"course-name\">English &amp; Applied ICT</span>\n                            <span class=\"course-desc\">Language and applied computing options</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Elective Pairs \u00b7 2</span>\n                            <span class=\"course-name\">Non-Major Pairs</span>\n                            <span class=\"course-desc\">Statistics, Physics, Chemistry or Economics</span>\n                          </li>\n                        </ul>\n                      </div>\n                      <div class=\"year-footer\">\n                        <span class=\"year-extra-note\">Updated 2024\u201325 syllabus \u00b7 950 Marks \u00b7 38 Credits</span>\n                        <a class=\"syllabus-btn\" href=\"https://www.nu.ac.bd/syllabus-Bachelor-of-Science-Honours.php\" target=\"_blank\" rel=\"noopener noreferrer\">\n                          Syllabus\n                          <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M8 7h9v9\"/></svg>\n                        </a>\n                      </div>\n                    </div>\n                  </article>\n\n                  <!-- 3RD YEAR -->\n                  <article class=\"year-card\" data-year=\"3\">\n                    <div class=\"year-visual v-hons3\">\n                      <svg class=\"year-visual-svg\" viewBox=\"0 0 280 380\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n                        <rect x=\"26\" y=\"82\" width=\"210\" height=\"210\" rx=\"16\" stroke=\"rgba(255,255,255,0.20)\" stroke-width=\"2\"/>\n                        <circle cx=\"140\" cy=\"190\" r=\"66\" stroke=\"rgba(255,255,255,0.36)\" stroke-width=\"2.4\" stroke-dasharray=\"7 5\"/>\n                        <line x1=\"64\" y1=\"190\" x2=\"216\" y2=\"190\" stroke=\"rgba(255,255,255,0.26)\" stroke-width=\"2\"/>\n                        <line x1=\"140\" y1=\"102\" x2=\"140\" y2=\"278\" stroke=\"rgba(255,255,255,0.26)\" stroke-width=\"2\"/>\n                      </svg>\n                      <div class=\"year-visual-top\">\n                        <span class=\"year-level-tag\">Year 03 \u00b7 Pure &amp; Applied</span>\n                        <div class=\"year-big-num\">03</div>\n                      </div>\n                      <div class=\"year-visual-bottom\">\n                        <span class=\"year-credits-badge\">8 Courses \u00b7 800 Marks</span>\n                      </div>\n                    </div>\n                    <div class=\"year-content\">\n                      <div>\n                        <div class=\"year-head-row\">\n                          <div>\n                            <h4 class=\"year-heading\">Honours 3rd Year</h4>\n                            <div class=\"year-subheading\">Algebra, Analysis &amp; Mechanics</div>\n                          </div>\n                          <span class=\"year-meta-pill\">32 Credits</span>\n                        </div>\n                        <ul class=\"course-list\">\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233701 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Abstract Algebra</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233703 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Real Analysis</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233705 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Numerical Analysis</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233707 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Complex Analysis</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233709 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Differential Geometry</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233711 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Mechanics</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233713 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Linear Programming</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">233714 \u00b7 100m / 4cr</span>\n                            <span class=\"course-name\">Math Lab (Practical)</span>\n                          </li>\n                        </ul>\n                      </div>\n                      <div class=\"year-footer\">\n                        <span class=\"year-extra-note\">8 courses \u00d7 100 marks \u00b7 32 credits</span>\n                        <a class=\"syllabus-btn\" href=\"https://www.nu.ac.bd/syllabus-Bachelor-of-Science-Honours.php\" target=\"_blank\" rel=\"noopener noreferrer\">\n                          Syllabus\n                          <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M8 7h9v9\"/></svg>\n                        </a>\n                      </div>\n                    </div>\n                  </article>\n\n                  <!-- 4TH YEAR -->\n                  <article class=\"year-card\" data-year=\"4\">\n                    <div class=\"year-visual v-hons4\">\n                      <svg class=\"year-visual-svg\" viewBox=\"0 0 280 380\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n                        <path d=\"M26 290 C 86 100, 194 100, 254 290\" stroke=\"rgba(255,255,255,0.38)\" stroke-width=\"2.8\"/>\n                        <path d=\"M66 290 C 110 160, 170 160, 214 290\" stroke=\"rgba(255,255,255,0.22)\" stroke-width=\"2.2\" stroke-dasharray=\"6 5\"/>\n                        <circle cx=\"140\" cy=\"175\" r=\"11\" fill=\"rgba(255,255,255,0.36)\"/>\n                      </svg>\n                      <div class=\"year-visual-top\">\n                        <span class=\"year-level-tag\">Year 04 \u00b7 Advanced</span>\n                        <div class=\"year-big-num\">04</div>\n                      </div>\n                      <div class=\"year-visual-bottom\">\n                        <span class=\"year-credits-badge\">1,000 Marks \u00b7 40 Credits</span>\n                      </div>\n                    </div>\n                    <div class=\"year-content\">\n                      <div>\n                        <div class=\"year-head-row\">\n                          <div>\n                            <h4 class=\"year-heading\">Honours 4th Year</h4>\n                            <div class=\"year-subheading\">Topology, PDE &amp; Research</div>\n                          </div>\n                          <span class=\"year-meta-pill\">6 Core + 2 Electives</span>\n                        </div>\n                        <ul class=\"course-list\">\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243701 \u00b7 Compulsory</span>\n                            <span class=\"course-name\">Theory of Numbers</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243703 \u00b7 Compulsory</span>\n                            <span class=\"course-name\">Topology &amp; Functional Analysis</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243705 \u00b7 Compulsory</span>\n                            <span class=\"course-name\">Methods of Applied Mathematics</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243707 \u00b7 Compulsory</span>\n                            <span class=\"course-name\">Tensor Analysis</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243709 \u00b7 Compulsory</span>\n                            <span class=\"course-name\">Partial Differential Equations</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243711 \u00b7 Compulsory</span>\n                            <span class=\"course-name\">Hydrodynamics</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243713 / 715 / 717</span>\n                            <span class=\"course-name\">Electives (Choose 2)</span>\n                            <span class=\"course-desc\">Discrete Math \u00b7 Astronomy \u00b7 Bio Modeling</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">243718 &amp; 243720</span>\n                            <span class=\"course-name\">Math Lab &amp; Viva-Voce</span>\n                            <span class=\"course-desc\">Practical lab + comprehensive viva</span>\n                          </li>\n                        </ul>\n                      </div>\n                      <div class=\"year-footer\">\n                        <span class=\"year-extra-note\">40 credits \u00b7 100 marks per paper</span>\n                        <a class=\"syllabus-btn\" href=\"https://www.nu.ac.bd/syllabus-Bachelor-of-Science-Honours.php\" target=\"_blank\" rel=\"noopener noreferrer\">\n                          Syllabus\n                          <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M8 7h9v9\"/></svg>\n                        </a>\n                      </div>\n                    </div>\n                  </article>\n\n                </div>\n              </div>\n            </div>\n\n            <!-- DIVIDER -->\n            <div class=\"academic-divider\" aria-hidden=\"true\"></div>\n\n            <!-- GRADUATE COLUMN -->\n            <div class=\"acad-col acad-col--grad\" id=\"gradCol\">\n              <div class=\"acad-col-sticky\" id=\"gradSticky\">\n\n                <!-- Mobile-only head inside sticky, fixed at top -->\n                <div class=\"acad-col-head acad-col-head--mobile\" id=\"gradMobileHead\">\n                  <div class=\"acad-col-title-wrap\">\n                    <span class=\"acad-col-icon\" aria-hidden=\"true\">\n                      <svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n                        <path d=\"M12 2L2 7l10 5 10-5-10-5z\"/><path d=\"M2 17l10 5 10-5\"/><path d=\"M2 12l10 5 10-5\"/>\n                      </svg>\n                    </span>\n                    <div>\n                      <h3 class=\"acad-col-title\">Graduate</h3>\n                      <div class=\"acad-col-sub\">Master of Science \u00b7 2 Years</div>\n                    </div>\n                  </div>\n                  <div class=\"acad-year-pills\" data-pills=\"grad\" aria-label=\"Graduate year selector\"></div>\n                </div>\n\n                <div class=\"acad-deck\" id=\"gradDeck\">\n\n                  <!-- MASTERS 1ST YEAR -->\n                  <article class=\"year-card\" data-year=\"1\">\n                    <div class=\"year-visual v-mas1\">\n                      <svg class=\"year-visual-svg\" viewBox=\"0 0 280 380\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n                        <circle cx=\"140\" cy=\"190\" r=\"108\" stroke=\"rgba(255,255,255,0.20)\" stroke-width=\"2\"/>\n                        <circle cx=\"140\" cy=\"190\" r=\"70\" stroke=\"rgba(255,255,255,0.34)\" stroke-width=\"2.4\" stroke-dasharray=\"6 5\"/>\n                        <path d=\"M55 275 Q 140 110, 225 275\" stroke=\"rgba(255,255,255,0.38)\" stroke-width=\"2.4\"/>\n                      </svg>\n                      <div class=\"year-visual-top\">\n                        <span class=\"year-level-tag\">Masters Stage 01</span>\n                        <div class=\"year-big-num\">M1</div>\n                      </div>\n                      <div class=\"year-visual-bottom\">\n                        <span class=\"year-credits-badge\">Preliminary \u00b7 ~32 Credits</span>\n                      </div>\n                    </div>\n                    <div class=\"year-content\">\n                      <div>\n                        <div class=\"year-head-row\">\n                          <div>\n                            <h4 class=\"year-heading\">Masters 1st Year</h4>\n                            <div class=\"year-subheading\">Preliminary to Master\u2019s</div>\n                          </div>\n                          <span class=\"year-meta-pill\">1 Year Stage</span>\n                        </div>\n                        <ul class=\"course-list single-col\">\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">413701 \u00b7 Compulsory \u00b7 4cr</span>\n                            <span class=\"course-name\">Real &amp; Complex Analysis</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">413703 \u00b7 Compulsory \u00b7 4cr</span>\n                            <span class=\"course-name\">Abstract Algebra</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Compulsory Set</span>\n                            <span class=\"course-name\">Number Theory, PDEs, Hydrodynamics &amp; Lab</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Electives \u00b7 Pick 2 \u00b7 4cr each</span>\n                            <span class=\"course-name\">Linear Programming \u00b7 Tensor Analysis \u00b7 Mechanics \u00b7 Discrete Math</span>\n                          </li>\n                        </ul>\n                      </div>\n                      <div class=\"year-footer\">\n                        <span class=\"year-extra-note\">For eligible degree/pass graduates \u00b7 32 credits</span>\n                        <a class=\"syllabus-btn\" href=\"https://www.nu.ac.bd/syllabus-Bachelor-of-Science-Honours.php\" target=\"_blank\" rel=\"noopener noreferrer\">\n                          Syllabus\n                          <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M8 7h9v9\"/></svg>\n                        </a>\n                      </div>\n                    </div>\n                  </article>\n\n                  <!-- MASTERS 2ND YEAR -->\n                  <article class=\"year-card\" data-year=\"2\">\n                    <div class=\"year-visual v-mas2\">\n                      <svg class=\"year-visual-svg\" viewBox=\"0 0 280 380\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\" aria-hidden=\"true\">\n                        <path d=\"M44 290 C 100 130, 180 130, 236 290\" stroke=\"rgba(255,255,255,0.38)\" stroke-width=\"2.8\"/>\n                        <path d=\"M78 290 C 120 185, 160 185, 202 290\" stroke=\"rgba(255,255,255,0.24)\" stroke-width=\"2\" stroke-dasharray=\"5 5\"/>\n                        <text x=\"92\" y=\"115\" fill=\"rgba(255,255,255,0.22)\" font-size=\"44\" font-family=\"serif\" font-weight=\"700\">&infin;</text>\n                      </svg>\n                      <div class=\"year-visual-top\">\n                        <span class=\"year-level-tag\">Masters Stage 02</span>\n                        <div class=\"year-big-num\">M2</div>\n                      </div>\n                      <div class=\"year-visual-bottom\">\n                        <span class=\"year-credits-badge\">Final \u00b7 ~36 Credits</span>\n                      </div>\n                    </div>\n                    <div class=\"year-content\">\n                      <div>\n                        <div class=\"year-head-row\">\n                          <div>\n                            <h4 class=\"year-heading\">Masters 2nd Year</h4>\n                            <div class=\"year-subheading\">Master\u2019s Final</div>\n                          </div>\n                          <span class=\"year-meta-pill\">7 Theory + Lab/Viva</span>\n                        </div>\n                        <ul class=\"course-list single-col\">\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Theory Papers \u00b7 7</span>\n                            <span class=\"course-name\">Advanced Number Theory, Group Theory, Fluid Dynamics &amp; more</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Advanced Analysis / Applied</span>\n                            <span class=\"course-name\">Algebra, Analysis, Applied Math &amp; Modeling Tracks</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Practical \u00b7 6 Credits</span>\n                            <span class=\"course-name\">Math Lab / Practical Work</span>\n                          </li>\n                          <li class=\"course-item\">\n                            <span class=\"course-code\">Viva-Voce \u00b7 2 Credits</span>\n                            <span class=\"course-name\">Comprehensive Viva-Voce</span>\n                          </li>\n                        </ul>\n                      </div>\n                      <div class=\"year-footer\">\n                        <span class=\"year-extra-note\">For Honours graduates \u00b7 ~36 credits</span>\n                        <a class=\"syllabus-btn\" href=\"https://www.nu.ac.bd/syllabus-Bachelor-of-Science-Honours.php\" target=\"_blank\" rel=\"noopener noreferrer\">\n                          Syllabus\n                          <svg width=\"11\" height=\"11\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M7 17L17 7\"/><path d=\"M8 7h9v9\"/></svg>\n                        </a>\n                      </div>\n                    </div>\n                  </article>\n\n                </div>\n              </div>\n            </div>\n\n          </div>\n\n        </div>\n      </div>\n\n    </div>\n  </section>";

    (function () {
      'use strict';

      var section = root.getElementById('academicSection');
      var track = root.getElementById('academicTrack');
      var ugCol = root.getElementById('ugCol');
      var gradCol = root.getElementById('gradCol');
      var ugSticky = root.getElementById('ugSticky');
      var gradSticky = root.getElementById('gradSticky');
      var ugDeck = root.getElementById('ugDeck');
      var gradDeck = root.getElementById('gradDeck');
      var desktopHeads = root.getElementById('desktopHeads');
      var ugMobileHead = root.getElementById('ugMobileHead');
      var gradMobileHead = root.getElementById('gradMobileHead');

      var ugCards = Array.from(root.querySelectorAll('#ugDeck .year-card'));
      var gradCards = Array.from(root.querySelectorAll('#gradDeck .year-card'));

      var isMobileView = function () { return window.innerWidth <= 980; };

      var vhWidth = 0;
      function updateVh() {
        if (isMobileView() && window.innerWidth === vhWidth) return; // ignore the phone address bar
        vhWidth = window.innerWidth;
        root.host.style.setProperty('--app-vh', window.innerHeight + 'px');
      }

      /* ===================================================================
         PILLS
         =================================================================== */
      var ugPillGroups = [];
      var gradPillGroups = [];

      function buildPills(wraps, labels, onPick) {
        var groups = [];
        wraps.forEach(function (wrap) {
          wrap.innerHTML = '';
          var group = [];
          labels.forEach(function (text, idx) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'acad-pill' + (idx === 0 ? ' active' : '');
            btn.textContent = text;
            btn.setAttribute('aria-label', 'Go to ' + text);
            btn.addEventListener('click', function () { onPick(idx); });
            wrap.appendChild(btn);
            group.push(btn);
          });
          groups.push(group);
        });
        return groups;
      }

      function setActivePills(groups, activeIdx) {
        groups.forEach(function (group) {
          group.forEach(function (btn, i) {
            btn.classList.toggle('active', i === activeIdx);
          });
        });
      }

      function scrollToCard(colType, idx) {
        var total = colType === 'ug' ? ugCards.length : gradCards.length;
        var maxIdx = Math.max(1, total - 1);
        var frac = idx / maxIdx;

        if (isMobileView()) {
          var colEl = colType === 'ug' ? ugCol : gradCol;
          var rect = colEl.getBoundingClientRect();
          var scrollable = Math.max(1, colEl.offsetHeight - window.innerHeight);
          var top = window.scrollY + rect.top + frac * scrollable;
          window.scrollTo({ top: top, behavior: 'smooth' });
        } else {
          var rectT = track.getBoundingClientRect();
          var scrollableT = Math.max(1, track.offsetHeight - window.innerHeight);
          var topT = window.scrollY + rectT.top + frac * scrollableT;
          window.scrollTo({ top: topT, behavior: 'smooth' });
        }
      }

      var ugLabels = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
      var gradLabels = ['1st Year', '2nd Year'];

      ugPillGroups = buildPills(
        Array.from(root.querySelectorAll('[data-pills="ug"]')),
        ugLabels,
        function (i) { scrollToCard('ug', i); }
      );

      gradPillGroups = buildPills(
        Array.from(root.querySelectorAll('[data-pills="grad"]')),
        gradLabels,
        function (i) { scrollToCard('grad', i); }
      );

      /* Dwell: smooth hold on each card before moving to next */
      function dwellPos(raw, count) {
        if (count <= 1) return 0;
        var segs = count - 1;
        var hold = isMobileView() ? 0.08 : 0.22;
        var t = Math.max(0, Math.min(1, raw)) * segs;
        var i = Math.floor(t);
        if (i >= segs) return count - 1;
        var f = t - i;
        var local;
        if (f < hold) {
          local = 0;
        } else if (f > 1 - hold) {
          local = 1;
        } else {
          local = (f - hold) / (1 - 2 * hold);
          local = local * local * (3 - 2 * local);
        }
        return i + local;
      }

      /* ===================================================================
         MOBILE SETUP — measure natural height, adapt to screen
         =================================================================== */
      function setupMobileCol(deck, cards, col, mobileHead) {
        if (!deck || !cards.length) return;

        var vh = window.innerHeight || 640;
        var classes = ['', 'is-tight', 'is-ultra'];

        var finalPeek = 26;
        var finalNatural = 300;
        var finalAvail = 500;

        for (var ci = 0; ci < classes.length; ci++) {
          var cls = classes[ci];
          section.classList.remove('is-tight', 'is-ultra');
          if (cls) section.classList.add(cls);

          var peek;
          if (cls === 'is-ultra') {
            peek = 12;
          } else if (cls === 'is-tight') {
            peek = vh < 640 ? 14 : 20;
          } else {
            peek = vh < 640 ? 18 : 26;
          }

          var maxPrev = cards.length - 1;
          var maxPrevSpace;
          if (maxPrev <= 0) {
            maxPrevSpace = 0;
          } else if (maxPrev <= 2) {
            maxPrevSpace = maxPrev * peek;
          } else {
            maxPrevSpace = 2 * peek + (maxPrev - 2) * (peek * 0.28);
          }

          // Reserve clean top clearance for fixed head bar while keeping card centered
          var headAllowance = 96;
          var minMargin = 8;
          var avail = vh - 2 * (maxPrevSpace + minMargin) - headAllowance;

          deck.classList.add('is-measuring');
          cards.forEach(function (card) {
            card.style.position = 'relative';
            card.style.top = '0';
            card.style.left = '0';
            card.style.right = '0';
            card.style.height = 'auto';
            card.style.transform = 'none';
            card.style.opacity = '1';
            card.style.zIndex = '1';
            card.style.pointerEvents = 'none';
          });
          deck.style.height = 'auto';

          var natural = 0;
          cards.forEach(function (card) {
            var h = card.offsetHeight || card.scrollHeight;
            if (h > natural) natural = h;
          });
          deck.classList.remove('is-measuring');

          finalPeek = peek;
          finalNatural = natural;
          finalAvail = avail;

          if (natural <= avail) break;
        }

        var cardH = finalNatural;
        if (cardH > finalAvail) {
          cardH = Math.max(160, finalAvail);
        }

        cards.forEach(function (card) {
          card.style.position = 'absolute';
          card.style.top = '0';
          card.style.left = '0';
          card.style.right = '0';
          card.style.height = cardH + 'px';
          card.style.transform = '';
          card.style.opacity = '';
          card.style.zIndex = '';
          card.style.pointerEvents = '';
        });

        deck.style.height = cardH + 'px';
        deck.dataset.peek = String(finalPeek);
        deck.dataset.cardH = String(cardH);

        if (col) col.style.setProperty('--m-card-h', cardH + 'px');
      }

      function layoutMobileColumns() {
        updateVh();

        if (!isMobileView()) {
          section.classList.remove('is-tight', 'is-ultra');

          [ugDeck, gradDeck].forEach(function (deck) {
            if (!deck) return;
            deck.style.height = '';
            deck.classList.remove('is-measuring');
            delete deck.dataset.peek;
            delete deck.dataset.cardH;
          });

          [ugCards, gradCards].forEach(function (arr) {
            arr.forEach(function (card) {
              card.style.position = '';
              card.style.top = '';
              card.style.left = '';
              card.style.right = '';
              card.style.height = '';
              card.style.transform = '';
              card.style.opacity = '';
              card.style.zIndex = '';
              card.style.pointerEvents = '';
              card.classList.remove('is-active');
            });
          });
          return;
        }

        setupMobileCol(ugDeck, ugCards, ugCol, ugMobileHead);
        setupMobileCol(gradDeck, gradCards, gradCol, gradMobileHead);
      }

      /* ===================================================================
         STACK RENDER
         =================================================================== */
      function depthToY(depth, peek) {
        if (depth <= 2) return -depth * peek;
        return -(2 * peek + (depth - 2) * (peek * 0.28));
      }

      function renderDeck(cards, pos, mobile, deck, pillGroups) {
        var count = cards.length;
        if (!count) return;

        var clamped = Math.max(0, Math.min(count - 1, pos));
        var base = Math.floor(clamped);
        if (base >= count - 1) {
          base = count - 1;
          clamped = base;
        }
        var frac = clamped - base;
        if (base === count - 1) frac = 0;

        var peek = mobile
          ? (parseFloat(deck.dataset.peek) || 22)
          : 56;

        var cardH = mobile
          ? (parseFloat(deck.dataset.cardH) || 360)
          : 374;

        var riseDist = cardH + (mobile ? 55 : 70);

        cards.forEach(function (card, i) {
          var isActive = false;

          if (i <= base) {
            var depth = (base - i) + frac;
            var y = depthToY(depth, peek);
            var scale = 1 - Math.min(depth, 3.5) * 0.038;
            var opacity = depth < 0.001 ? 1 : Math.max(0.55, 1 - depth * 0.11);
            var zIndex = depth < 0.05 ? 300 : (200 - Math.round(depth * 10));

            if (depth < 0.001) {
              card.style.transform = 'translate3d(0,0,0) scale(1)';
              card.style.pointerEvents = 'auto';
              isActive = true;
            } else {
              card.style.transform =
                'translate3d(0,' + y.toFixed(2) + 'px,0) scale(' + scale.toFixed(4) + ')';
              card.style.pointerEvents = 'none';
            }

            card.style.opacity = opacity.toFixed(3);
            card.style.zIndex = String(zIndex);
          } else if (i === base + 1) {
            if (frac <= 0.001) {
              card.style.transform =
                'translate3d(0,' + (cardH + riseDist).toFixed(2) + 'px,0) scale(0.95)';
              card.style.opacity = '0';
              card.style.zIndex = '250';
              card.style.pointerEvents = 'none';
            } else {
              var yIn = (1 - frac) * riseDist;
              var sc = 1 - (1 - frac) * 0.05;
              var rot = (1 - frac) * 6;
              card.style.transform =
                'translate3d(0,' + yIn.toFixed(2) + 'px,0) rotateX(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
              card.style.opacity = Math.min(1, frac * 8).toFixed(3);
              card.style.zIndex = '320';
              card.style.pointerEvents = 'none';
            }
          } else {
            card.style.transform =
              'translate3d(0,' + (cardH + riseDist + 80).toFixed(2) + 'px,0) scale(0.92)';
            card.style.opacity = '0';
            card.style.zIndex = '240';
            card.style.pointerEvents = 'none';
          }

          card.classList.toggle('is-active', isActive);
        });

        var activeIdx = Math.round(clamped);
        if (clamped >= count - 1) activeIdx = count - 1;
        setActivePills(pillGroups, activeIdx);
      }

      /* ===================================================================
         SCROLL PROGRESS
         =================================================================== */
      var targetDesktop = 0;
      var targetUgMobile = 0;
      var targetGradMobile = 0;

      var curDesktop = 0;
      var curUgMobile = 0;
      var curGradMobile = 0;

      function calcElementProgress(el) {
        var rect = el.getBoundingClientRect();
        var scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        return Math.max(0, Math.min(1, -rect.top / scrollable));
      }

      function calcMobileColProgress(col) {
        var rect = col.getBoundingClientRect();
        var scrollable = Math.max(1, col.offsetHeight - window.innerHeight);
        var raw = (-rect.top) / scrollable;
        return Math.max(0, Math.min(1, raw));
      }

      function readScroll() {
        if (isMobileView()) {
          targetUgMobile = calcMobileColProgress(ugCol);
          targetGradMobile = calcMobileColProgress(gradCol);
        } else {
          targetDesktop = calcElementProgress(track);
        }
      }

      function applyProgress() {
        if (isMobileView()) {
          var ugPos = dwellPos(curUgMobile, ugCards.length);
          var gradPos = dwellPos(curGradMobile, gradCards.length);

          renderDeck(ugCards, ugPos, true, ugDeck, ugPillGroups);
          renderDeck(gradCards, gradPos, true, gradDeck, gradPillGroups);
        } else {
          var ugPosD = dwellPos(curDesktop, ugCards.length);

          var gradRaw = Math.max(0, Math.min(1, (curDesktop - 0.22) / 0.78));
          var gradPosD = dwellPos(gradRaw, gradCards.length);

          renderDeck(ugCards, ugPosD, false, ugDeck, ugPillGroups);
          renderDeck(gradCards, gradPosD, false, gradDeck, gradPillGroups);
        }
      }

      var rafId = null;
      function tick() {
        var dD = targetDesktop - curDesktop;
        var dU = targetUgMobile - curUgMobile;
        var dG = targetGradMobile - curGradMobile;

        if (Math.abs(dD) > 0.0008 || Math.abs(dU) > 0.0008 || Math.abs(dG) > 0.0008) {
          curDesktop += dD * (isMobileView() ? 0.3 : 0.16);
          curUgMobile += dU * (isMobileView() ? 0.3 : 0.16);
          curGradMobile += dG * (isMobileView() ? 0.3 : 0.16);
          applyProgress();
          rafId = requestAnimationFrame(tick);
        } else {
          curDesktop = targetDesktop;
          curUgMobile = targetUgMobile;
          curGradMobile = targetGradMobile;
          applyProgress();
          rafId = null;
        }
      }

      function startLoop() {
        if (!rafId) rafId = requestAnimationFrame(tick);
      }

      window.addEventListener('scroll', function () {
        readScroll();
        startLoop();
      }, { passive: true });

      var resizeTimer = null;
      var lastWidth = window.innerWidth;
      window.addEventListener('resize', function () {
        if (isMobileView() && window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
          layoutMobileColumns();
          readScroll();
          curDesktop = targetDesktop;
          curUgMobile = targetUgMobile;
          curGradMobile = targetGradMobile;
          applyProgress();
        }, 80);
      });

      root.querySelectorAll('.syllabus-btn').forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.stopPropagation();
        });
      });

      updateVh();
      layoutMobileColumns();
      readScroll();
      curDesktop = targetDesktop;
      curUgMobile = targetUgMobile;
      curGradMobile = targetGradMobile;
      applyProgress();

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          layoutMobileColumns();
          readScroll();
          curDesktop = targetDesktop;
          curUgMobile = targetUgMobile;
          curGradMobile = targetGradMobile;
          applyProgress();
        });
      }
    })();
  
})();
