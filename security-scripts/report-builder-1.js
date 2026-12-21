
(() => {
 const KEY="nexora-report-builder-v1";
 const fields=["title","company","author","date","period","objective","current","issue","evidence","sources","recommendation","action","risk","conclusion"];
 function localDate(){const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");}
 const defaults={title:"경영 현황 및 개선 제안 보고서",company:"",author:"",date:localDate(),period:"",objective:"",current:"",issue:"",evidence:"",sources:"",recommendation:"",action:"",risk:"",conclusion:""};
 const form={...defaults};
 const el=id=>document.getElementById(id);
 function read(){fields.forEach(k=>{const node=el(k);form[k]=node?node.value:"";});}
 function write(){fields.forEach(k=>{if(el(k))el(k).value=form[k]??"";});render();}
 function render(){
  fields.forEach(k=>{const target=el("pv-"+k);if(!target)return;const value=(form[k]||"").trim();target.textContent=value||"내용을 입력하면 이 영역에 표시됩니다.";target.classList.toggle("placeholder",!value);});
  el("pv-subtitle").textContent=form.period?"분석 기간: "+form.period:"경영 현황을 검토하고 개선 방향을 제안합니다.";
  const required=["title","company","author","objective","current","issue","evidence","sources","recommendation","action","conclusion"];
  const filled=required.filter(k=>(form[k]||"").trim().length>0).length;
  const words=fields.reduce((n,k)=>n+((form[k]||"").trim()?form[k].trim().split(/\s+/).length:0),0);
  el("completionStatus").textContent="필수 항목 "+filled+"/"+required.length+"개 작성 · 전체 약 "+words+"개 어절"+(filled===required.length?" · 기본 항목 작성 완료":" · 미작성 항목을 보완하십시오.");
  try{localStorage.setItem(KEY,JSON.stringify(form));}catch(e){el("completionStatus").textContent+=" · 자동 저장 실패: JSON으로 백업하십시오.";}
 }
 document.querySelectorAll("[data-field]").forEach(node=>node.addEventListener("input",()=>{read();render();}));
 el("sampleBtn").addEventListener("click",()=>{Object.assign(form,{...defaults,company:"가온 제조 주식회사 (예시)",author:"경영혁신팀 (예시)",period:"2026년 10~12월 (예시)",objective:"생산 운영 과정의 업무 흐름을 점검하고 개선 우선순위를 도출하기 위한 예시 자료입니다.",current:"생산 요청 접수부터 작업 계획, 실행, 품질 확인까지 여러 부서가 순차적으로 업무를 수행하는 것으로 가정합니다.",issue:"작업 계획 수립 단계에 업무가 집중되고 부서 간 진행 상황 공유가 지연되는 상황을 가정합니다.",evidence:"예시 데이터: 작업 계획 수립 5시간, 실행 3시간, 품질 확인 2시간. 실제 기업 측정값이 아닌 기능 설명용 가정값입니다.",recommendation:"작업 계획 업무를 세부 단계로 분리하고, 담당자와 완료 기준을 명확히 합니다. 진행 현황을 공통 양식으로 공유하는 방안을 검토합니다.",action:"1단계: 현행 업무와 대기시간 측정\n2단계: 개선 프로세스 시범 적용\n3단계: 처리시간과 오류 건수 비교\n4단계: 결과 검토 후 표준 절차 반영",risk:"업무량의 변동, 시스템 연계 비용, 담당자 교육 시간 등을 추가 확인해야 합니다.",conclusion:"실제 데이터 수집을 통해 병목 원인을 확인한 후 개선안을 우선순위에 따라 적용하는 것이 필요합니다."});write();});
 el("resetBtn").addEventListener("click",()=>{if(!confirm("작성 내용을 초기화하시겠습니까?"))return;Object.assign(form,defaults);write();});
 function reportText(){read();render();const labels={company:"기업 / 조직",author:"작성 부서 / 작성자",date:"작성일",period:"분석 기간",objective:"분석 목적",current:"기업 및 업무 현황",issue:"핵심 문제 및 개선 과제",evidence:"확인된 근거 및 데이터",sources:"자료 출처 및 검증 상태",recommendation:"개선 방향 및 제안",action:"실행 계획",risk:"위험 요소 및 추가 확인 사항",conclusion:"종합 의견"};return "# "+form.title+"\n\n"+fields.filter(k=>k!=="title").map(k=>"## "+labels[k]+"\n\n"+(form[k]||"미입력")).join("\n\n");}
 el("copyBtn").addEventListener("click",async()=>{const text=reportText();try{await navigator.clipboard.writeText(text);alert("보고서 내용을 복사했습니다.");}catch(e){const area=document.createElement("textarea");area.value=text;document.body.appendChild(area);area.select();try{document.execCommand("copy");alert("보고서 내용을 복사했습니다.");}catch(err){alert("복사할 수 없습니다. Markdown 내보내기를 이용하십시오.");}area.remove();}});
 el("markdownBtn").addEventListener("click",()=>{const blob=new Blob([reportText()],{type:"text/markdown;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="nexora-report.md";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 el("printBtn").addEventListener("click",()=>{read();render();window.print();});
 el("exportBtn").addEventListener("click",()=>{read();const blob=new Blob([JSON.stringify({format:"nexora-report-v1",report:form},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="nexora-report.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
 el("importBtn").addEventListener("click",()=>{const input=document.createElement("input");input.type="file";input.accept=".json,application/json";input.addEventListener("change",async()=>{const file=input.files&&input.files[0];if(!file)return;try{if(file.size>1024*1024)throw new Error("size");const data=JSON.parse(await file.text());const source=data.report||data;if(!source||typeof source!=="object"||Array.isArray(source))throw new Error("invalid");fields.forEach(k=>form[k]=String(source[k]??defaults[k]??"").slice(0,5000));write();}catch(e){alert("보고서 JSON 파일을 읽지 못했습니다. 파일 크기와 형식을 확인하십시오.");}});input.click();});
 try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object")fields.forEach(k=>form[k]=String(saved[k]??defaults[k]??""));}catch(e){}
 write();
})();
