(() => {
  if (window.__nexoraPlayfulLoaded) return;
  window.__nexoraPlayfulLoaded = true;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const style = document.createElement("style");
  style.id = "nexora-playful-effects";
  style.textContent = [
    '@media (hover:hover) and (pointer:fine){body,a,button{cursor:none!important}input,textarea,select,[contenteditable="true"]{cursor:auto!important}#nx-cursor{position:fixed;left:0;top:0;width:32px;height:32px;border:1px solid rgba(101,88,232,.72);border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.9),rgba(151,139,255,.25) 48%,rgba(101,88,232,.1));box-shadow:0 0 16px rgba(101,88,232,.18);pointer-events:none;z-index:10060;transform:translate3d(-100px,-100px,0) translate(-50%,-50%);will-change:transform;transition:width .12s,height .12s,border-radius .12s,background .12s}#nx-cursor:after{content:"";position:absolute;width:5px;height:5px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;background:#6558e8}#nx-cursor.is-hover{width:48px;height:48px;border-radius:16px;background:linear-gradient(135deg,rgba(130,117,255,.25),rgba(75,214,194,.2))}#nx-cursor.is-down{width:23px;height:23px}}',
    '#nx-cat-wrap{position:fixed;left:76vw;top:78vh;width:104px;height:104px;z-index:10055;pointer-events:none;transform:translate(-50%,-50%);will-change:left,top;user-select:none;-webkit-user-select:none}',
    '#nx-cat-character{position:absolute;inset:0;display:grid;place-items:center;filter:drop-shadow(0 7px 6px rgba(25,27,53,.16));transform-origin:50% 82%;transition:transform .24s ease,filter .24s ease}',
    '#nx-cat-wrap.is-lifting #nx-cat-character{animation:nx-cat-pickup .42s cubic-bezier(.2,.85,.25,1) both;filter:drop-shadow(0 16px 10px rgba(25,27,53,.2))}',
    '#nx-cat-wrap.is-held #nx-cat-character{animation:nx-cat-held 1.35s ease-in-out infinite;filter:drop-shadow(0 15px 9px rgba(25,27,53,.19))}',
    '#nx-cat-wrap.is-dropping #nx-cat-character{animation:nx-cat-drop .38s cubic-bezier(.2,.7,.25,1) both}',
    '#nx-cat-wrap.is-lifting #nx-cat-character .cat-tail,#nx-cat-wrap.is-held #nx-cat-character .cat-tail{animation-duration:.8s}',
    '#nx-cat-wrap.is-lifting #nx-cat-character .cat-body{animation:nx-cat-body-lift .42s ease-out both}',
    '#nx-cat-wrap.is-held #nx-cat-character .cat-body{animation:nx-cat-body-held 1.35s ease-in-out infinite}',
    '#nx-cat-character svg{width:104px;height:104px;overflow:visible}',
    '#nx-cat-button{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;padding:0;pointer-events:auto;cursor:grab!important;touch-action:none;user-select:none;-webkit-user-select:none}',
    '#nx-cat-wrap.is-dragging{z-index:10070}#nx-cat-wrap.is-dragging #nx-cat-button{cursor:grabbing!important}#nx-cat-wrap.is-dragging #nx-cat-character svg{animation:none}',
    '#nx-cat-character .cat-tail{transform-origin:28px 70px;animation:nx-cat-tail 2.2s ease-in-out infinite}#nx-cat-character .cat-body{transform-origin:55px 69px;animation:nx-cat-breathe 2.8s ease-in-out infinite}#nx-cat-character .cat-blink{transform-origin:center;animation:nx-cat-blink 4.8s infinite}',
    '#nx-cat-bubble{position:absolute;left:50%;bottom:94px;transform:translateX(-50%);min-width:148px;max-width:220px;padding:10px 13px;border-radius:13px 13px 13px 3px;background:#fff;border:1px solid #e7e4ff;box-shadow:0 8px 28px rgba(30,28,70,.13);font:700 11px/1.55 Inter,Pretendard,"Noto Sans KR",sans-serif;color:#34334f;opacity:0;visibility:hidden;transition:opacity .2s,transform .2s;pointer-events:none;text-align:center}#nx-cat-wrap.talking #nx-cat-bubble{opacity:1;visibility:visible;transform:translateX(-50%) translateY(-5px)}',
    '#nx-cat-hide{position:absolute;right:0;top:0;width:20px;height:20px;border:0;border-radius:50%;background:#282747;color:#fff;font-size:12px;line-height:20px;padding:0;cursor:pointer!important;pointer-events:auto}',
    '@keyframes nx-cat-tail{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(13deg)}}@keyframes nx-cat-breathe{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.8px)}}@keyframes nx-cat-blink{0%,44%,48%,100%{transform:scaleY(1)}46%{transform:scaleY(.08)}}',
    '@keyframes nx-cat-pickup{0%{transform:translateY(0) rotate(0) scale(1)}18%{transform:translateY(4px) rotate(2deg) scale(.96,.94)}48%{transform:translateY(-17px) rotate(-5deg) scale(1.07,1.04)}72%{transform:translateY(-11px) rotate(3deg) scale(1.03)}100%{transform:translateY(-13px) rotate(0) scale(1.04)}}',
    '@keyframes nx-cat-held{0%,100%{transform:translateY(-12px) rotate(-2deg) scale(1.035)}25%{transform:translateY(-16px) rotate(1.5deg) scale(1.045)}55%{transform:translateY(-10px) rotate(2deg) scale(1.03)}78%{transform:translateY(-15px) rotate(-1deg) scale(1.04)}}',
    '@keyframes nx-cat-drop{0%{transform:translateY(-13px) rotate(0) scale(1.04)}55%{transform:translateY(3px) rotate(2deg) scale(1.08,.91)}78%{transform:translateY(-2px) rotate(-1deg) scale(.98,1.03)}100%{transform:translateY(0) rotate(0) scale(1)}}',
    '@keyframes nx-cat-body-lift{0%{transform:translateY(0) scale(1)}35%{transform:translateY(2px) scale(.97,.94)}100%{transform:translateY(-1px) scale(1.02,1.03)}}',
    '@keyframes nx-cat-body-held{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-1.5px) scale(1.01,1.015)}}',
    '@media(max-width:700px){#nx-cat-wrap{width:82px;height:82px}#nx-cat-character svg{width:82px;height:82px}#nx-cat-bubble{min-width:130px}}',
    '@media(prefers-reduced-motion:reduce){#nx-cat-wrap,#nx-cat-character,#nx-cat-character svg{transition:none!important;animation:none!important}#nx-cat-character .cat-tail,#nx-cat-character .cat-body,#nx-cat-character .cat-blink{animation:none!important}#nx-cursor{display:none!important}body,a,button{cursor:auto!important}}'
  ].join("");
  document.head.appendChild(style);

  function initializeCursor() {
    const cursor = document.createElement("div");
    cursor.id = "nx-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches || reducedMotion) return;
    document.addEventListener("pointermove", event => {
      cursor.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0) translate(-50%,-50%)";
      cursor.style.opacity = "1";
    }, { passive:true });
    document.addEventListener("pointerover", event => {
      cursor.classList.toggle("is-hover", Boolean(event.target.closest("a,button,[role=button]")));
    }, { passive:true });
    document.addEventListener("pointerdown", () => cursor.classList.add("is-down"), { passive:true });
    document.addEventListener("pointerup", () => cursor.classList.remove("is-down"), { passive:true });
    document.addEventListener("pointerleave", () => { cursor.style.opacity = "0"; });
  }

  function initializeCat() {
    const cat = document.createElement("div");
    cat.id = "nx-cat-wrap";
    cat.innerHTML = '<div id="nx-cat-bubble" role="status">잡았다냥! 원하는 곳으로 옮겨 주세요.</div>' +
      '<div id="nx-cat-character" aria-hidden="true">' +
      '<svg viewBox="0 0 110 110"><ellipse cx="55" cy="99" rx="28" ry="5" fill="#202044" opacity=".13"/>' +
      '<path class="cat-tail" d="M29 76C10 79 8 62 17 52C22 46 31 49 28 57C26 62 21 62 20 58" fill="none" stroke="#8b817d" stroke-width="10" stroke-linecap="round"/>' +
      '<g class="cat-body"><path d="M31 73C25 59 29 49 37 44C48 37 68 38 78 48C85 56 84 72 78 86L70 94H39L31 84Z" fill="#b8b0aa" stroke="#77716e" stroke-width="2"/>' +
      '<path d="M40 75C45 67 65 67 72 76L73 94H39Z" fill="#eee6dc"/>' +
      '<path d="M29 35L27 9Q28 5 33 10L48 24Q55 22 62 24L78 10Q83 7 84 13L81 39" fill="#b8b0aa" stroke="#77716e" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M34 29L33 16L45 27Z" fill="#d99a9c"/><path d="M75 28L80 16L80 32Z" fill="#d99a9c"/>' +
      '<path d="M30 48C32 33 43 27 56 27C70 27 81 36 82 49C83 64 72 73 56 73C40 73 28 63 30 48Z" fill="#d1c9c1" stroke="#77716e" stroke-width="2"/>' +
      '<path d="M33 43Q43 35 49 39M64 39Q73 35 80 44" fill="none" stroke="#8b817d" stroke-width="3" stroke-linecap="round"/>' +
      '<g class="cat-blink"><ellipse cx="44" cy="49" rx="3.4" ry="4.5" fill="#292637"/><ellipse cx="68" cy="49" rx="3.4" ry="4.5" fill="#292637"/><circle cx="45" cy="47.5" r="1" fill="#fff"/><circle cx="69" cy="47.5" r="1" fill="#fff"/></g>' +
      '<path d="M52 57Q56 53 60 57Q58 62 56 62Q53 61 52 57Z" fill="#bd777d"/><path d="M56 62Q52 67 48 64M56 62Q60 67 64 64" fill="none" stroke="#62575a" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M42 58L24 55M42 62L24 64M70 58L88 55M70 62L88 64" fill="none" stroke="#8a817d" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M39 87Q34 92 39 96H49Q52 91 47 87M64 87Q59 92 64 96H75Q78 91 72 87" fill="#eee6dc" stroke="#77716e" stroke-width="1.5"/>' +
      '<path d="M49 93L53 93M69 93L73 93" stroke="#b9aeb0" stroke-width="1.5" stroke-linecap="round"/></g>' +
      '<path d="M32 72Q55 80 80 72" fill="none" stroke="#6558e8" stroke-width="5" stroke-linecap="round"/><path d="M53 76L56 82L60 76" fill="#f2c96b" stroke="#d5a94e" stroke-width="1"/></svg></div>' +
      '<button id="nx-cat-button" type="button" aria-label="고양이를 잡아 끌어 이동하기" title="클릭한 채 끌어 이동하세요"></button>' +
      '<button id="nx-cat-hide" type="button" aria-label="고양이 숨기기" title="고양이 숨기기">×</button>';
    document.body.appendChild(cat);

    const button = cat.querySelector("#nx-cat-button");
    const hide = cat.querySelector("#nx-cat-hide");
    const bubble = cat.querySelector("#nx-cat-bubble");
    const messages = ["잡았다냥! 원하는 곳으로 옮겨 주세요.","여기가 마음에 든다냥.","웹사이트 구경 중이다냥.","잠깐 쉬었다 갈게요.","마우스로 잡아서 움직여 보세요."];
    let x = Math.min(window.innerWidth - 65, Math.max(65, window.innerWidth * .76));
    let y = Math.min(window.innerHeight - 65, Math.max(65, window.innerHeight * .78));
    let dragging = false;
    let moved = false;
    let pointerId = null;
    let offsetX = 0;
    let offsetY = 0;
    let startPointerX = 0;
    let startPointerY = 0;
    let roamTimer = null;
    let messageTimer = null;

    function place(nextX, nextY) {
      const half = cat.offsetWidth / 2;
      x = Math.max(half, Math.min(window.innerWidth - half, nextX));
      y = Math.max(half, Math.min(window.innerHeight - half, nextY));
      cat.style.left = x + "px";
      cat.style.top = y + "px";
    }
    function say(message) {
      bubble.textContent = message || messages[Math.floor(Math.random() * messages.length)];
      cat.classList.add("talking");
      clearTimeout(messageTimer);
      messageTimer = window.setTimeout(() => cat.classList.remove("talking"), 2600);
    }
    function scheduleRoam(delay) {
      clearTimeout(roamTimer);
      if (reducedMotion || dragging || !cat.isConnected) return;
      roamTimer = window.setTimeout(() => {
        const bottom = Math.random() < .65;
        const nextX = bottom ? 65 + Math.random() * Math.max(1, window.innerWidth - 130) : (Math.random() < .5 ? 65 : window.innerWidth - 65);
        const nextY = bottom ? window.innerHeight - 65 - Math.random() * 30 : Math.max(90, Math.min(window.innerHeight - 90, y + (Math.random() - .5) * 130));
        cat.style.transition = "left 2.8s cubic-bezier(.2,.7,.25,1),top 2.8s cubic-bezier(.2,.7,.25,1)";
        place(nextX, nextY);
        scheduleRoam(16000 + Math.random() * 12000);
      }, delay);
    }

    button.addEventListener("pointerdown", event => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      dragging = true;
      moved = false;
      pointerId = event.pointerId;
      const rect = cat.getBoundingClientRect();
      offsetX = event.clientX - (rect.left + rect.width / 2);
      offsetY = event.clientY - (rect.top + rect.height / 2);
      startPointerX = event.clientX;
      startPointerY = event.clientY;
      clearTimeout(roamTimer);
      cat.classList.remove("is-dropping","is-held");
      cat.classList.add("is-lifting","is-dragging");
      cat.style.transition = "none";
      window.setTimeout(() => {
        if (dragging && cat.isConnected) {
          cat.classList.remove("is-lifting");
          cat.classList.add("is-held");
        }
      }, 430);
      button.setPointerCapture(pointerId);
      event.preventDefault();
    });
    button.addEventListener("pointermove", event => {
      if (!dragging || event.pointerId !== pointerId) return;
      const nextX = event.clientX - offsetX;
      const nextY = event.clientY - offsetY;
      if (Math.hypot(event.clientX - startPointerX, event.clientY - startPointerY) > 4) moved = true;
      place(nextX, nextY);
    });
    function release(event) {
      if (!dragging || (event && event.pointerId !== pointerId)) return;
      dragging = false;
      cat.classList.remove("is-dragging","is-lifting","is-held");
      cat.classList.add("is-dropping");
      cat.style.transition = "left .18s ease-out,top .18s ease-out";
      window.setTimeout(() => cat.classList.remove("is-dropping"), 400);
      if (moved) say("좋은 자리다냥!");
      pointerId = null;
      scheduleRoam(18000 + Math.random() * 10000);
    }
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("click", event => {
      if (moved) {
        event.preventDefault();
        event.stopPropagation();
        moved = false;
        return;
      }
      say();
    });
    hide.addEventListener("click", () => {
      clearTimeout(roamTimer);
      clearTimeout(messageTimer);
      cat.remove();
    });
    window.addEventListener("resize", () => place(x, y));
    place(x, y);
    scheduleRoam(12000 + Math.random() * 8000);
  }

  initializeCursor();
  initializeCat();
})();