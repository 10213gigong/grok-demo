(() => {
  if (window.__nexoraSiteToolsLoaded) return;
  window.__nexoraSiteToolsLoaded = true;
  const pages = [
    ["홈","concept-a.html","넥소라 컨설팅 메인 소개 전략 운영 데이터 디지털 전환"],
    ["회사 소개","about.html","회사 인사말 비전 연혁 조직"],
    ["컨설팅 서비스","services.html","서비스 전체 사업 분야 컨설팅"],
    ["경영 전략","strategy.html","성장 전략 사업 전략 시장 분석"],
    ["운영 혁신","operations.html","제조 생산 공정 품질 설비 효율"],
    ["데이터·AI","data.html","데이터 인공지능 분석 자동화"],
    ["디지털 전환","digital.html","DX 기술 시스템 디지털"],
    ["프로젝트 사례","cases.html","포트폴리오 사례 실적 제조 디지털 공급망 AI"],
    ["제조 혁신 사례","case-manufacturing.html","생산 제조 공정 개선"],
    ["디지털 전환 사례","case-digital.html","디지털 시스템 전환"],
    ["공급망 사례","case-supplychain.html","물류 재고 공급망"],
    ["AI 활용 사례","case-ai.html","인공지능 데이터 분석"],
    ["사람과 문화","people.html","인재상 조직 문화 구성원"],
    ["채용 안내","careers.html","채용 직무 인재 지원"],
    ["인사이트·공개자료","insights.html","자료 보고서 인사이트"],
    ["행사 및 소식","events.html","행사 뉴스 공지 소식"],
    ["오시는 길","location.html","주소 위치 교통 지도"],
    ["프로젝트 문의","contact.html","상담 연락 전화 이메일 문의"],
    ["경영 진단","diagnosis.html","진단 자가진단 경영 수준"],
    ["ROI 계산기","roi.html","투자 수익 비용 절감 자동화 계산"],
    ["산업 지도","industry-map.html","산업 분야 지도"],
    ["추천 서비스","recommend.html","서비스 추천 맞춤 추천"],
    ["대시보드","dashboard.html","대시보드 지표 현황"],
    ["안내 도우미","assistant.html","도움말 안내 질문"],
    ["개인정보 처리방침","privacy.html","개인정보 보호 정책"],
    ["이용약관","terms.html","이용 약관"],
    ["법적 고지","legal.html","법률 저작권 고지"]
  ];
  const style = document.createElement("style");
  style.id = "nexora-site-tools-style";
  style.textContent = "\n#nx-tools-dock{position:fixed;right:22px;bottom:104px;z-index:10040;display:flex;flex-direction:column;gap:9px}\n.nx-tool-button{width:46px;height:46px;border:1px solid #e4e2f4;border-radius:15px;background:rgba(255,255,255,.96);color:#5145d5;box-shadow:0 7px 24px rgba(31,27,78,.13);font-family:inherit;font-size:19px;font-weight:700;line-height:1;cursor:pointer;display:grid;place-items:center;backdrop-filter:blur(12px)}\n.nx-tool-button:hover{transform:translateY(-2px);box-shadow:0 10px 28px rgba(31,27,78,.19)}\n#nx-search-overlay{position:fixed;inset:0;z-index:10080;background:rgba(15,17,39,.48);backdrop-filter:blur(5px);display:none;align-items:flex-start;justify-content:center;padding:12vh 18px 24px}\n#nx-search-overlay.nx-open{display:flex}\n.nx-search-dialog{width:min(620px,100%);max-height:76vh;overflow:hidden;background:#fff;border:1px solid #e7e5f4;border-radius:18px;box-shadow:0 25px 90px rgba(10,10,35,.28);color:#20213a}\n.nx-search-head{display:flex;align-items:center;gap:12px;padding:17px 19px;border-bottom:1px solid #eeeef5}\n.nx-search-head input{width:100%;min-width:0;border:0;outline:0;font-family:inherit;font-size:16px;font-weight:500;line-height:1.5;color:#20213a;background:transparent}\n.nx-search-head kbd{white-space:nowrap;border:1px solid #e3e3ec;border-radius:6px;padding:3px 6px;color:#777b8d;font-family:inherit;font-size:11px}\n#nx-search-results{overflow:auto;max-height:55vh;padding:8px}\n.nx-search-result{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 13px;border-radius:10px;color:#242640;text-decoration:none}\n.nx-search-result:hover,.nx-search-result:focus{background:#f1f0ff;outline:0}\n.nx-search-result small{display:block;margin-top:3px;color:#81859a;font-size:11px}\n.nx-search-empty{padding:25px 15px;text-align:center;color:#777d90;font-size:13px}\n#nx-settings-panel{position:fixed;right:22px;bottom:158px;z-index:10050;width:min(310px,calc(100vw - 32px));padding:18px;background:#fff;color:#22243e;border:1px solid #e7e5f4;border-radius:16px;box-shadow:0 14px 45px rgba(20,18,65,.2);display:none}\n#nx-settings-panel.nx-open{display:block}\n.nx-settings-title{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:14px;margin-bottom:16px}\n.nx-settings-close{border:0;background:transparent;font-size:20px;color:#74788a;cursor:pointer}\n.nx-setting-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-top:1px solid #f0eff6;font-size:13px}\n.nx-setting-actions{display:flex;gap:6px}\n.nx-setting-actions button{border:1px solid #e5e3f1;border-radius:8px;padding:7px 9px;background:#fff;color:#4e5065;font-size:12px;cursor:pointer}\n.nx-setting-actions button[aria-pressed=true]{background:#efedff;border-color:#bcb5ff;color:#4f43d0;font-weight:800}\n.nx-setting-note{font-size:11px;line-height:1.6;color:#85899a;margin:12px 0 0}\nhtml.nx-high-contrast a{text-decoration:underline!important;text-underline-offset:3px}\nhtml.nx-high-contrast button,html.nx-high-contrast input,html.nx-high-contrast select,html.nx-high-contrast textarea{outline:2px solid currentColor;outline-offset:2px}\nhtml.nx-large-text{font-size:112.5%}\nhtml.nx-reduce-motion *,html.nx-reduce-motion *::before,html.nx-reduce-motion *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}\n@media(max-width:600px){#nx-tools-dock{right:12px;bottom:94px}.nx-tool-button{width:42px;height:42px;border-radius:13px}#nx-settings-panel{right:12px;bottom:145px}}\n@media(prefers-reduced-motion:reduce){.nx-tool-button:hover{transform:none}}\n";
  document.head.appendChild(style);
  const dock = document.createElement("div");
  dock.id = "nx-tools-dock";
  dock.innerHTML = '<button class="nx-tool-button" id="nx-open-search" type="button" aria-label="사이트 검색" title="사이트 검색 (Ctrl+K)">⌕</button><button class="nx-tool-button" id="nx-open-settings" type="button" aria-label="화면 설정" title="화면 설정">⚙</button>';
  document.body.appendChild(dock);
  const overlay = document.createElement("div");
  overlay.id = "nx-search-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = '<section class="nx-search-dialog" role="dialog" aria-modal="true" aria-label="사이트 통합 검색"><div class="nx-search-head"><span aria-hidden="true">⌕</span><input id="nx-search-input" type="search" placeholder="페이지와 내용을 검색하세요..." autocomplete="off"><kbd>ESC</kbd></div><div id="nx-search-results" role="listbox" aria-label="검색 결과"></div></section>';
  document.body.appendChild(overlay);
  const settings = document.createElement("section");
  settings.id = "nx-settings-panel";
  settings.setAttribute("aria-label", "사용자 환경 설정");
  settings.innerHTML = '<div class="nx-settings-title"><span>화면 설정</span><button class="nx-settings-close" type="button" aria-label="설정 닫기">×</button></div><div class="nx-setting-row"><span>글자 크기</span><div class="nx-setting-actions"><button type="button" data-size="normal">기본</button><button type="button" data-size="large">확대</button></div></div><div class="nx-setting-row"><span>고대비 표시</span><div class="nx-setting-actions"><button type="button" data-toggle="contrast" aria-pressed="false">끄기</button><button type="button" data-toggle="contrast" aria-pressed="false">켜기</button></div></div><div class="nx-setting-row"><span>애니메이션 줄이기</span><div class="nx-setting-actions"><button type="button" data-toggle="motion" aria-pressed="false">끄기</button><button type="button" data-toggle="motion" aria-pressed="false">켜기</button></div></div><p class="nx-setting-note">설정은 현재 브라우저에 저장되며, 다음 방문에도 유지됩니다.</p>';
  document.body.appendChild(settings);
  const safeGet = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
  const safeSet = (key, value) => { try { localStorage.setItem(key, value); } catch (_) {} };
  const applySettings = () => {
    const large = safeGet("nx-font-size") === "large";
    const contrast = safeGet("nx-high-contrast") === "on";
    const motionChoice = safeGet("nx-reduce-motion");
    const motion = motionChoice === "on" || (motionChoice !== "off" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    document.documentElement.classList.toggle("nx-large-text", large);
    document.documentElement.classList.toggle("nx-high-contrast", contrast);
    document.documentElement.classList.toggle("nx-reduce-motion", motion);
    settings.querySelectorAll("[data-size]").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.size === "large") === large)));
    settings.querySelectorAll('[data-toggle="contrast"]').forEach((b,i) => b.setAttribute("aria-pressed", String((i === 1) === contrast)));
    settings.querySelectorAll('[data-toggle="motion"]').forEach((b,i) => b.setAttribute("aria-pressed", String((i === 1) === (motionChoice === "on"))));
  };
  applySettings();
  const results = overlay.querySelector("#nx-search-results");
  const input = overlay.querySelector("#nx-search-input");
  const renderResults = query => {
    const q = query.trim().toLocaleLowerCase("ko");
    const matches = pages.filter(([title, href, keywords]) => !q || (title + " " + keywords).toLocaleLowerCase("ko").includes(q)).slice(0, 12);
    results.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "nx-search-empty";
      empty.textContent = "검색 결과가 없습니다. 다른 검색어를 입력해 주세요.";
      results.appendChild(empty);
      return;
    }
    matches.forEach(([title, href, keywords]) => {
      const a = document.createElement("a");
      a.className = "nx-search-result";
      a.href = href;
      a.setAttribute("role", "option");
      const label = document.createElement("span");
      label.textContent = title;
      const detail = document.createElement("small");
      detail.textContent = keywords.split(" ").slice(0, 5).join(" · ");
      label.appendChild(detail);
      const arrow = document.createElement("span");
      arrow.textContent = "↗";
      a.append(label, arrow);
      results.appendChild(a);
    });
  };
  const openSearch = () => {
    settings.classList.remove("nx-open");
    overlay.classList.add("nx-open");
    overlay.setAttribute("aria-hidden", "false");
    renderResults("");
    input.value = "";
    window.setTimeout(() => input.focus(), 0);
  };
  const closeSearch = () => {
    overlay.classList.remove("nx-open");
    overlay.setAttribute("aria-hidden", "true");
  };
  document.getElementById("nx-open-search").addEventListener("click", openSearch);
  document.getElementById("nx-open-settings").addEventListener("click", () => {
    overlay.classList.remove("nx-open");
    settings.classList.toggle("nx-open");
  });
  input.addEventListener("input", () => renderResults(input.value));
  overlay.addEventListener("click", e => { if (e.target === overlay) closeSearch(); });
  settings.querySelector(".nx-settings-close").addEventListener("click", () => settings.classList.remove("nx-open"));
  settings.querySelectorAll("[data-size]").forEach(b => b.addEventListener("click", () => {
    safeSet("nx-font-size", b.dataset.size);
    applySettings();
  }));
  settings.querySelectorAll('[data-toggle="contrast"]').forEach((b,i) => b.addEventListener("click", () => {
    safeSet("nx-high-contrast", i === 1 ? "on" : "off");
    applySettings();
  }));
  settings.querySelectorAll('[data-toggle="motion"]').forEach((b,i) => b.addEventListener("click", () => {
    safeSet("nx-reduce-motion", i === 1 ? "on" : "off");
    applySettings();
  }));
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    }
    if (e.key === "Escape") {
      closeSearch();
      settings.classList.remove("nx-open");
    }
  });

  // 마우스 반응형 배경: 포인터 주변 입자가 밀려나고 가까운 입자끼리 연결됩니다.
  const initializeReactiveBackground = () => {
    if (window.matchMedia("(hover: none), (pointer: coarse)").matches) return;
    const canvas = document.createElement("canvas");
    canvas.id = "nx-reactive-background";
    canvas.setAttribute("aria-hidden", "true");
    Object.assign(canvas.style, {
      position: "fixed", inset: "0", width: "100%", height: "100%",
      pointerEvents: "none", zIndex: "3", opacity: ".48",
      mixBlendMode: "multiply"
    });
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) { canvas.remove(); return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0, height = 0, dpr = 1, particles = [], pointer = { x: -1000, y: -1000 };
    let frame = 0, running = true;
    const makeParticles = () => {
      const count = Math.max(28, Math.min(76, Math.round(width * height / 19000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .24, vy: (Math.random() - .5) * .24,
        r: 1.1 + Math.random() * 1.5
      }));
    };
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      makeParticles();
    };
    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, width, height);
      const active = !reduced.matches && !document.documentElement.classList.contains("nx-reduce-motion");
      particles.forEach(p => {
        if (active) {
          const dx = p.x - pointer.x, dy = p.y - pointer.y;
          const distance = Math.hypot(dx, dy);
          if (distance < 145 && distance > 0.1) {
            const force = (145 - distance) / 145 * .12;
            p.vx += dx / distance * force;
            p.vy += dy / distance * force;
          }
          p.x += p.vx; p.y += p.vy;
          p.vx *= .992; p.vy *= .992;
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
          if (p.y < -8) p.y = height + 8;
          if (p.y > height + 8) p.y = -8;
        }
      });
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(105,91,220,.55)";
        ctx.fill();
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j], distance = Math.hypot(a.x - b.x, a.y - b.y);
          if (distance < 112) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = "rgba(125,112,225," + ((1 - distance / 112) * .15) + ")";
            ctx.lineWidth = .8; ctx.stroke();
          }
        }
      }
      if (active) frame = window.requestAnimationFrame(draw);
    };
    const start = () => {
      if (running && !frame) frame = window.requestAnimationFrame(draw);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };
    window.addEventListener("pointermove", e => {
      pointer.x = e.clientX; pointer.y = e.clientY;
      if (!reduced.matches && !document.documentElement.classList.contains("nx-reduce-motion")) start();
    }, { passive: true });
    window.addEventListener("resize", resize, { passive: true });
    reduced.addEventListener?.("change", () => {
      if (reduced.matches || document.documentElement.classList.contains("nx-reduce-motion")) stop();
      else start();
    });
    resize();
    if (!reduced.matches && !document.documentElement.classList.contains("nx-reduce-motion")) start();
    else draw();
    const observer = new MutationObserver(() => {
      const shouldMove = !reduced.matches && !document.documentElement.classList.contains("nx-reduce-motion");
      if (shouldMove) start(); else stop();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  };
  initializeReactiveBackground();

  // 읽기 진행률과 맨 위로 이동 버튼
  const initializeReadingControls = () => {
    // 기존 페이지에 스크롤 진행 표시가 있으면 중복 생성하지 않습니다.
    const hasProgress = document.querySelector("#scroll-progress, .scroll-progress");
    let progress = null;
    if (!hasProgress) {
      progress = document.createElement("div");
      progress.id = "nx-reading-progress";
      Object.assign(progress.style, {
        position: "fixed", top: "0", left: "0", height: "3px", width: "0%",
        zIndex: "10070", pointerEvents: "none",
        background: "linear-gradient(90deg,#7569e8,#b3a9ff)",
        boxShadow: "0 0 8px rgba(117,105,232,.35)",
        transition: "width .08s linear"
      });
      document.body.appendChild(progress);
    }
    const topButton = document.createElement("button");
    topButton.id = "nx-back-to-top";
    topButton.type = "button";
    topButton.textContent = "↑";
    topButton.setAttribute("aria-label", "페이지 맨 위로 이동");
    topButton.title = "맨 위로";
    Object.assign(topButton.style, {
      position: "fixed", left: "22px", bottom: "22px", zIndex: "10030",
      width: "44px", height: "44px", borderRadius: "50%",
      border: "1px solid rgba(111,99,220,.25)",
      background: "rgba(255,255,255,.94)", color: "#5145d5",
      boxShadow: "0 6px 22px rgba(31,27,78,.14)",
      fontSize: "21px", fontWeight: "700", cursor: "pointer",
      opacity: "0", visibility: "hidden", transform: "translateY(8px)",
      transition: "opacity .2s ease, transform .2s ease, visibility .2s"
    });
    document.body.appendChild(topButton);
    const update = () => {
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progress) progress.style.width = (ratio * 100).toFixed(2) + "%";
      const visible = window.scrollY > 420;
      topButton.style.opacity = visible ? "1" : "0";
      topButton.style.visibility = visible ? "visible" : "hidden";
      topButton.style.transform = visible ? "translateY(0)" : "translateY(8px)";
    };
    let scheduled = false;
    window.addEventListener("scroll", () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => { update(); scheduled = false; });
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    topButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: document.documentElement.classList.contains("nx-reduce-motion") ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
      });
    });
    update();
  };
  initializeReadingControls();
})();