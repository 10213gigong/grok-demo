
(() => {
 const KEY="nexora-report-builder-v1";
 const fields=["title","company","author","date","period","objective","current","issue","evidence","recommendation","action","risk","conclusion"];
 const defaults={title:"경영 현황 및 개선 제안 보고서",company:"",author:"",date:new Date().toISOString().slice(0,10),period:"",objective:"",current:"",issue:"",evidence:"",recommendation:"",action:"",risk:"",conclusion:""};
 const form={...defaults};
 const el=id=>document.getElementById(id);
 function read(){fields.forEach(k=>{const node=el(k);form[k]=node?node.value:"";});}
 function write(){fields.forEach(k=>{if(el(k))el(k).value=form[k]??"";});render();}
 function render(){
  fields.forEach(k=>{const target=el("pv-"+k);if(!target)return;const value=(form[k]||"").trim();target.textContent=value||"내용을 입력하면 이 영역에 표시됩니다.";target.classList.toggle("placeholder",!value);});
  el("pv-subtitle").textContent=form.period?"분석 기간: "+form.period:"경영 현황을 검토하고 개선 방향을 제안합니다.";
  try{localStorage.setItem(KEY,JSON.stringify(form));}catch(e){}
 }
 document.querySelectorAll("[data-field]").forEach(node=>node.addEventListener("input",()=>{read();render();}));
 el("sampleBtn").addEventListener("click",()=>{Object.assign(form,{...defaults,company:"가온 제조 주식회사 (예시)",author:"경영혁신팀 (예시)",period:"2026년 10~12월 (예시)",objective:"생산 운영 과정의 업무 흐름을 점검하고 개선 우선순위를 도출하기 위한 예시 자료입니다.",current:"생산 요청 접수부터 작업 계획, 실행, 품질 확인까지 여러 부서가 순차적으로 업무를 수행하는 것으로 가정합니다.",issue:"작업 계획 수립 단계에 업무가 집중되고 부서 간 진행 상황 공유가 지연되는 상황을 가정합니다.",evidence:"예시 데이터: 작업 계획 수립 5시간, 실행 3시간, 품질 확인 2시간. 실제 기업 측정값이 아닌 기능 설명용 가정값입니다.",recommendation:"작업 계획 업무를 세부 단계로 분리하고, 담당자와 완료 기준을 명확히 합니다. 진행 현황을 공통 양식으로 공유하는 방안을 검토합니다.",action:"1단계: 현행 업무와 대기시간 측정\n2단계: 개선 프로세스 시범 적용\n3단계: 처리시간과 오류 건수 비교\n4단계: 결과 검토 후 표준 절차 반영",risk:"업무량의 변동, 시스템 연계 비용, 담당자 교육 시간 등을 추가 확인해야 합니다.",conclusion:"실제 데이터 수집을 통해 병목 원인을 확인한 후 개선안을 우선순위에 따라 적용하는 것이 필요합니다."});write();});
 el("resetBtn").addEventListener("click",()=>{if(!confirm("작성 내용을 초기화하시겠습니까?"))return;Object.assign(form,defaults);write();});
 el("printBtn").addEventListener("click",()=>{read();render();window.print();});
 el("exportBtn").addEventListener("click",()=>{read();const blob=new Blob([JSON.stringify({format:"nexora-report-v1",report:form},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="nexora-report.json";a.click();URL.revokeObjectURL(url);});
 el("importBtn").addEventListener("click",()=>{const input=document.createElement("input");input.type="file";input.accept=".json,application/json";input.addEventListener("change",async()=>{const file=input.files&&input.files[0];if(!file)return;try{if(file.size>1024*1024)throw new Error("size");const data=JSON.parse(await file.text());const source=data.report||data;if(!source||typeof source!=="object"||Array.isArray(source))throw new Error("invalid");fields.forEach(k=>form[k]=String(source[k]??defaults[k]??"").slice(0,5000));write();}catch(e){alert("보고서 JSON 파일을 읽지 못했습니다. 파일 크기와 형식을 확인하십시오.");}});input.click();});
 try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object")fields.forEach(k=>form[k]=String(saved[k]??defaults[k]??""));}catch(e){}
 write();
})();
