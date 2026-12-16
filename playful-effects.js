(() => {
  if (window.__nexoraPlayfulLoaded) return;
  window.__nexoraPlayfulLoaded = true;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const style = document.createElement("style");
  style.id = "nexora-playful-effects";
  style.textContent = "@media (hover:hover) and (pointer:fine){body,a,button{cursor:none!important}input,textarea,select,[contenteditable=\"true\"]{cursor:auto!important}#nx-cursor{position:fixed;left:0;top:0;width:32px;height:32px;border:1px solid rgba(101,88,232,.72);border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.9),rgba(151,139,255,.25) 48%,rgba(101,88,232,.1));box-shadow:0 0 16px rgba(101,88,232,.18);pointer-events:none;z-index:10060;transform:translate3d(-100px,-100px,0) translate(-50%,-50%);will-change:transform;transition:width .12s,height .12s,border-radius .12s,background .12s}#nx-cursor:after{content:\"\";position:absolute;width:5px;height:5px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;background:#6558e8}#nx-cursor.is-hover{width:48px;height:48px;border-radius:16px;background:linear-gradient(135deg,rgba(130,117,255,.25),rgba(75,214,194,.2))}#nx-cursor.is-down{width:23px;height:23px}}#nx-dog-wrap{position:fixed;left:50vw;top:70vh;width:100px;height:84px;z-index:10055;pointer-events:none;transform:translate(-50%,-50%);transition-property:left,top;transition-timing-function:cubic-bezier(.35,.05,.25,1);will-change:left,top}#nx-dog-character{position:absolute;inset:0;display:grid;place-items:center;filter:drop-shadow(0 5px 5px rgba(25,27,53,.13));transform-origin:center;transition:transform .45s ease}#nx-dog-character svg{width:100px;height:78px;overflow:visible;animation:nx-dog-bob var(--bob,1s) ease-in-out infinite alternate}#nx-dog-button{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;padding:0;pointer-events:auto;cursor:pointer}#nx-dog-bubble{position:absolute;left:50%;bottom:78px;transform:translateX(-50%);min-width:150px;max-width:220px;padding:10px 13px;border-radius:13px 13px 13px 3px;background:#fff;border:1px solid #e7e4ff;box-shadow:0 8px 28px rgba(30,28,70,.13);font:700 11px/1.55 Inter,Pretendard,\"Noto Sans KR\",sans-serif;color:#34334f;opacity:0;visibility:hidden;transition:opacity .2s,transform .2s;pointer-events:none}#nx-dog-wrap.talking #nx-dog-bubble{opacity:1;visibility:visible;transform:translateX(-50%) translateY(-5px)}#nx-dog-hide{position:absolute;right:-1px;top:-2px;width:19px;height:19px;border:0;border-radius:50%;background:#282747;color:#fff;font-size:12px;line-height:19px;padding:0;cursor:pointer;pointer-events:auto}@keyframes nx-dog-bob{from{translate:0 0}to{translate:0 -3px}}@media(max-width:700px){#nx-dog-wrap{width:82px;height:70px}#nx-dog-character svg{width:82px;height:66px}#nx-dog-bubble{min-width:130px}}@media(prefers-reduced-motion:reduce){#nx-dog-wrap{transition:none!important}#nx-dog-character svg{animation:none!important}#nx-cursor{display:none!important}body,a,button{cursor:auto!important}}";
  document.head.appendChild(style);

  function initializeCursor() {
    const cursor = document.createElement("div");
    cursor.id = "nx-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);

    const supportsCustomCursor = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (!supportsCustomCursor || prefersReducedMotion) return;

    document.addEventListener("pointermove", event => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.style.opacity = "1";
    }, { passive: true });

    document.addEventListener("pointerover", event => {
      cursor.classList.toggle("is-hover", Boolean(event.target.closest("a, button, [role=button]")));
    }, { passive: true });

    document.addEventListener("pointerdown", () => cursor.classList.add("is-down"), { passive: true });
    document.addEventListener("pointerup", () => cursor.classList.remove("is-down"), { passive: true });
    document.addEventListener("pointerleave", () => { cursor.style.opacity = "0"; });
  }

  function initializeMascot() {
    const mascot = document.createElement("div");
    mascot.id = "nx-dog-wrap";
    mascot.innerHTML = '<div id="nx-dog-bubble" role="status">안녕하세요! 웹 구경 중이신가요?</div><div id="nx-dog-character" aria-hidden="true"></div><button id="nx-dog-button" type="button" aria-label="캐릭터에게 말을 걸기"></button><button id="nx-dog-hide" type="button" aria-label="캐릭터 숨기기" title="캐릭터 숨기기">×</button>';
    document.body.appendChild(mascot);

    const bubble = mascot.querySelector("#nx-dog-bubble");
    const talkButton = mascot.querySelector("#nx-dog-button");
    const hideButton = mascot.querySelector("#nx-dog-hide");
    const character = mascot.querySelector("#nx-dog-character");
    const messages = [
      "오늘도 웹 탐험 중입니다. 멍!",
      "마우스가 참 바쁘시네요.",
      "Nexora 구경은 재미있으신가요?",
      "클릭해 주셔서 감사합니다.",
      "저는 여기서 산책하고 있을게요.",
      "새로운 기능을 계속 찾아볼까요?"
    ];

    const characters=[
'<svg viewBox="0 0 110 82"><ellipse cx="55" cy="74" rx="31" ry="4" fill="#202044" opacity=".1"/><path d="M25 39Q9 22 20 13Q39 8 43 37M67 36Q78 8 96 18Q103 35 83 45" fill="#a96d46" stroke="#805235" stroke-width="2"/><path d="M27 40Q33 25 57 28Q82 28 86 47L80 66Q55 73 32 64Z" fill="#f4dfbd" stroke="#bd9d76" stroke-width="2"/><path d="M34 42Q44 30 61 34Q75 38 75 55Q60 68 43 60Q32 55 34 42Z" fill="#fff0d8"/><ellipse cx="47" cy="42" rx="3" ry="4" fill="#28233a"/><ellipse cx="69" cy="42" rx="3" ry="4" fill="#28233a"/><ellipse cx="58" cy="53" rx="5" ry="3.5" fill="#34253a"/><path d="M55 58Q59 62 63 58M35 63L32 74M49 65L48 74M72 64L75 74M82 59L87 70" stroke="#bd9d76" stroke-width="5" stroke-linecap="round"/><path d="M32 48Q55 58 81 48" fill="none" stroke="#7566e8" stroke-width="5"/><circle cx="58" cy="55" r="4" fill="#f5c96b"/></svg>',
'<svg viewBox="0 0 110 82"><ellipse cx="55" cy="74" rx="30" ry="4" fill="#202044" opacity=".1"/><path d="M31 34L27 7Q44 9 49 31L64 31Q70 8 87 7L82 39" fill="#d58b63" stroke="#9b6045" stroke-width="2"/><path d="M27 42Q31 26 56 27Q81 27 85 44L80 66Q57 73 32 64Z" fill="#e9a977" stroke="#ad704d" stroke-width="2"/><path d="M40 45Q55 34 72 46L68 62Q55 68 42 61Z" fill="#fff0df"/><circle cx="46" cy="42" r="3" fill="#28233a"/><circle cx="69" cy="42" r="3" fill="#28233a"/><ellipse cx="57" cy="53" rx="5" ry="3.5" fill="#3b2930"/><path d="M55 57Q58 61 62 57M34 62L31 74M49 65L48 74M72 65L75 74M81 59L86 71" stroke="#ad704d" stroke-width="5" stroke-linecap="round"/><path d="M31 48Q56 56 82 48" stroke="#6558e8" stroke-width="4" fill="none"/></svg>',
'<svg viewBox="0 0 110 82"><ellipse cx="55" cy="74" rx="31" ry="4" fill="#202044" opacity=".1"/><path d="M27 39Q8 20 19 15Q35 10 42 37M68 36Q82 10 95 19Q102 34 83 45" fill="#4b3b35" stroke="#302a2b" stroke-width="2"/><path d="M27 42Q33 25 56 28Q81 29 85 47L80 66Q56 72 32 64Z" fill="#5d4b43" stroke="#3f3532" stroke-width="2"/><path d="M37 43Q55 34 74 45L70 62Q55 68 40 61Z" fill="#d8c3a5"/><circle cx="46" cy="42" r="3" fill="#fff"/><circle cx="69" cy="42" r="3" fill="#fff"/><circle cx="46" cy="42" r="1.8" fill="#28233a"/><circle cx="69" cy="42" r="1.8" fill="#28233a"/><ellipse cx="57" cy="53" rx="5" ry="3.5" fill="#211e25"/><path d="M55 57Q58 61 62 57M34 62L31 74M49 65L48 74M72 65L75 74M81 59L86 71" stroke="#3f3532" stroke-width="5" stroke-linecap="round"/><path d="M32 48Q56 57 82 48" stroke="#f0c56c" stroke-width="4" fill="none"/></svg>',
'<svg viewBox="0 0 110 82"><ellipse cx="55" cy="74" rx="31" ry="4" fill="#202044" opacity=".1"/><path d="M29 39Q17 9 36 8Q48 8 49 32M66 32Q68 7 85 10Q100 17 82 43" fill="#f0a86f" stroke="#a96842" stroke-width="2"/><path d="M27 43Q31 26 56 28Q81 29 85 47L79 66Q55 72 32 64Z" fill="#f6bd84" stroke="#b8794f" stroke-width="2"/><path d="M39 43Q55 34 73 45L70 62Q55 68 40 61Z" fill="#fff2dd"/><circle cx="46" cy="42" r="3" fill="#28233a"/><circle cx="69" cy="42" r="3" fill="#28233a"/><path d="M52 53Q57 48 62 53Q60 59 57 59Q53 58 52 53" fill="#4a3035"/><path d="M55 59Q58 62 62 59M34 62L31 74M49 65L48 74M72 65L75 74M81 59L86 71" stroke="#b8794f" stroke-width="5" stroke-linecap="round"/><path d="M31 48Q56 57 82 48" stroke="#6558e8" stroke-width="4" fill="none"/></svg>',
'<svg viewBox="0 0 110 82"><ellipse cx="55" cy="74" rx="30" ry="4" fill="#202044" opacity=".1"/><path d="M29 39L25 10Q43 15 49 34L65 34Q73 14 89 10L82 41" fill="#b7a4dc" stroke="#786a9e" stroke-width="2"/><path d="M27 43Q31 27 56 28Q81 28 85 46L80 66Q56 72 32 64Z" fill="#d6c9ef" stroke="#9684bb" stroke-width="2"/><path d="M40 45Q56 35 72 46L69 62Q55 68 41 61Z" fill="#fff"/><circle cx="46" cy="42" r="3" fill="#28233a"/><circle cx="69" cy="42" r="3" fill="#28233a"/><ellipse cx="57" cy="53" rx="5" ry="3.5" fill="#6b547c"/><path d="M55 57Q58 61 62 57M34 62L31 74M49 65L48 74M72 65L75 74M81 59L86 71" stroke="#9684bb" stroke-width="5" stroke-linecap="round"/><path d="M31 48Q56 57 82 48" stroke="#d38db8" stroke-width="4" fill="none"/></svg>'
];

    const pickRandom = items => items[Math.floor(Math.random() * items.length)];
    let movementTimer;
    let messageTimer;
    let pauseTimer;
    let isPaused = false;
    let lastX = window.innerWidth / 2;
    let lastY = window.innerHeight * 0.7;

    function chooseCharacter() {
      character.innerHTML = pickRandom(characters);
      character.style.setProperty("--bob", (0.7 + Math.random() * 0.9).toFixed(2) + "s");
    }

    function moveCharacter() {
      if (isPaused || prefersReducedMotion || !mascot.isConnected) return;

      const horizontalPadding = Math.min(65, window.innerWidth * 0.12);
      const verticalPadding = Math.min(75, window.innerHeight * 0.14);
      const x = horizontalPadding + Math.random() * Math.max(1, window.innerWidth - horizontalPadding * 2);
      const y = verticalPadding + Math.random() * Math.max(1, window.innerHeight - verticalPadding * 2);
      const deltaX = x - lastX;
      const deltaY = y - lastY;
      const distance = Math.hypot(deltaX, deltaY);
      const speed = 0.055 + Math.random() * 0.12;
      const duration = Math.max(1800, Math.min(9500, distance / speed));
      const tilt = Math.max(-5, Math.min(5, deltaY / Math.max(1, Math.abs(deltaX)) * 8));

      mascot.style.transitionDuration = duration + "ms";
      mascot.style.left = x + "px";
      mascot.style.top = y + "px";
      character.style.transform = "scaleX(" + (deltaX < 0 ? -1 : 1) + ") rotate(" + tilt.toFixed(1) + "deg)";
      lastX = x;
      lastY = y;
      chooseCharacter();

      clearTimeout(movementTimer);
      movementTimer = window.setTimeout(() => {
        if (!isPaused) {
          pauseTimer = window.setTimeout(moveCharacter, 350 + Math.random() * 1500);
        }
      }, duration + 80);
    }

    function showMessage() {
      bubble.textContent = pickRandom(messages);
      mascot.classList.add("talking");
      clearTimeout(messageTimer);
      messageTimer = window.setTimeout(() => mascot.classList.remove("talking"), 3200);
    }

    function hideMascot() {
      clearTimeout(movementTimer);
      clearTimeout(messageTimer);
      clearTimeout(pauseTimer);
      mascot.remove();
    }

    function keepInsideViewport() {
      const x = Math.min(window.innerWidth - 45, Math.max(45, parseFloat(mascot.style.left) || lastX));
      const y = Math.min(window.innerHeight - 45, Math.max(45, parseFloat(mascot.style.top) || lastY));
      mascot.style.left = x + "px";
      mascot.style.top = y + "px";
      lastX = x;
      lastY = y;
    }

    mascot.addEventListener("pointerenter", () => {
      isPaused = true;
      clearTimeout(movementTimer);
      clearTimeout(pauseTimer);
    });

    mascot.addEventListener("pointerleave", () => {
      isPaused = false;
      pauseTimer = window.setTimeout(moveCharacter, 500 + Math.random() * 900);
    });

    mascot.style.left = (Math.random() * Math.max(1, window.innerWidth - 100) + 50) + "px";
    mascot.style.top = (Math.random() * Math.max(1, window.innerHeight - 150) + 75) + "px";
    lastX = parseFloat(mascot.style.left);
    lastY = parseFloat(mascot.style.top);
    chooseCharacter();

    if (!prefersReducedMotion) {
      pauseTimer = window.setTimeout(moveCharacter, 700 + Math.random() * 1200);
    }

    window.addEventListener("resize", keepInsideViewport);
    talkButton.addEventListener("click", showMessage);
    hideButton.addEventListener("click", hideMascot);
  }

  initializeCursor();
  initializeMascot();
})();
