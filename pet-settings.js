(() => {
  const KEY = "nexora-pet-settings";
  const defaults = { enabled:true, roam:true, speed:"normal", size:"normal", bubble:true, species:"cat", personality:"auto", frequency:"normal" };
  const ids = { enabled:"pet-enabled", roam:"pet-roam", bubble:"pet-bubble", speed:"pet-speed", size:"pet-size", species:"pet-species", personality:"pet-personality", frequency:"pet-frequency" };
  let settings = { ...defaults };
  try { settings = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch (_) {}
  const $ = id => document.getElementById(id);
  function readControls() {
    return {
      enabled:$("pet-enabled").checked,
      roam:$("pet-roam").checked,
      bubble:$("pet-bubble").checked,
      speed:$("pet-speed").value,
      size:$("pet-size").value,
      species:$("pet-species").value,
      personality:$("pet-personality").value,
      frequency:$("pet-frequency").value
    };
  }
  function render() {
    const sizeNames = {small:"작게",normal:"보통",large:"크게"};
    const animals = {cat:["🐈","고양이"],dog:["🐕","강아지"],rabbit:["🐇","토끼"],hamster:["🐹","햄스터"],"guinea-pig":["🐹","기니피그"],chinchilla:["🐭","친칠라"],ferret:["🦦","페럿"],squirrel:["🐿️","다람쥐"],hedgehog:["🦔","고슴도치"],fox:["🦊","여우"],raccoon:["🦝","라쿤"],"red-panda":["🐼","레서판다"],penguin:["🐧","펭귄"],parrot:["🦜","앵무새"],cockatiel:["🐦","왕관앵무"],budgie:["🐦","잉꼬"],canary:["🐤","카나리아"],owl:["🦉","올빼미"],turtle:["🐢","거북이"],chameleon:["🦎","카멜레온"],gecko:["🦎","도마뱀붙이"],"bearded-dragon":["🦎","비어디드래곤"],frog:["🐸","개구리"],axolotl:["🦎","아홀로틀"],goldfish:["🐠","금붕어"],betta:["🐟","베타"],clownfish:["🐠","흰동가리"],octopus:["🐙","문어"],snail:["🐌","달팽이"],"hermit-crab":["🦀","소라게"]};
    const animal = animals[settings.species] || animals.cat;
    $("pet-preview-cat").textContent = animal[0];
    $("pet-preview-cat").setAttribute("aria-label", animal[1]);
    const speedNames = {slow:"느리게",normal:"보통",fast:"빠르게"};
    const personalityNames = {auto:"동물별 기본",energetic:"활발함",curious:"호기심 많음",calm:"차분함",social:"사교적",shy:"소심함"};
    const frequencyNames = {low:"낮음",normal:"보통",high:"높음"};
    $("pet-preview-cat").style.fontSize = ({small:"68px",normal:"90px",large:"112px"})[settings.size];
    $("pet-preview-cat").style.opacity = settings.enabled ? "1" : ".25";
    $("pet-preview-label").textContent = settings.enabled
      ? animal[1] + " · " + sizeNames[settings.size] + " 크기 · " + personalityNames[settings.personality] + " · 행동 빈도 " + frequencyNames[settings.frequency] + " · " + (settings.roam ? "자동 이동 " + speedNames[settings.speed] : "제자리 유지")
      : "펫 숨김 상태";
    $("pet-status").textContent = settings.enabled
      ? "펫이 표시됩니다. " + (settings.roam ? "자동 이동이 켜져 있습니다." : "자동 이동이 꺼져 있습니다.")
      : "펫 표시가 꺼져 있습니다. 언제든 다시 켤 수 있습니다.";
  }
  function apply() {
    settings = readControls();
    try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (_) {}
    window.dispatchEvent(new CustomEvent("nexora-pet-settings-change", { detail:settings }));
    render();
  }
  Object.entries(ids).forEach(([key,id]) => {
    const el = $(id);
    el.checked = typeof defaults[key] === "boolean" ? settings[key] : undefined;
    if (el.type === "checkbox") el.checked = Boolean(settings[key]);
    else el.value = settings[key];
    el.addEventListener("change", apply);
  });
  $("pet-reset").addEventListener("click", () => {
    settings = { ...defaults };
    Object.entries(ids).forEach(([key,id]) => {
      const el = $(id);
      if (el.type === "checkbox") el.checked = settings[key];
      else el.value = settings[key];
    });
    apply();
  });
  $("pet-hide-now").addEventListener("click", () => {
    settings = { ...readControls(), enabled:false };
    $("pet-enabled").checked = false;
    apply();
  });
  render();
})();