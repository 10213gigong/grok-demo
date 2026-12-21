
(()=>{
"use strict";
const KEY="nexora-project-board-v1", statuses=["계획","진행 중","검토","완료"];
const samples=[
{id:"p1",name:"생산 공정 효율화",owner:"운영혁신팀",priority:"높음",due:localDate(new Date(Date.now()+7*86400000)),progress:65,status:"진행 중",desc:"공정별 대기 시간과 설비 가동 데이터를 분석하고 개선안을 정리합니다."},
{id:"p2",name:"데이터 기반 KPI 체계",owner:"데이터전략팀",priority:"보통",due:localDate(new Date(Date.now()+22*86400000)),progress:35,status:"진행 중",desc:"핵심 지표 정의와 대시보드 구성 항목을 확정합니다."},
{id:"p3",name:"공급망 리스크 점검",owner:"전략기획팀",priority:"높음",due:localDate(new Date(Date.now()-2*86400000)),progress:20,status:"검토",desc:"주요 공급 항목의 리스크 요인과 대응 시나리오를 검토합니다."},
{id:"p4",name:"업무 자동화 후보 발굴",owner:"디지털혁신팀",priority:"낮음",due:localDate(new Date(Date.now()+40*86400000)),progress:0,status:"계획",desc:"반복 업무를 조사하고 자동화 적용 가능성을 분류합니다."},
{id:"p5",name:"현장 품질 데이터 정비",owner:"품질혁신팀",priority:"보통",due:localDate(new Date(Date.now()-6*86400000)),progress:100,status:"완료",desc:"품질 데이터 항목과 입력 기준을 정리했습니다."}
];
let tasks=load(),editing=null;
function localDate(date=new Date()){return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
const $=id=>document.getElementById(id);
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));return Array.isArray(v)&&v.length<=500?v:samples.map(x=>({...x}));}catch{return samples.map(x=>({...x}));}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(tasks));}catch{alert("브라우저 저장 공간이 부족합니다. 데이터를 내보낸 뒤 불필요한 항목을 정리하십시오.");}}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function late(t){return !!t.due&&t.status!=="완료"&&t.due<localDate();}
function render(){
 const total=tasks.length,done=tasks.filter(t=>t.status==="완료").length,active=tasks.filter(t=>t.status==="진행 중"||t.status==="검토").length,lateN=tasks.filter(late).length;
 const avg=total?Math.round(tasks.reduce((a,t)=>a+(Number(t.progress)||0),0)/total):0;
 $("mTotal").textContent=total;$("mActive").textContent=active;$("mDone").textContent=done;$("mLate").textContent=lateN;$("overallPct").textContent=avg+"%";$("overallBar").style.width=avg+"%";
 const owner=$("ownerFilter"),current=owner.value,owners=[...new Set(tasks.map(t=>t.owner).filter(Boolean))].sort();
 owner.innerHTML='<option value="">전체 담당자</option>'+owners.map(x=>'<option value="'+esc(x)+'">'+esc(x)+'</option>').join("");owner.value=owners.includes(current)?current:"";
 const q=$("search").value.trim().toLocaleLowerCase("ko"),priority=$("priorityFilter").value,selectedOwner=owner.value;
 $("board").innerHTML=statuses.map(status=>{
 const items=tasks.filter(t=>t.status===status&&(!q||(t.name+" "+t.owner+" "+t.desc).toLocaleLowerCase("ko").includes(q))&&(!priority||t.priority===priority)&&(!selectedOwner||t.owner===selectedOwner));
 return '<section class="lane"><div class="lane-head"><span>'+status+'</span><span class="count">'+items.length+'</span></div>'+ (items.length?items.map(card).join(""):'<div class="empty">표시할 프로젝트가 없습니다.</div>')+'</section>';
 }).join("");
}
function card(t){const stage=statuses.indexOf(t.status);return '<article class="task"><h3>'+esc(t.name)+'</h3><p>'+esc(t.desc||"설명 없음")+'</p><div class="task-meta"><span class="chip '+(t.priority==="높음"?"high":t.priority==="낮음"?"low":"")+'">'+esc(t.priority)+' 우선순위</span><span class="chip">'+(Number(t.progress)||0)+'% 진행</span>'+(late(t)?'<span class="chip high">기한 초과</span>':"")+(t.due&&!late(t)&&t.status!=="완료"&&t.due<=localDate(new Date(Date.now()+7*86400000))?'<span class="chip">마감 임박</span>':"")+'</div><div class="bar" role="progressbar" aria-label="프로젝트 진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+Math.max(0,Math.min(100,Number(t.progress)||0))+'"><span style="width:'+Math.max(0,Math.min(100,Number(t.progress)||0))+'%"></span></div><div class="task-foot"><small>'+esc(t.owner||"담당자 미지정")+' · '+(t.due||"마감일 미정") +'</small><div class="task-actions"><button class="mini" data-edit="'+esc(t.id)+'">편집</button>'+(stage>0?'<button class="mini" data-prev="'+esc(t.id)+'">이전</button>':"")+(stage<statuses.length-1?'<button class="mini" data-next="'+esc(t.id)+'">다음</button>':"")+'<button class="mini" data-delete="'+esc(t.id)+'" aria-label="'+esc(t.name)+' 프로젝트 삭제">삭제</button></div></div></article>';}
function openEdit(t){editing=t?.id||null;$("dialogTitle").textContent=t?"프로젝트 편집":"프로젝트 추가";$("taskName").value=t?.name||"";$("taskOwner").value=t?.owner||"";$("taskPriority").value=t?.priority||"보통";$("taskDue").value=t?.due||"";$("taskProgress").value=t?.progress??0;$("taskStatus").value=t?.status||"계획";$("taskDesc").value=t?.desc||"";$("taskDialog").showModal();}
$("addTask").addEventListener("click",()=>openEdit());$("cancelDialog").addEventListener("click",()=>$("taskDialog").close());
$("taskForm").addEventListener("submit",e=>{e.preventDefault();const item={id:editing||"p"+Date.now(),name:$("taskName").value.trim(),owner:$("taskOwner").value.trim(),priority:$("taskPriority").value,due:$("taskDue").value,progress:Math.max(0,Math.min(100,Number($("taskProgress").value)||0)),status:$("taskStatus").value,desc:$("taskDesc").value.trim()};if(item.status==="완료")item.progress=100;if(editing)tasks=tasks.map(t=>t.id===editing?item:t);else tasks.push(item);save();$("taskDialog").close();render();});
$("board").addEventListener("click",e=>{const edit=e.target.closest("[data-edit]"),next=e.target.closest("[data-next]"),prev=e.target.closest("[data-prev]"),del=e.target.closest("[data-delete]");if(edit){const t=tasks.find(x=>x.id===edit.dataset.edit);if(t)openEdit(t);}if(next||prev){const id=(next||prev).dataset[next?"next":"prev"],t=tasks.find(x=>x.id===id);if(t){const i=statuses.indexOf(t.status);t.status=statuses[Math.max(0,Math.min(i+(next?1:-1),statuses.length-1))];if(t.status==="완료")t.progress=100;else if(t.progress===100)t.progress=90;save();render();}}if(del){const t=tasks.find(x=>x.id===del.dataset.delete);if(t&&confirm("프로젝트 ‘"+t.name+"’을(를) 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.")){tasks=tasks.filter(x=>x.id!==t.id);save();render();}}});
$("search").addEventListener("input",render);$("priorityFilter").addEventListener("change",render);$("ownerFilter").addEventListener("change",render);
$("exportData").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({version:1,exportedAt:new Date().toISOString(),projects:tasks},null,2)],{type:"application/json"});const a=document.createElement("a"),url=URL.createObjectURL(blob);a.href=url;a.download="nexora-projects.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
$("importData").addEventListener("click",()=>$("fileInput").click());
$("fileInput").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{if(file.size>2*1024*1024)throw Error("크기");const data=JSON.parse(await file.text()),arr=Array.isArray(data)?data:data.projects;if(!Array.isArray(arr)||arr.length>500||arr.some(t=>!t||typeof t.name!=="string"||!statuses.includes(t.status)))throw Error("형식");if(!confirm("가져온 데이터로 현재 프로젝트 "+tasks.length+"개를 교체하시겠습니까?")){e.target.value="";return;}tasks=arr.map((t,i)=>({id:String(t.id||"import"+i).slice(0,50),name:t.name.slice(0,70),owner:String(t.owner||"").slice(0,30),priority:["높음","보통","낮음"].includes(t.priority)?t.priority:"보통",due:/^\d{4}-\d{2}-\d{2}$/.test(t.due||"")?t.due:"",progress:t.status==="완료"?100:Math.max(0,Math.min(100,Number(t.progress)||0)),status:t.status,desc:String(t.desc||"").slice(0,400)}));save();render();alert("프로젝트 데이터를 가져왔습니다.");}catch{alert("파일 형식이 올바르지 않습니다.");}e.target.value="";});
$("resetData").addEventListener("click",()=>{if(confirm("현재 데이터를 예시 데이터로 바꾸시겠습니까?")){tasks=samples.map(x=>({...x}));save();render();}});
render();
})();
