(() => {
  "use strict";
  const renderNavigation = () => {
    const current = (location.pathname.split("/").pop() || "concept-a.html").toLowerCase();
    const groups = {
      home: ["index.html","concept-a.html","concept-b.html","concept-c.html"],
      services: ["services.html","strategy.html","operations.html","data.html","digital.html","process-designer.html","report-builder.html","factory-3d.html","project-board.html"],
      cases: ["cases.html","case-manufacturing.html","case-digital.html","case-supplychain.html","case-ai.html"],
      diagnosis: ["diagnosis.html"],
      roi: ["roi.html"],
      process: ["process-designer.html"],
      industry: ["industry-map.html"],
      insights: ["dashboard.html","insights.html","events.html"],
      recommend: ["recommend.html"],
      assistant: ["assistant.html"],
      company: ["about.html","people.html","careers.html","location.html","privacy.html","terms.html","legal.html"],
      contact: ["contact.html"],
      lab: ["innovation-hub.html","pet-settings.html"]
    };
    const active = Object.keys(groups).find(key => groups[key].includes(current));
    const items = [
      ["home","홈","concept-a.html"],
      ["services","서비스","services.html"],
      ["cases","프로젝트 사례","cases.html"],
      ["diagnosis","경영 진단","diagnosis.html"],
      ["roi","ROI 계산기","roi.html"],
      ["process","프로세스 설계","process-designer.html"],
      ["industry","산업 지도","industry-map.html"],
      ["insights","인사이트","dashboard.html"],
      ["assistant","안내 도우미","assistant.html"],
      ["recommend","서비스 추천","recommend.html"],
      ["company","회사 소개","about.html"],
      ["contact","문의","contact.html"],
      ["lab","Nexora Lab","innovation-hub.html"]
    ];
    const old = document.querySelector("nav.nx-global-nav, nav.nav, nav");
    const nav = document.createElement("nav");
    nav.className = "nav nx-global-nav";
    nav.setAttribute("aria-label", "주요 메뉴");
    nav.innerHTML = '<a class="logo nx-global-logo" href="concept-a.html" aria-label="Nexora 홈">nexora<span>.</span></a><div class="links nx-global-links"></div><a class="pill nx-global-cta" href="contact.html">프로젝트 문의 <span aria-hidden="true">↗</span></a>';
    const links = nav.querySelector(".nx-global-links");
    items.forEach(([key,label,url]) => {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = label;
      if (key === active || (key === "services" && active === "process")) {
        a.className = "active";
        a.setAttribute("aria-current", "page");
      }
      links.appendChild(a);
    });
    if (old) old.replaceWith(nav);
    else document.body.insertBefore(nav, document.body.firstChild);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", renderNavigation, {once:true});
  else renderNavigation();
})();