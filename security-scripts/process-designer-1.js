
(() => {
  const STORAGE_KEY = "nexora-process-designer-v1";
  const LIMIT_HOURS = 4;
  const board = document.getElementById("board");
  const editor = document.getElementById("editor");
  let steps = [];
  let selectedId = null;
  let nextId = 1;
  const sample = [
    {name:"고객 요청 접수",owner:"영업팀",hours:1,category:"접수",note:"요청 내용과 납기 확인"},
    {name:"요구사항 검토",owner:"기획팀",hours:2,category:"검토",note:"범위와 우선순위 정의"},
    {name:"작업 계획 수립",owner:"운영팀",hours:5,category:"계획",note:"인력·설비·일정 배정"},
    {name:"실행 및 처리",owner:"실행 부서",hours:3,category:"실행",note:"작업 표준에 따라 처리"},
    {name:"품질 확인",owner:"품질팀",hours:2,category:"검수",note:"결과 검증 후 완료 처리"}
  ];
  const allowedCategories = ["일반","접수","검토","승인","계획","실행","검수","완료","대기"];
  const makeStep = data => ({id:nextId++,name:String(data.name??"새 업무 단계").slice(0,60),owner:String(data.owner??"").slice(0,50),hours:Math.min(10000,Math.max(0,Number(data.hours)||0)),category:allowedCategories.includes(data.category)?data.category:"일반",note:String(data.note??"").slice(0,500)});
  const esc = value => String(value??"").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const totalHours = () => steps.reduce((sum,s)=>sum+s.hours,0);
  function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify({name:document.getElementById("processName").textContent,steps}));}catch(e){}}
  function render(){
    board.innerHTML = "";
    document.getElementById("stepCount").textContent = steps.length+"개 단계";
    if(!steps.length){board.innerHTML='<div class="empty">아직 등록된 단계가 없습니다.<br>‘단계 추가’ 또는 ‘예시 불러오기’를 선택하세요.</div>';}
    steps.forEach((step,index)=>{
      const wrap=document.createElement("div");wrap.className="step-wrap";
      const card=document.createElement("button");card.type="button";card.className="step-card"+(selectedId===step.id?" selected":"")+(step.hours>LIMIT_HOURS?" bottleneck":"");
      card.setAttribute("aria-label",step.name+" 단계 선택");
      card.innerHTML='<div class="step-top"><span class="step-index">STEP '+String(index+1).padStart(2,"0")+'</span><span class="step-tag">'+(step.hours>LIMIT_HOURS?"시간 주의":esc(step.category))+'</span></div><h3>'+esc(step.name)+'</h3><div class="step-meta">'+esc(step.owner||"담당자 미지정")+'<br>예상 '+step.hours+'시간</div>';
      card.addEventListener("click",()=>{selectedId=step.id;render();});
      wrap.appendChild(card);board.appendChild(wrap);
      if(index<steps.length-1){const arrow=document.createElement("div");arrow.className="connector";arrow.setAttribute("aria-hidden","true");arrow.textContent="→";board.appendChild(arrow);}
    });
    document.getElementById("metricSteps").textContent=steps.length;
    document.getElementById("metricTime").textContent=totalHours()+"시간";
    const bottlenecks=steps.filter(s=>s.hours>LIMIT_HOURS);
    document.getElementById("metricBottlenecks").textContent=bottlenecks.length;
    const analysis=document.getElementById("analysisList");
    if(!steps.length){analysis.innerHTML="<li>단계를 추가하면 입력한 값을 기준으로 점검 결과가 표시됩니다.</li>";}
    else{
      const items=[];
      items.push("<li>등록된 "+steps.length+"개 단계의 입력 소요 시간 합계는 <strong>"+totalHours()+"시간</strong>입니다.</li>");
      if(bottlenecks.length){bottlenecks.forEach(s=>items.push('<li class="warn">‘'+esc(s.name)+'’ 단계가 '+s.hours+'시간으로 주의 기준('+LIMIT_HOURS+'시간)을 초과합니다. 세부 작업 분리 또는 자원 배분을 검토하십시오.</li>'));}
      else items.push('<li class="good">입력된 단계 중 주의 기준('+LIMIT_HOURS+'시간)을 초과한 단계는 없습니다.</li>');
      if(steps.some(s=>!s.owner.trim()))items.push('<li class="warn">담당자가 지정되지 않은 단계가 있습니다. 책임 주체를 명확히 하십시오.</li>');
      if(steps.length===1)items.push('<li>현재 단계가 1개뿐입니다. 선행·후행 업무가 있는지 확인하십시오.</li>');
      analysis.innerHTML=items.join("");
    }
    renderEditor();save();
  }
  function renderEditor(){
    const s=steps.find(x=>x.id===selectedId);
    if(!s){editor.className="side-empty";editor.textContent="흐름도에서 단계를 선택하거나 ‘단계 추가’를 눌러 시작하세요.";return;}
    editor.className="";
    editor.innerHTML='<div class="field"><label for="stepName">단계명</label><input id="stepName" maxlength="60" value="'+esc(s.name)+'"></div><div class="field"><label for="stepOwner">담당 부서 / 역할</label><input id="stepOwner" maxlength="50" value="'+esc(s.owner)+'" placeholder="예: 생산관리팀"></div><div class="field"><label for="stepHours">예상 소요 시간 (시간)</label><input id="stepHours" type="number" min="0" max="10000" step="0.5" value="'+s.hours+'"><small>'+LIMIT_HOURS+'시간을 초과하면 주의 단계로 표시됩니다.</small></div><div class="field"><label for="stepCategory">업무 유형</label><select id="stepCategory">'+["일반","접수","검토","승인","계획","실행","검수","완료","대기"].map(v=>'<option'+(s.category===v?' selected':'')+'>'+v+'</option>').join("")+'</select></div><div class="field"><label for="stepNote">업무 설명 / 개선 메모</label><textarea id="stepNote" maxlength="500" placeholder="이 단계에서 수행하는 업무를 입력하세요.">'+esc(s.note)+'</textarea></div><div class="edit-actions"><button class="btn" id="upBtn" type="button">← 앞 이동</button><button class="btn" id="downBtn" type="button">뒤 이동 →</button><button class="btn danger" id="deleteBtn" type="button">단계 삭제</button></div>';
    const bind=(id,key,convert=v=>v)=>document.getElementById(id).addEventListener("change",e=>{s[key]=convert(e.target.value);renderBoardAndMetrics();save();});
    bind("stepName","name");bind("stepOwner","owner");bind("stepHours","hours",v=>Math.min(10000,Math.max(0,Number(v)||0)));bind("stepCategory","category");bind("stepNote","note");
    document.getElementById("upBtn").disabled=steps.indexOf(s)===0;
    document.getElementById("downBtn").disabled=steps.indexOf(s)===steps.length-1;
    document.getElementById("upBtn").addEventListener("click",()=>move(-1));
    document.getElementById("downBtn").addEventListener("click",()=>move(1));
    document.getElementById("deleteBtn").addEventListener("click",()=>{steps=steps.filter(x=>x.id!==selectedId);selectedId=null;render();});
  }
  function renderBoardAndMetrics(){const keep=selectedId;render();selectedId=keep;const cards=board.querySelectorAll(".step-card");cards.forEach((c,i)=>{if(steps[i]?.id===keep)c.classList.add("selected");});}
  function move(delta){const i=steps.findIndex(s=>s.id===selectedId),j=i+delta;if(j<0||j>=steps.length)return;[steps[i],steps[j]]=[steps[j],steps[i]];render();}
  document.getElementById("addBtn").addEventListener("click",()=>{const s=makeStep({});steps.push(s);selectedId=s.id;render();document.getElementById("stepName")?.focus();});
  document.getElementById("sampleBtn").addEventListener("click",()=>{steps=sample.map(makeStep);selectedId=steps[0]?.id??null;document.getElementById("processName").textContent="고객 요청 처리 프로세스";render();});
  document.getElementById("csvBtn").addEventListener("click",()=>{const safe=v=>{const s=String(v??"");return /^[\\s]*[=+\\-@]/.test(s)?"\'"+s:s;};const quote=v=>'"'+safe(v).replace(/"/g,'""')+'"';const rows=[["순서","단계명","담당 부서/역할","예상 소요 시간","업무 유형","업무 설명"],...steps.map((s,i)=>[i+1,s.name,s.owner,s.hours,s.category,s.note])];const csv="\uFEFF"+rows.map(row=>row.map(quote).join(",")).join("\r\n");const blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="nexora-process.csv";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  document.getElementById("exportBtn").addEventListener("click",()=>{const data={name:document.getElementById("processName").textContent,steps:steps.map(({name,owner,hours,category,note})=>({name,owner,hours,category,note}))};const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="nexora-process.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  document.getElementById("importBtn").addEventListener("click",()=>{const input=document.createElement("input");input.type="file";input.accept=".json,application/json";input.addEventListener("change",async()=>{const file=input.files?.[0];if(!file)return;if(file.size>1024*1024){alert("가져오기 파일은 1MB 이하만 허용됩니다.");return;}try{const data=JSON.parse(await file.text());if(!Array.isArray(data.steps)||data.steps.length>100)throw new Error("형식 오류");steps=data.steps.map(makeStep);selectedId=steps[0]?.id??null;document.getElementById("processName").textContent=String(data.name||"가져온 업무 프로세스").slice(0,80);render();}catch(e){alert("JSON 파일을 읽지 못했습니다. Nexora 프로세스 설계 도구에서 내보낸 파일인지 확인하십시오.");}});input.click();});
  try{const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)||"null");if(saved&&Array.isArray(saved.steps)){steps=saved.steps.slice(0,100).map(makeStep);document.getElementById("processName").textContent=String(saved.name||"저장된 업무 프로세스").slice(0,80);selectedId=steps[0]?.id??null;}}catch(e){}
  render();
})();
