(() => {
  const KEY = "nexora-pet-settings";
  const PROGRESS_KEY = "nexora-pet-progress";
  const defaults = {
    enabled:true, roam:true, speed:"normal", size:"normal", bubble:true,
    species:"cat", personality:"auto", frequency:"normal", name:"친구"
  };
  const ids = {
    enabled:"pet-enabled", roam:"pet-roam", bubble:"pet-bubble", speed:"pet-speed",
    size:"pet-size", species:"pet-species", personality:"pet-personality",
    frequency:"pet-frequency", name:"pet-name"
  };
  const animals = {
    cat:["🐈","고양이"],dog:["🐕","강아지"],rabbit:["🐇","토끼"],hamster:["🐹","햄스터"],
    "guinea-pig":["🐹","기니피그"],chinchilla:["🐭","친칠라"],ferret:["🦦","페럿"],
    squirrel:["🐿️","다람쥐"],hedgehog:["🦔","고슴도치"],fox:["🦊","여우"],
    raccoon:["🦝","라쿤"],"red-panda":["🐼","레서판다"],penguin:["🐧","펭귄"],
    parrot:["🦜","앵무새"],cockatiel:["🐦","왕관앵무"],budgie:["🐦","잉꼬"],
    canary:["🐤","카나리아"],owl:["🦉","올빼미"],turtle:["🐢","거북이"],
    chameleon:["🦎","카멜레온"],gecko:["🦎","도마뱀붙이"],
    "bearded-dragon":["🦎","비어디드래곤"],frog:["🐸","개구리"],axolotl:["🦎","아홀로틀"],
    goldfish:["🐠","금붕어"],betta:["🐟","베타"],clownfish:["🐠","흰동가리"],
    octopus:["🐙","문어"],snail:["🐌","달팽이"],"hermit-crab":["🦀","소라게"]
  };
  const $ = id => document.getElementById(id);
  function readJSON(key,fallback) {
    try { return { ...fallback, ...JSON.parse(localStorage.getItem(key) || "{}") }; }
    catch (_) { return { ...fallback }; }
  }
  const valid = (value,choices,fallback) => choices.includes(value) ? value : fallback;
  function normalize(value) {
    return {
      enabled:Boolean(value.enabled),roam:Boolean(value.roam),bubble:Boolean(value.bubble),
      speed:valid(value.speed,["slow","normal","fast"],"normal"),
      size:valid(value.size,["small","normal","large"],"normal"),
      species:animals[value.species] ? value.species : "cat",
      personality:valid(value.personality,["auto","energetic","curious","calm","social","shy"],"auto"),
      frequency:valid(value.frequency,["low","normal","high"],"normal"),
      name:String(value.name || "친구").trim().slice(0,12) || "친구"
    };
  }
  let settings = normalize(readJSON(KEY,defaults));
  let progress = readJSON(PROGRESS_KEY,{bond:0,interactions:0});
  progress.bond = Math.max(0,Math.min(100,Number(progress.bond)||0));
  progress.interactions = Math.max(0,Number(progress.interactions)||0);
  function readControls() {
    return normalize({
      enabled:$("pet-enabled").checked,roam:$("pet-roam").checked,
      bubble:$("pet-bubble").checked,speed:$("pet-speed").value,
      size:$("pet-size").value,species:$("pet-species").value,
      personality:$("pet-personality").value,frequency:$("pet-frequency").value,
      name:$("pet-name").value
    });
  }
  function writeControls() {
    Object.entries(ids).forEach(([key,id]) => {
      const el = $(id);
      if (!el) return;
      if (el.type === "checkbox") el.checked = settings[key];
      else el.value = settings[key];
    });
  }
  function renderProgress() {
    $("pet-level").textContent = "레벨 " + (Math.min(6,Math.floor(progress.bond/20)+1));
    $("pet-bond-fill").style.width = progress.bond + "%";
    $("pet-bond-value").textContent = progress.bond + " / 100";
    $("pet-interactions").textContent = "상호작용 " + progress.interactions + "회";
  }
  function render() {
    const animal = animals[settings.species] || animals.cat;
    const sizeNames = {small:"작게",normal:"보통",large:"크게"};
    const speedNames = {slow:"느리게",normal:"보통",fast:"빠르게"};
    const personalityNames = {auto:"동물별 기본",energetic:"활발함",curious:"호기심 많음",calm:"차분함",social:"사교적",shy:"소심함"};
    const frequencyNames = {low:"낮음",normal:"보통",high:"높음"};
    $("pet-preview-cat").textContent = animal[0];
    $("pet-preview-cat").setAttribute("aria-label",animal[1]);
    $("pet-preview-cat").style.fontSize = ({small:"68px",normal:"90px",large:"112px"})[settings.size];
    $("pet-preview-cat").style.opacity = settings.enabled ? "1" : ".25";
    $("pet-preview-label").textContent = settings.enabled
      ? settings.name + " · " + animal[1] + " · " + sizeNames[settings.size] + " · " +
        personalityNames[settings.personality] + " · 행동 빈도 " + frequencyNames[settings.frequency] +
        " · " + (settings.roam ? "자동 이동 " + speedNames[settings.speed] : "제자리 유지")
      : settings.name + " · 펫 숨김 상태";
    $("pet-status").textContent = settings.enabled
      ? settings.name + "이(가) 표시됩니다. " + (settings.roam ? "자동 이동이 켜져 있습니다." : "자동 이동이 꺼져 있습니다.")
      : "펫 표시가 꺼져 있습니다. 설정에서 다시 켤 수 있습니다.";
    renderProgress();
  }
  function saveSettings() {
    settings = readControls();
    try { localStorage.setItem(KEY,JSON.stringify(settings)); } catch (_) {}
    window.dispatchEvent(new CustomEvent("nexora-pet-settings-change",{detail:settings}));
    render();
  }
  function saveProgress() {
    try { localStorage.setItem(PROGRESS_KEY,JSON.stringify(progress)); } catch (_) {}
    window.dispatchEvent(new CustomEvent("nexora-pet-progress-change",{detail:progress}));
    renderProgress();
  }
  Object.values(ids).forEach(id => {
    const el = $(id);
    if (!el) return;
    el.addEventListener("change",saveSettings);
    if (el.type === "text") el.addEventListener("input",() => {
      settings.name = el.value.slice(0,12) || "친구";
      $("pet-preview-label").textContent = settings.name + " · " + (animals[settings.species] || animals.cat)[1];
    });
  });
  $("pet-reset").addEventListener("click",() => {
    settings = { ...defaults };
    writeControls();
    saveSettings();
  });
  $("pet-hide-now").addEventListener("click",() => {
    $("pet-enabled").checked = false;
    saveSettings();
  });
  document.querySelectorAll("[data-pet-action]").forEach(button => {
    button.addEventListener("click",() => {
      const action = button.dataset.petAction;
      const reward = {pet:2,praise:1,play:3}[action] || 0;
      progress.bond = Math.min(100,progress.bond + reward);
      progress.interactions += 1;
      saveProgress();
      window.dispatchEvent(new CustomEvent("nexora-pet-action",{detail:{action,name:settings.name}}));
      $("pet-status").textContent = settings.name + "와(과) 상호작용했습니다. 친밀도 +" + reward + ".";
    });
  });
  window.addEventListener("nexora-pet-progress-change",event => {
    if (!event.detail) return;
    progress = { ...progress,...event.detail };
    renderProgress();
  });
  writeControls();
  render();
})();