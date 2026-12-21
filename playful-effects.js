(() => {
  if (window.__nexoraPlayfulLoaded) return;
  window.__nexoraPlayfulLoaded = true;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  const defaultPetSettings = { enabled:true, roam:true, speed:"normal", size:"normal", bubble:true, species:"cat", personality:"auto", frequency:"normal", name:"친구" };
  let petSettings = { ...defaultPetSettings };
  try {
    const saved = JSON.parse(localStorage.getItem("nexora-pet-settings") || "{}");
    petSettings = { ...defaultPetSettings, ...saved };
  } catch (_) {}

  const style = document.createElement("style");
  style.id = "nexora-playful-effects";
  style.textContent = [
    '@media (hover:hover) and (pointer:fine){body,a,button{cursor:none!important}input,textarea,select,[contenteditable="true"]{cursor:auto!important}#nx-cursor{position:fixed;left:0;top:0;width:30px;height:30px;border:1px solid rgba(101,88,232,.7);border-radius:50%;background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.9),rgba(151,139,255,.22) 50%,rgba(101,88,232,.08));box-shadow:0 0 15px rgba(101,88,232,.16);pointer-events:none;z-index:10060;transform:translate3d(-100px,-100px,0) translate(-50%,-50%);will-change:transform;transition:width .14s,height .14s,border-radius .14s,background .14s;opacity:0}#nx-cursor:after{content:"";position:absolute;width:5px;height:5px;left:50%;top:50%;transform:translate(-50%,-50%);border-radius:50%;background:#6558e8}#nx-cursor.is-hover{width:44px;height:44px;border-radius:15px;background:linear-gradient(135deg,rgba(130,117,255,.24),rgba(75,214,194,.18))}#nx-cursor.is-down{width:22px;height:22px}}',
    '#nx-cat-wrap{position:fixed;left:76vw;top:78vh;width:var(--nx-pet-size,116px);height:var(--nx-pet-size,116px);z-index:10055;pointer-events:none;transform:translate(-50%,-50%);user-select:none;-webkit-user-select:none;touch-action:none}',
    '#nx-cat-name{position:absolute;left:50%;top:-18px;transform:translateX(-50%);max-width:110px;padding:3px 9px;border:1px solid rgba(110,99,190,.16);border-radius:20px;background:rgba(255,255,255,.92);color:#514b78;font:700 10px/1.3 system-ui,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;box-shadow:0 3px 12px rgba(40,35,90,.08);pointer-events:none}',
    '#nx-cat-character{position:absolute;inset:0;display:grid;place-items:center;transform-origin:50% 78%;filter:drop-shadow(0 8px 7px rgba(31,28,57,.15));pointer-events:none}',
    '#nx-cat-character svg{width:100%;height:100%;overflow:visible;display:block}',
    '#nx-cat-button{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;padding:0;pointer-events:auto;cursor:grab!important;touch-action:none;user-select:none;-webkit-user-select:none;outline:none}',
    '#nx-cat-button:focus-visible{outline:2px solid #8175ef;outline-offset:2px;border-radius:50%}',
    '#nx-cat-wrap.is-dragging{z-index:10070}#nx-cat-wrap.is-dragging #nx-cat-button{cursor:grabbing!important}',
    '#nx-cat-wrap.is-lifting #nx-cat-character{animation:nx-pickup .48s cubic-bezier(.2,.8,.2,1) both;filter:drop-shadow(0 17px 12px rgba(31,28,57,.22))}',
    '#nx-cat-wrap.is-held #nx-cat-character{animation:nx-held .9s ease-in-out infinite;filter:drop-shadow(0 16px 11px rgba(31,28,57,.2))}',
    '#nx-cat-wrap.is-dropping #nx-cat-character{animation:nx-land .46s cubic-bezier(.2,.75,.25,1) both}',
    '#nx-cat-wrap.is-walking #nx-cat-character{animation:nx-walk-bob .34s ease-in-out infinite alternate}',
    '#nx-cat-wrap.is-sleeping #nx-cat-character{animation:nx-sleep .8s ease-in-out infinite alternate;transform-origin:50% 85%}',
    '#nx-cat-wrap.is-petting #nx-cat-character{animation:nx-purr .22s ease-in-out 4}',
    '#nx-cat-wrap.is-petting .pet-eyes-open{opacity:0}#nx-cat-wrap.is-petting .pet-eyes-happy{opacity:1}#nx-cat-wrap:not(.is-petting) .pet-eyes-happy{opacity:0}#nx-cat-wrap .pet-cheeks{opacity:0}#nx-cat-wrap.is-petting .pet-cheeks{opacity:1}',
    '#nx-cat-wrap.is-petting #nx-cat-character svg{filter:drop-shadow(0 0 5px rgba(244,166,190,.45))}',
    '#nx-cat-wrap.is-talking #nx-cat-character{filter:drop-shadow(0 0 3px rgba(101,88,232,.25))}',
    '#nx-cat-wrap.is-tossed #nx-cat-character{animation:nx-toss .32s ease-in-out infinite alternate}',
    '#nx-cat-wrap.nx-move-hop.is-walking #nx-cat-character{animation:nx-hop .48s cubic-bezier(.3,.1,.5,1) infinite}',
    '#nx-cat-wrap.nx-move-fly.is-walking #nx-cat-character{animation:nx-fly .72s ease-in-out infinite}',
    '#nx-cat-wrap.nx-move-swim.is-walking #nx-cat-character{animation:nx-swim .9s ease-in-out infinite}',
    '#nx-cat-wrap.nx-move-crawl.is-walking #nx-cat-character{animation:nx-crawl 1.25s ease-in-out infinite}',
    '#nx-cat-wrap.nx-move-run.is-walking #nx-cat-character{animation:nx-run .42s ease-in-out infinite alternate}',
    '#nx-cat-wrap.nx-species-dog:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-rabbit:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-hamster:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-guinea-pig:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-chinchilla:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-ferret:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-squirrel:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-hedgehog:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-fox:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-raccoon:not(.is-walking) #nx-cat-character,#nx-cat-wrap.nx-species-red-panda:not(.is-walking) #nx-cat-character{animation:nx-breathe 2.4s ease-in-out infinite;transform-origin:50% 85%}',
    '#nx-cat-wrap.nx-move-fly:not(.is-walking) #nx-cat-character{animation:nx-idle-fly 2.1s ease-in-out infinite;transform-origin:50% 70%}',
    '#nx-cat-wrap.nx-move-swim:not(.is-walking) #nx-cat-character{animation:nx-idle-swim 2.8s ease-in-out infinite;transform-origin:50% 65%}',
    '#nx-cat-wrap.nx-move-crawl:not(.is-walking) #nx-cat-character{animation:nx-idle-crawl 3.2s ease-in-out infinite;transform-origin:50% 80%}',
    '@keyframes nx-idle-fly{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-3px) rotate(2deg)}}@keyframes nx-idle-swim{0%,100%{transform:translateX(-1px) rotate(-1deg)}50%{transform:translateX(1px) rotate(1deg)}}@keyframes nx-idle-crawl{0%,100%{transform:translateY(0) rotate(-.5deg)}50%{transform:translateY(-.8px) rotate(.5deg)}}',
    '#nx-cat-wrap.nx-species-dog:not(.is-walking) .pet-action-tail,#nx-cat-wrap.nx-species-ferret:not(.is-walking) .pet-action-tail,#nx-cat-wrap.nx-species-squirrel:not(.is-walking) .pet-action-tail,#nx-cat-wrap.nx-species-fox:not(.is-walking) .pet-action-tail,#nx-cat-wrap.nx-species-raccoon:not(.is-walking) .pet-action-tail,#nx-cat-wrap.nx-species-red-panda:not(.is-walking) .pet-action-tail{transform-origin:75px 72px;animation:nx-tail-wag 1.1s ease-in-out infinite alternate}',
    '#nx-cat-wrap.nx-species-rabbit:not(.is-walking) .pet-action-ears{transform-origin:56px 44px;animation:nx-ear-twitch 2.2s ease-in-out infinite}',
    '#nx-cat-wrap.nx-move-fly:not(.is-walking) .pet-action-bird{transform-origin:56px 66px;animation:nx-bird-bob 1.5s ease-in-out infinite}',
    '#nx-cat-wrap.nx-move-swim:not(.is-walking) .pet-action-water{transform-origin:56px 68px;animation:nx-fin-flutter .8s ease-in-out infinite}',
    '#nx-cat-wrap.nx-move-crawl:not(.is-walking) .pet-action-reptile{transform-origin:56px 75px;animation:nx-reptile-shift 2.8s ease-in-out infinite}',
    '#nx-cat-wrap.nx-species-hamster:not(.is-walking) .pet-action-small,#nx-cat-wrap.nx-species-guinea-pig:not(.is-walking) .pet-action-small,#nx-cat-wrap.nx-species-chinchilla:not(.is-walking) .pet-action-small,#nx-cat-wrap.nx-species-hedgehog:not(.is-walking) .pet-action-small{transform-origin:56px 75px;animation:nx-sniff 1.8s ease-in-out infinite}',
    '@keyframes nx-tail-wag{from{transform:rotate(-8deg)}to{transform:rotate(10deg)}}@keyframes nx-ear-twitch{0%,72%,100%{transform:rotate(0)}78%{transform:rotate(-7deg)}84%{transform:rotate(5deg)}}@keyframes nx-bird-bob{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(2deg)}}@keyframes nx-fin-flutter{0%,100%{transform:rotate(-2deg) scale(1)}50%{transform:rotate(3deg) scale(1.025)}}@keyframes nx-reptile-shift{0%,100%{transform:translateX(0)}50%{transform:translateX(1.5px)}}@keyframes nx-sniff{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}',
    '@keyframes nx-hop{0%,100%{transform:translateY(2px) scale(1.04,.96)}45%{transform:translateY(-15px) scale(.96,1.06)}70%{transform:translateY(-4px)}}@keyframes nx-fly{0%,100%{transform:translateY(2px) rotate(-5deg)}50%{transform:translateY(-9px) rotate(6deg)}}@keyframes nx-swim{0%,100%{transform:translateX(-3px) rotate(-4deg) scaleX(.96)}50%{transform:translateX(3px) rotate(4deg) scaleX(1.04)}}@keyframes nx-crawl{0%,100%{transform:translateY(1px) rotate(-2deg)}50%{transform:translateY(-1px) rotate(2deg)}}@keyframes nx-run{from{transform:translateY(-2px) rotate(-3deg)}to{transform:translateY(3px) rotate(3deg)}}',
    '@keyframes nx-toss{from{transform:rotate(-3deg) scale(1.015,.99)}to{transform:rotate(3deg) scale(.99,1.015)}}',
    '#nx-cat-wrap.is-lifting .cat-legs,#nx-cat-wrap.is-held .cat-legs{animation:nx-legs-dangle .55s ease-in-out infinite alternate;transform-origin:55px 75px}',
    '#nx-cat-wrap.is-lifting .cat-tail,#nx-cat-wrap.is-held .cat-tail{animation:nx-tail-air .8s ease-in-out infinite alternate}',
    '#nx-cat-wrap.is-lifting .cat-body,#nx-cat-wrap.is-held .cat-body{animation:nx-body-air .8s ease-in-out infinite alternate;transform-origin:55px 68px}',
    '#nx-cat-wrap.is-walking .cat-legs{animation:nx-steps .34s ease-in-out infinite alternate;transform-origin:55px 82px}',
    '#nx-cat-wrap.is-walking .cat-tail{animation:nx-tail-walk .42s ease-in-out infinite alternate}',
    '#nx-cat-wrap.is-sleeping .cat-eyes-open{opacity:0}#nx-cat-wrap.is-sleeping .cat-eyes-sleep{opacity:1}',
    '#nx-cat-wrap.is-petting .cat-eyes-open{opacity:0}#nx-cat-wrap.is-petting .cat-eyes-happy{opacity:1}#nx-cat-wrap.is-petting .cat-heart{opacity:1;animation:nx-heart 1s ease-out both}',
    '#nx-cat-wrap.is-lifting .cat-shadow,#nx-cat-wrap.is-held .cat-shadow{opacity:.45;transform:scale(.78)}',
    '.cat-shadow{transform-origin:55px 100px;transition:transform .3s,opacity .3s}.cat-tail{transform-origin:30px 72px;animation:nx-tail-idle 2.4s ease-in-out infinite}.cat-body{transform-origin:55px 72px;animation:nx-breathe 3s ease-in-out infinite}.cat-blink{transform-origin:center;animation:nx-blink 5.2s infinite}.cat-eyes-sleep,.cat-eyes-happy{opacity:0}.cat-heart{opacity:0;transform-origin:82px 27px}',
    '#nx-cat-bubble{position:absolute;left:50%;bottom:105px;transform:translate(-50%,5px);min-width:145px;max-width:215px;padding:10px 13px;border-radius:14px 14px 14px 4px;background:rgba(255,255,255,.97);border:1px solid #e8e4ff;box-shadow:0 9px 30px rgba(30,28,70,.14);font:600 11px/1.55 Inter,Pretendard,"Noto Sans KR",sans-serif;color:#34334f;opacity:0;visibility:hidden;transition:opacity .2s,transform .2s;pointer-events:none;text-align:center;backdrop-filter:blur(8px)}#nx-cat-wrap.talking #nx-cat-bubble{opacity:1;visibility:visible;transform:translate(-50%,0)}',
    '#nx-cat-hide{position:absolute;right:2px;top:2px;width:21px;height:21px;border:1px solid rgba(255,255,255,.8);border-radius:50%;background:#302d50;color:#fff;font-size:13px;line-height:19px;padding:0;cursor:pointer!important;pointer-events:auto;opacity:0;transition:opacity .2s}#nx-cat-wrap:hover #nx-cat-hide,#nx-cat-wrap.talking #nx-cat-hide{opacity:1}',
    '@keyframes nx-blink{0%,42%,46%,100%{transform:scaleY(1)}44%{transform:scaleY(.08)}}@keyframes nx-breathe{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-1.5px) scale(1.008,1.012)}}@keyframes nx-tail-idle{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(13deg)}}@keyframes nx-tail-walk{from{transform:rotate(-12deg)}to{transform:rotate(15deg)}}@keyframes nx-tail-air{from{transform:rotate(-18deg)}to{transform:rotate(22deg)}}@keyframes nx-tail-sleep{from{transform:rotate(-3deg)}to{transform:rotate(7deg)}}',
    '@keyframes nx-pickup{0%{transform:translateY(0) rotate(0) scale(1)}22%{transform:translateY(4px) rotate(3deg) scale(.94,.92)}55%{transform:translateY(-18px) rotate(-6deg) scale(1.08,1.04)}78%{transform:translateY(-12px) rotate(3deg) scale(1.03)}100%{transform:translateY(-15px) rotate(0) scale(1.045)}}@keyframes nx-held{0%,100%{transform:translateY(-14px) rotate(-2deg) scale(1.04)}50%{transform:translateY(-18px) rotate(2deg) scale(1.045)}}@keyframes nx-land{0%{transform:translateY(-15px) scale(1.04)}48%{transform:translateY(5px) scale(1.1,.88)}72%{transform:translateY(-3px) scale(.97,1.04)}100%{transform:translateY(0) scale(1)}}',
    '@keyframes nx-body-air{from{transform:rotate(-2deg) scale(.98,1.02)}to{transform:rotate(2deg) scale(1.02,.98)}}@keyframes nx-legs-dangle{from{transform:rotate(-3deg) translateY(0)}to{transform:rotate(4deg) translateY(2px)}}@keyframes nx-steps{from{transform:translateY(-1px) rotate(-2deg)}to{transform:translateY(2px) rotate(2deg)}}@keyframes nx-walk-bob{from{transform:translateY(-1px)}to{transform:translateY(2px)}}@keyframes nx-sleep{from{transform:rotate(-2deg) translateY(1px)}to{transform:rotate(2deg) translateY(2px)}}@keyframes nx-purr{0%,100%{transform:translateY(0) rotate(0)}25%{transform:translateY(-2px) rotate(-2deg)}75%{transform:translateY(-2px) rotate(2deg)}}@keyframes nx-heart{0%{transform:translateY(5px) scale(.4);opacity:0}30%{opacity:1}100%{transform:translateY(-15px) scale(1);opacity:0}}',
    '@media(max-width:700px){#nx-cat-wrap{width:92px;height:92px}#nx-cat-character svg{width:92px;height:92px}#nx-cat-bubble{min-width:128px}}',
    '@media(prefers-reduced-motion:reduce){#nx-cat-wrap,#nx-cat-character,#nx-cat-character svg{transition:none!important;animation:none!important}#nx-cat-character *{animation:none!important}#nx-cursor{display:none!important}body,a,button{cursor:auto!important}}'
  ].join("");
  document.head.appendChild(style);

  function initializeCursor() {
    if (!finePointer || reducedMotion) return;
    const cursor = document.createElement("div");
    cursor.id = "nx-cursor";
    cursor.setAttribute("aria-hidden", "true");
    document.body.appendChild(cursor);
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

  function recordPetBond(points) {
    try {
      const key = "nexora-pet-progress";
      let progress = {};
      try { progress = JSON.parse(localStorage.getItem(key) || "{}"); } catch (_) {}
      progress.bond = Math.min(100,Math.max(0,Number(progress.bond)||0) + points);
      progress.interactions = Math.max(0,Number(progress.interactions)||0) + 1;
      localStorage.setItem(key,JSON.stringify(progress));
      window.dispatchEvent(new CustomEvent("nexora-pet-progress-change",{detail:progress}));
    } catch (_) {}
  }

  function initializeCat() {
    if (!petSettings.enabled) return;
    const petSpeed = ({slow:1.45,normal:1,fast:.72})[petSettings.speed] || 1;
    const cat = document.createElement("div");
    cat.id = "nx-cat-wrap";
    const petSize = ({small:88,normal:116,large:142})[petSettings.size] || 116;
    cat.style.setProperty("--nx-pet-size", petSize + "px");
    if (!petSettings.bubble) cat.classList.add("nx-pet-no-bubble");
    const animalGlyphs = {dog:"🐕",rabbit:"🐇",hamster:"🐹","guinea-pig":"🐹",chinchilla:"🐭",ferret:"🦦",squirrel:"🐿️",hedgehog:"🦔",fox:"🦊",raccoon:"🦝","red-panda":"🐼",penguin:"🐧",parrot:"🦜",cockatiel:"🐦",budgie:"🐦",canary:"🐤",owl:"🦉",turtle:"🐢",chameleon:"🦎",gecko:"🦎","bearded-dragon":"🦎",frog:"🐸",axolotl:"🦎",goldfish:"🐠",betta:"🐟",clownfish:"🐠",octopus:"🐙",snail:"🐌","hermit-crab":"🦀"};
    const animalNames = {cat:"고양이",dog:"강아지",rabbit:"토끼",hamster:"햄스터","guinea-pig":"기니피그",chinchilla:"친칠라",ferret:"페럿",squirrel:"다람쥐",hedgehog:"고슴도치",fox:"여우",raccoon:"라쿤","red-panda":"레서판다",penguin:"펭귄",parrot:"앵무새",cockatiel:"왕관앵무",budgie:"잉꼬",canary:"카나리아",owl:"올빼미",turtle:"거북이",chameleon:"카멜레온",gecko:"도마뱀붙이","bearded-dragon":"비어디드래곤",frog:"개구리",axolotl:"아홀로틀",goldfish:"금붕어",betta:"베타",clownfish:"흰동가리",octopus:"문어",snail:"달팽이","hermit-crab":"소라게"};
    const species = petSettings.species || "cat";
    const glyph = animalGlyphs[species];
    const petVisuals = {
      dog:["#c98b52","#f0c99e","floppy","tail","mammal"],rabbit:["#eee4dc","#f4b7c0","long","round","mammal"],
      hamster:["#d9a46e","#fff0d9","round","round","mammal"],"guinea-pig":["#b98767","#f4e6d5","round","round","mammal"],
      chinchilla:["#9da5b0","#e4e8ec","round","round","mammal"],ferret:["#d8c39c","#f3e6ce","round","long","mammal"],
      squirrel:["#b97842","#edc18f","round","tail","mammal"],hedgehog:["#a78a6c","#e9d5bd","spike","round","mammal"],
      fox:["#d77c39","#fff0d8","point","tail","mammal"],raccoon:["#777982","#e2e0dc","round","ring","mammal"],
      "red-panda":["#c87542","#f5d6b2","round","ring","mammal"],penguin:["#39465a","#f7f7f2","round","flipper","bird"],
      parrot:["#35a879","#f4d45e","crest","wing","bird"],cockatiel:["#b8a15d","#f4dc9b","crest","wing","bird"],
      budgie:["#53a9a0","#f2df83","round","wing","bird"],canary:["#e9c94b","#fff0a6","round","wing","bird"],
      owl:["#94735b","#ead6b7","tuft","wing","bird"],turtle:["#559b70","#b7d5a0","round","shell","reptile"],
      chameleon:["#70a85b","#d8e9a8","crest","curl","reptile"],gecko:["#7eae71","#d8e7a5","round","curl","reptile"],
      "bearded-dragon":["#c58b4e","#f0cf91","spike","long","reptile"],frog:["#69b96b","#c8ed9c","round","round","reptile"],
      axolotl:["#e9a6b5","#ffe0e5","gill","tail","aquatic"],goldfish:["#e89a35","#ffd17a","fin","fin","aquatic"],
      betta:["#5579c8","#a9d2ef","fin","fin","aquatic"],clownfish:["#ef8742","#fff0d9","fin","fin","aquatic"],
      octopus:["#b978c9","#eac5ed","round","tentacle","aquatic"],snail:["#b5a06f","#e5d5a9","stalk","shell","reptile"],
      "hermit-crab":["#d98255","#f5c69b","stalk","claw","reptile"]
    };
    function buildAnimalMarkup(id) {
      const v = petVisuals[id] || petVisuals.dog;
      const [coat, light, ears, tail, family] = v;
      let extra = "";
      if (family === "bird") extra = '<path d="M38 66Q17 60 27 42Q43 47 48 62Z" fill="'+light+'" stroke="'+coat+'" stroke-width="3"/><path d="M70 64Q91 59 83 42Q68 48 62 62Z" fill="'+light+'" stroke="'+coat+'" stroke-width="3"/><path d="M51 79L46 91M62 79L67 91" stroke="#d39b45" stroke-width="4" stroke-linecap="round"/><path d="M53 46L61 51L53 55Z" fill="#e7a64d"/>';
      else if (family === "aquatic") extra = '<path d="M30 56Q8 38 10 72Q20 82 31 72Z" fill="'+light+'" stroke="'+coat+'" stroke-width="3"/><path d="M48 35Q56 20 68 35L62 44Z" fill="'+light+'" stroke="'+coat+'" stroke-width="2"/><path d="M47 78Q58 89 69 78" fill="none" stroke="'+light+'" stroke-width="7" stroke-linecap="round"/>';
      else if (family === "reptile") extra = '<path d="M29 66Q12 78 21 88Q31 89 39 76M72 66Q91 77 82 88Q73 89 65 76" fill="none" stroke="'+coat+'" stroke-width="7" stroke-linecap="round"/><path d="M39 67Q56 57 73 67L68 80Q55 87 43 80Z" fill="'+light+'" opacity=".9"/>';
      else extra = '<path d="M34 72Q16 83 23 93M72 72Q91 83 84 93" fill="none" stroke="'+coat+'" stroke-width="8" stroke-linecap="round"/><path d="M38 62Q20 56 25 42Q38 43 45 57M68 62Q86 56 81 42Q68 43 61 57" fill="'+light+'" stroke="'+coat+'" stroke-width="3"/>';
      if (ears === "long") extra += '<path d="M39 39Q20 -1 35 9Q48 21 50 42M64 42Q67 14 81 10Q91 9 77 43" fill="'+coat+'" stroke="'+light+'" stroke-width="3"/>';
      if (ears === "floppy") extra += '<path d="M37 38Q10 22 17 51Q22 67 40 57M69 38Q94 22 88 51Q82 67 66 57" fill="'+coat+'" stroke="'+light+'" stroke-width="3"/>';
      if (ears === "point" || ears === "crest" || ears === "tuft" || ears === "spike") extra += '<path d="M38 42L30 15L51 34M64 34L83 15L75 44" fill="'+coat+'" stroke="'+light+'" stroke-width="3"/>';
      if (ears === "gill") extra += '<path d="M34 49Q15 34 23 24M34 57Q9 53 17 43M78 49Q97 34 89 24M78 57Q103 53 95 43" fill="none" stroke="#e78ca6" stroke-width="5" stroke-linecap="round"/>';
      if (ears === "fin") extra += '<path d="M34 52Q8 33 13 59Q20 76 35 67M76 52Q99 33 96 59Q90 76 75 67" fill="'+light+'" stroke="'+coat+'" stroke-width="3"/>';
      if (tail === "shell") extra += '<ellipse cx="56" cy="67" rx="27" ry="23" fill="'+coat+'" stroke="#397b59" stroke-width="3"/><path d="M56 45V89M31 67H81M39 51L73 83M73 51L39 83" stroke="'+light+'" stroke-width="2"/>';
      if (tail === "ring") extra += '<path d="M76 74Q100 74 91 55Q86 44 78 55" fill="none" stroke="'+coat+'" stroke-width="12" stroke-linecap="round"/><path d="M87 62L94 57" stroke="'+light+'" stroke-width="5"/>';
      if (tail === "curl") extra += '<path d="M76 72Q100 80 94 58Q91 48 82 55" fill="none" stroke="'+coat+'" stroke-width="7" stroke-linecap="round"/>';
      if (tail === "tentacle") extra += '<path d="M39 77Q23 94 16 82M48 79Q43 101 34 99M63 79Q69 101 78 99M73 76Q91 93 99 81" fill="none" stroke="'+coat+'" stroke-width="7" stroke-linecap="round"/>';
      if (tail === "claw") extra += '<path d="M35 73L16 82L25 91L40 80M75 73L94 82L85 91L70 80" fill="'+light+'" stroke="'+coat+'" stroke-width="4"/>';
      if (tail === "fin") extra += '<path d="M72 65Q96 53 94 82Q81 89 69 77Z" fill="'+light+'" stroke="'+coat+'" stroke-width="2"/>';
      if (tail === "flipper") extra += '<path d="M34 64Q9 65 17 86Q30 88 40 75M75 64Q100 65 92 86Q79 88 69 75" fill="'+coat+'" stroke="'+light+'" stroke-width="2"/>';
      if (tail === "spike") extra += '<path d="M35 46L41 33L47 43L55 29L62 43L72 33L77 49" fill="'+light+'" stroke="'+coat+'" stroke-width="2"/>';
      if (tail === "long") extra += '<path d="M75 72Q98 77 91 91" fill="none" stroke="'+coat+'" stroke-width="8" stroke-linecap="round"/>';
      if (tail === "wing") extra += '<path d="M37 60Q20 47 24 72Q29 81 42 75M71 60Q88 47 84 72Q79 81 66 75" fill="'+light+'" stroke="'+coat+'" stroke-width="2"/>';
      if (tail === "round") extra += '<circle cx="82" cy="75" r="9" fill="'+coat+'"/>';
      if (tail === "stalk") extra += '<path d="M42 35Q37 18 31 20M69 35Q74 18 80 20" stroke="'+coat+'" stroke-width="4" fill="none"/><circle cx="31" cy="19" r="5" fill="'+light+'"/><circle cx="80" cy="19" r="5" fill="'+light+'"/>';
      const body = family === "aquatic" ? '<ellipse cx="56" cy="62" rx="29" ry="22" fill="'+coat+'" stroke="#514c62" stroke-width="2"/>' : family === "bird" ? '<ellipse cx="56" cy="66" rx="24" ry="29" fill="'+coat+'" stroke="#514c62" stroke-width="2"/>' : '<ellipse cx="56" cy="68" rx="29" ry="25" fill="'+coat+'" stroke="#514c62" stroke-width="2"/>';
      const eyeShape = family === "aquatic" ? '<circle cx="47" cy="48" r="4" fill="#29283a"/><circle cx="65" cy="48" r="4" fill="#29283a"/>' : family === "bird" ? '<ellipse cx="47" cy="48" rx="3.5" ry="4.5" fill="#29283a"/><ellipse cx="65" cy="48" rx="3.5" ry="4.5" fill="#29283a"/>' : '<ellipse cx="47" cy="48" rx="3.2" ry="4.2" fill="#29283a"/><ellipse cx="65" cy="48" rx="3.2" ry="4.2" fill="#29283a"/>';
      const nose = family === "bird" ? '<path d="M52 53L60 53L56 61Z" fill="#e5a33d"/>' : family === "aquatic" ? '<path d="M53 57Q56 60 59 57" fill="none" stroke="#594b4b" stroke-width="2"/>' : '<path d="M53 56Q56 59 59 56" fill="none" stroke="#594b4b" stroke-width="2" stroke-linecap="round"/>';
      const face = '<ellipse cx="56" cy="48" rx="24" ry="22" fill="'+light+'" stroke="'+coat+'" stroke-width="2"/><g class="pet-eyes-open">'+eyeShape+'<circle cx="48" cy="46" r="1.2" fill="#fff"/><circle cx="66" cy="46" r="1.2" fill="#fff"/></g><g class="pet-eyes-happy" fill="none" stroke="#29283a" stroke-width="2.5" stroke-linecap="round"><path d="M42 49Q47 43 52 49M60 49Q65 43 70 49"/></g>'+nose+'<g class="pet-cheeks"><ellipse cx="36" cy="58" rx="5" ry="2.8" fill="#e99da9" opacity=".65"/><ellipse cx="76" cy="58" rx="5" ry="2.8" fill="#e99da9" opacity=".65"/></g>';
      const actionClass = ["dog","ferret","squirrel","fox","raccoon","red-panda"].includes(id) ? "pet-action-tail" : id === "rabbit" ? "pet-action-ears" : ["parrot","cockatiel","budgie","canary","owl","penguin"].includes(id) ? "pet-action-bird" : ["goldfish","betta","clownfish","axolotl","octopus"].includes(id) ? "pet-action-water" : ["turtle","chameleon","gecko","bearded-dragon","frog","snail","hermit-crab"].includes(id) ? "pet-action-reptile" : "pet-action-small";
      return '<svg viewBox="0 0 112 112" role="img" aria-label="'+(animalNames[id]||"동물")+' 캐릭터"><ellipse cx="56" cy="101" rx="27" ry="5" fill="#24213f" opacity=".13"/><g class="pet-special-motion '+actionClass+'">'+extra+'</g>'+body+face+'</svg>';
    }
    const movementType = ["rabbit","frog"].includes(species) ? "hop" : ["penguin","parrot","cockatiel","budgie","canary","owl"].includes(species) ? "fly" : ["goldfish","betta","clownfish","axolotl","octopus"].includes(species) ? "swim" : ["turtle","snail","hermit-crab","chameleon","gecko","bearded-dragon"].includes(species) ? "crawl" : "run";
    const petBehavior = (() => {
      const groups = {
        energetic:["dog","rabbit","squirrel","parrot","budgie","frog"],
        curious:["ferret","fox","raccoon","red-panda","chameleon","gecko","octopus","hermit-crab"],
        calm:["turtle","snail","owl","penguin","goldfish","axolotl"],
        social:["guinea-pig","cockatiel","canary","clownfish"],
        shy:["hamster","chinchilla","hedgehog","bearded-dragon","betta"]
      };
      const selectedPersonality = ["energetic","curious","calm","social","shy"].includes(petSettings.personality) ? petSettings.personality : null;
      const type = selectedPersonality || Object.keys(groups).find(key => groups[key].includes(species)) || "calm";
      const profiles = {
        energetic:{pauseMin:11000,pauseMax:19000,sleepAfter:19000,travel:.82,messages:["움직이고 싶어요!","저쪽도 살펴볼까요?","잠깐 놀다 올게요."]},
        curious:{pauseMin:14000,pauseMax:23000,sleepAfter:22000,travel:1,messages:["주변에 재미있는 게 있네요.","여기는 어떤 곳일까요?","천천히 둘러보는 중이에요."]},
        calm:{pauseMin:25000,pauseMax:39000,sleepAfter:12000,travel:1.18,messages:["조금 쉬고 있을게요.","서두르지 않아도 괜찮아요.","조용한 곳이 좋네요."]},
        social:{pauseMin:13000,pauseMax:21000,sleepAfter:20000,travel:.94,messages:["같이 있어요!","여기 있는 게 좋아요.","관심 가져줘서 고마워요."]},
        shy:{pauseMin:23000,pauseMax:36000,sleepAfter:15000,travel:1.12,messages:["살짝 둘러보고 올게요.","조금 낯설지만 괜찮아요.","조용히 쉬고 있을게요."]}
      };
      return profiles[type];
    })();
    const frequencyFactor = ({low:1.65,normal:1,high:.58})[petSettings.frequency] || 1;
    const nextRoamDelay = () => (petBehavior.pauseMin + Math.random() * (petBehavior.pauseMax - petBehavior.pauseMin)) * frequencyFactor;
    cat.classList.add("nx-species-" + species, "nx-move-" + movementType);
    cat.innerHTML =
      '<div id="nx-cat-name" aria-hidden="true"></div>' +
      '<div id="nx-cat-bubble" role="status">꾹 누른 뒤 끌어 올려 보세요.</div>' +
      '<div id="nx-cat-character" aria-hidden="true">' + (species !== "cat" ? buildAnimalMarkup(species) : '<svg viewBox="0 0 112 112" role="img" aria-label="회색 고양이">' +
      '<defs><linearGradient id="nx-fur" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2d9d1"/><stop offset=".55" stop-color="#b9aea6"/><stop offset="1" stop-color="#918780"/></linearGradient><linearGradient id="nx-face" x1="0" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#f1e9e0"/><stop offset="1" stop-color="#c9beb5"/></linearGradient><linearGradient id="nx-belly" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff8ee"/><stop offset="1" stop-color="#e8dcd0"/></linearGradient><filter id="nx-soft"><feGaussianBlur stdDeviation="1.8"/></filter></defs>' +
      '<ellipse class="cat-shadow" cx="56" cy="101" rx="28" ry="5" fill="#24213f" opacity=".16" filter="url(#nx-soft)"/>' +
      '<path class="cat-tail" d="M34 78C17 84 11 72 16 61C20 52 31 53 31 61C31 66 25 68 23 63" fill="none" stroke="#9c9189" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M34 78C17 84 11 72 16 61C20 52 31 53 31 61" fill="none" stroke="#d0c5bc" stroke-width="3" stroke-linecap="round" opacity=".45"/>' +
      '<g class="cat-body"><path d="M29 69C29 54 39 45 55 45C73 45 83 57 83 74L79 91Q77 97 69 97H39Q31 96 29 87Z" fill="url(#nx-fur)" stroke="#887e77" stroke-width="1.5"/>' +
      '<path d="M40 68C43 60 66 58 73 70L75 91Q72 96 65 96H44Q38 92 40 68Z" fill="url(#nx-belly)" opacity=".96"/><path d="M35 81Q56 88 78 80" fill="none" stroke="#a79b93" stroke-width="1.4" opacity=".45"/>' +
      '<g class="cat-legs"><path d="M37 82Q32 91 36 97Q39 100 49 98Q53 96 48 90L47 81Z" fill="#cfc4bb" stroke="#8c817a" stroke-width="1.3"/><path d="M63 81L62 92Q59 98 68 99H77Q82 97 77 91L75 80Z" fill="#cfc4bb" stroke="#8c817a" stroke-width="1.3"/><path d="M37 95Q42 97 49 95M66 96Q72 98 78 95" fill="none" stroke="#a99c93" stroke-width="1.2" stroke-linecap="round"/></g>' +
      '<path d="M34 40L29 12Q29 7 34 11L51 27Q57 25 63 27L79 11Q84 8 84 14L80 43" fill="url(#nx-fur)" stroke="#887e77" stroke-width="1.8" stroke-linejoin="round"/><path d="M35 29L33 17L46 29Q40 29 35 29ZM76 29L81 17L80 31Q78 29 76 29Z" fill="#d9939c"/><path d="M36 17L38 27M78 17L77 27" stroke="#f5e8df" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>' +
      '<path d="M30 48C31 34 42 28 56 28C71 28 82 37 82 51C82 66 72 75 56 75C40 75 29 64 30 48Z" fill="url(#nx-face)" stroke="#887e77" stroke-width="1.6"/><path d="M32 43Q39 35 48 37M64 37Q74 34 80 44" fill="none" stroke="#a69a91" stroke-width="3.2" stroke-linecap="round"/>' +
      '<g class="cat-blink cat-eyes-open"><ellipse cx="44" cy="49" rx="3.7" ry="5" fill="#343044"/><ellipse cx="68" cy="49" rx="3.7" ry="5" fill="#343044"/><ellipse cx="45" cy="47" rx="1.2" ry="1.5" fill="#fff"/><ellipse cx="69" cy="47" rx="1.2" ry="1.5" fill="#fff"/></g>' +
      '<g class="cat-eyes-sleep" fill="none" stroke="#62575b" stroke-width="2" stroke-linecap="round"><path d="M39 50Q44 54 49 50M63 50Q68 54 73 50"/></g><g class="cat-eyes-happy" fill="none" stroke="#62575b" stroke-width="2" stroke-linecap="round"><path d="M39 50Q44 44 49 50M63 50Q68 44 73 50"/></g>' +
      '<ellipse cx="35" cy="58" rx="5" ry="2.8" fill="#e9a9aa" opacity=".48"/><ellipse cx="77" cy="58" rx="5" ry="2.8" fill="#e9a9aa" opacity=".48"/><path d="M52 57Q56 53 60 57Q58 62 56 62Q53 61 52 57Z" fill="#c77e87"/><path d="M56 62Q52 67 48 64M56 62Q60 67 64 64" fill="none" stroke="#6e5d60" stroke-width="1.5" stroke-linecap="round"/>' +
      '<path d="M42 59L25 56M42 63L25 65M70 59L87 56M70 63L87 65" fill="none" stroke="#8f847d" stroke-width="1.15" stroke-linecap="round"/><path d="M31 74Q55 82 81 73" fill="none" stroke="#6558e8" stroke-width="5" stroke-linecap="round"/><path d="M52 77L56 84L61 77" fill="#f2cc76" stroke="#d5a94e" stroke-width="1"/><circle class="cat-heart" cx="84" cy="26" r="5" fill="#ef8caa"/></g></svg>') + '</div>' +
      '<button id="nx-cat-button" type="button" aria-label="' + (animalNames[species] || "고양이") + '을(를) 길게 눌러 이동하기" title="길게 누른 뒤 끌어 이동하세요"></button>' +
      '<button id="nx-cat-hide" type="button" aria-label="고양이 숨기기" title="고양이 숨기기">×</button>';
    document.body.appendChild(cat);

    const nameTag = cat.querySelector("#nx-cat-name");
    nameTag.textContent = petSettings.name || "친구";
    const button = cat.querySelector("#nx-cat-button");
    const hide = cat.querySelector("#nx-cat-hide");
    const bubble = cat.querySelector("#nx-cat-bubble");
    const character = cat.querySelector("#nx-cat-character");
    const messages = petBehavior.messages;
    let x = Math.min(innerWidth - 66, Math.max(66, innerWidth * .76));
    let y = Math.min(innerHeight - 66, Math.max(66, innerHeight * .78));
    let dragging = false, moved = false, lifted = false, pettingGesture = false, petCandidate = false, pointerId = null;
    let offsetX = 0, offsetY = 0, startX = 0, startY = 0, startLocalX = 0, startLocalY = 0;
    let holdTimer = 0, liftTimer = 0, dropTimer = 0, roamTimer = 0, messageTimer = 0, sleepTimer = 0;
    let lastX = x;
    let previousPointerX = 0, previousPointerY = 0, previousPointerTime = 0, pointerStartTime = 0;
    let velocityX = 0, velocityY = 0, inertiaFrame = 0;

    function place(nx, ny) {
      const half = cat.offsetWidth / 2;
      x = Math.max(half, Math.min(innerWidth - half, nx));
      y = Math.max(half, Math.min(innerHeight - half, ny));
      cat.style.left = x + "px";
      cat.style.top = y + "px";
      if (Math.abs(x - lastX) > 1) character.style.transform = "scaleX(" + (x >= lastX ? 1 : -1) + ")";
      lastX = x;
    }
    function say(message) {
      if (!petSettings.bubble) return;
      bubble.textContent = message || messages[Math.floor(Math.random() * messages.length)];
      cat.classList.add("talking");
      clearTimeout(messageTimer);
      messageTimer = setTimeout(() => cat.classList.remove("talking"), 2500);
    }
    function throwGlide() {
      cancelAnimationFrame(inertiaFrame);
      let vx = Math.max(-0.55, Math.min(0.55, velocityX)) * 12;
      let vy = Math.max(-0.55, Math.min(0.55, velocityY)) * 12;
      if (Math.hypot(vx, vy) < 3.2) {
        scheduleRoam(nextRoamDelay());
        return;
      }
      cat.classList.add("is-tossed");
      cat.style.transition = "none";
      const half = cat.offsetWidth / 2;
      const step = () => {
        x += vx;
        y += vy;
        const minX = half, maxX = innerWidth - half;
        const minY = half, maxY = innerHeight - half;
        if (x < minX) { x = minX; vx = Math.abs(vx) * .48; }
        if (x > maxX) { x = maxX; vx = -Math.abs(vx) * .48; }
        if (y < minY) { y = minY; vy = Math.abs(vy) * .42; }
        if (y > maxY) { y = maxY; vy = -Math.abs(vy) * .38; }
        place(x, y);
        vx *= .94;
        vy = vy * .94 + .12;
        if (Math.hypot(vx, vy) > .65 && cat.isConnected) {
          inertiaFrame = requestAnimationFrame(step);
        } else {
          cat.classList.remove("is-tossed");
          scheduleRoam(nextRoamDelay());
        }
      };
      inertiaFrame = requestAnimationFrame(step);
    }

    function scheduleRoam(delay) {
      clearTimeout(roamTimer);
      clearTimeout(sleepTimer);
      if (reducedMotion || !petSettings.roam || dragging || !cat.isConnected) return;
      roamTimer = setTimeout(() => {
        if (dragging || !cat.isConnected) return;
        cat.classList.remove("is-sleeping");
        cat.classList.add("is-walking");
        const travelFactor = movementType === "crawl" ? 1.8 : movementType === "fly" ? .85 : movementType === "swim" ? 1.35 : movementType === "hop" ? 1.15 : 1;
        const travelMs = 3300 * petSpeed * travelFactor * petBehavior.travel;
        const yMin = movementType === "fly" ? .2 : movementType === "swim" ? .34 : movementType === "crawl" ? .76 : .62;
        const yMax = movementType === "fly" ? .68 : movementType === "swim" ? .76 : movementType === "crawl" ? .88 : .85;
        cat.style.transition = "left " + (travelMs / 1000) + "s cubic-bezier(.22,.65,.25,1),top " + (travelMs / 1000) + "s cubic-bezier(.22,.65,.25,1)";
        place(70 + Math.random() * Math.max(1, innerWidth - 140), Math.max(90, Math.min(innerHeight - 85, innerHeight * (yMin + Math.random() * (yMax-yMin)))));
        setTimeout(() => { if (!dragging && cat.isConnected) cat.classList.remove("is-walking"); }, travelMs + 100);
        sleepTimer = setTimeout(() => { if (!dragging && cat.isConnected) cat.classList.add("is-sleeping"); }, petBehavior.sleepAfter);
        scheduleRoam(nextRoamDelay());
      }, delay);
    }

    button.addEventListener("pointerdown", event => {
      if (event.button !== 0 && event.pointerType === "mouse") return;
      clearTimeout(holdTimer); clearTimeout(liftTimer); clearTimeout(dropTimer); clearTimeout(roamTimer);
      dragging = true; moved = false; lifted = false; pointerId = event.pointerId;
      const rect = cat.getBoundingClientRect();
      offsetX = event.clientX - (rect.left + rect.width / 2);
      offsetY = event.clientY - (rect.top + rect.height / 2);
      startX = event.clientX; startY = event.clientY;
      startLocalX = event.clientX - rect.left; startLocalY = event.clientY - rect.top;
      petCandidate = startLocalY > rect.height * .43 && startLocalY < rect.height * .73 && startLocalX > rect.width * .2 && startLocalX < rect.width * .8;
      pettingGesture = false;
      previousPointerX = event.clientX; previousPointerY = event.clientY; previousPointerTime = performance.now(); pointerStartTime = previousPointerTime;
      velocityX = 0; velocityY = 0;
      cancelAnimationFrame(inertiaFrame);
      cat.classList.remove("is-tossed");
      cat.classList.remove("is-sleeping","is-walking","is-dropping","is-petting","is-held","is-lifting");
      cat.classList.add("is-dragging");
      cat.style.transition = "none";
      holdTimer = setTimeout(() => {
        if (!dragging) return;
        lifted = true;
        cat.classList.add("is-lifting");
        liftTimer = setTimeout(() => {
          if (dragging && lifted) { cat.classList.remove("is-lifting"); cat.classList.add("is-held"); }
        }, 480);
      }, 380);
      button.setPointerCapture(pointerId);
      event.preventDefault();
    });
    button.addEventListener("pointermove", event => {
      if (!dragging || event.pointerId !== pointerId) return;
      const now = performance.now();
      const elapsed = Math.max(1, now - previousPointerTime);
      velocityX = (event.clientX - previousPointerX) / elapsed;
      velocityY = (event.clientY - previousPointerY) / elapsed;
      previousPointerX = event.clientX; previousPointerY = event.clientY; previousPointerTime = now;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      const travel = Math.hypot(dx, dy);
      if (petCandidate && !pettingGesture && performance.now() - pointerStartTime < 380 && Math.abs(dx) > 17 && Math.abs(dy) < 20 && Math.abs(dx) < 92) {
        pettingGesture = true;
        clearTimeout(holdTimer);
        cat.classList.add("is-petting");
      }
      if (travel > 5 && !pettingGesture) {
        moved = true;
        if (!lifted) {
          lifted = true; clearTimeout(holdTimer);
          cat.classList.add("is-lifting");
          liftTimer = setTimeout(() => {
            if (dragging && lifted) { cat.classList.remove("is-lifting"); cat.classList.add("is-held"); }
          }, 480);
        }
      }
      if (moved) place(event.clientX - offsetX, event.clientY - offsetY);
    });
    function release(event) {
      if (!dragging || (event && event.pointerId !== pointerId)) return;
      dragging = false; clearTimeout(holdTimer); clearTimeout(liftTimer);
      cat.classList.remove("is-dragging","is-lifting","is-held");
      if (pettingGesture) {
        cat.classList.remove("is-petting");
        cat.classList.add("is-petting");
        clearTimeout(dropTimer);
        dropTimer = setTimeout(() => cat.classList.remove("is-petting"), 1050);
        say("쓰담쓰담… 기분이 좋아요.");
        recordPetBond(2);
        petCandidate = false;
        pettingGesture = false;
        pointerId = null;
        scheduleRoam(nextRoamDelay());
        return;
      }
      if (lifted) {
        cat.classList.add("is-dropping");
        cat.style.transition = "left .2s ease-out,top .2s ease-out";
        clearTimeout(dropTimer);
        dropTimer = setTimeout(() => cat.classList.remove("is-dropping"), 470);
      } else if (!moved) {
        cat.classList.add("is-petting");
        setTimeout(() => cat.classList.remove("is-petting"), 950);
        say("기분이 좋아요.");
        recordPetBond(1);
      }
      pointerId = null;
      if (moved) {
        say("새로운 자리가 마음에 들어요.");
        throwGlide();
      } else {
        scheduleRoam(nextRoamDelay());
      }
    }
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("click", event => {
      if (moved) { event.preventDefault(); event.stopPropagation(); moved = false; }
    });
    hide.addEventListener("click", () => {
      clearTimeout(roamTimer); clearTimeout(holdTimer); clearTimeout(liftTimer); clearTimeout(dropTimer); cancelAnimationFrame(inertiaFrame);
      clearTimeout(messageTimer); clearTimeout(sleepTimer); cat.remove();
    });
    window.addEventListener("resize", () => place(x, y));
    place(x, y);
    scheduleRoam(nextRoamDelay());
  }

  window.addEventListener("nexora-pet-action", event => {
    const pet = document.getElementById("nx-cat-wrap");
    if (!pet) return;
    const bubble = pet.querySelector("#nx-cat-bubble");
    const action = event.detail && event.detail.action;
    const name = (event.detail && event.detail.name) || petSettings.name || "친구";
    const messages = {
      pet:name + "이(가) 쓰다듬어 주셔서 좋아해요.",
      praise:name + "이(가) 칭찬을 듣고 기분이 좋아졌어요.",
      play:name + "이(가) 신나게 놀았어요!"
    };
    if (bubble && petSettings.bubble) {
      bubble.textContent = messages[action] || name + "이(가) 반응하고 있어요.";
      pet.classList.add("talking");
    }
    pet.classList.add("is-petting");
    setTimeout(() => pet.classList.remove("is-petting","talking"),1100);
  });

  window.addEventListener("nexora-pet-settings-change", event => {
    petSettings = { ...defaultPetSettings, ...(event.detail || {}) };
    const currentPet = document.getElementById("nx-cat-wrap");
    if (currentPet) currentPet.remove();
    const currentPage = (window.location.pathname.split("/").pop() || "concept-a.html").toLowerCase();
    if (!new Set(["privacy.html","terms.html","legal.html"]).has(currentPage)) initializeCat();
  });
  initializeCursor();
  const pageName = (window.location.pathname.split("/").pop() || "concept-a.html").toLowerCase();
  const quietPages = new Set(["privacy.html", "terms.html", "legal.html"]);
  if (!quietPages.has(pageName)) initializeCat();
})();