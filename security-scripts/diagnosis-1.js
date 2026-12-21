
(function(){
const form=document.getElementById('diagnosis-form'),bar=document.getElementById('progress-bar'),label=document.getElementById('progress-label'),submit=document.getElementById('submit-btn'),result=document.getElementById('result');
const groups=[
{key:'strategy',name:'경영 전략',questions:['q1','q2'],url:'strategy.html',advice:'목표와 우선순위를 명확히 하고 시장·경쟁 환경 분석을 의사결정에 연결하는 것이 중요합니다.'},
{key:'operations',name:'운영 효율',questions:['q3','q4'],url:'operations.html',advice:'업무 절차를 표준화하고 지연·불량·재작업의 원인을 지표로 관리하는 것부터 시작할 수 있습니다.'},
{key:'data',name:'데이터 활용',questions:['q5','q6'],url:'data.html',advice:'핵심 데이터를 정리하고 KPI를 정의해 목표와 실적을 정기적으로 비교하는 체계를 검토해 보세요.'},
{key:'digital',name:'디지털 전환',questions:['q7','q8'],url:'digital.html',advice:'반복 업무를 파악한 뒤 적용 효과, 데이터 준비 수준, 보안과 운영 책임을 함께 검토하는 것이 좋습니다.'}
];
function update(){const count=Array.from({length:8},(_,i)=>form.querySelector('input[name="q'+(i+1)+'"]:checked')).filter(Boolean).length;label.textContent='응답 완료 '+count+' / 8';bar.style.width=(count/8*100)+'%';submit.disabled=count!==8;}
form.addEventListener('change',update);
form.addEventListener('reset',()=>{setTimeout(()=>{update();result.classList.remove('show');},0);});
form.addEventListener('submit',e=>{e.preventDefault();if(submit.disabled)return;
const scores=groups.map(g=>({...g,score:g.questions.reduce((sum,q)=>sum+Number(form.querySelector('input[name="'+q+'"]:checked').value),0)}));
scores.sort((a,b)=>a.score-b.score);const weakest=scores[0],strongest=scores[3];
const labels=['개선 우선 검토','기초 정비 필요','관리 체계 발전 중','비교적 안정적'];
document.getElementById('result-title').textContent='우선 살펴볼 영역은 '+weakest.name+'입니다.';
document.getElementById('result-description').textContent='네 영역의 응답을 비교했을 때 '+weakest.name+' 영역의 점수가 상대적으로 낮게 나타났습니다. 이는 선택하신 응답을 단순 합산한 참고 결과이며, 조직의 실제 성과나 경쟁력을 측정한 값은 아닙니다.';
document.getElementById('score-grid').innerHTML=scores.slice().reverse().map(s=>'<div class="score"><strong>'+s.score+'/8</strong><span>'+s.name+'</span><br><span>'+labels[Math.max(0,Math.min(3,Math.floor((s.score-2)/2)))]+'</span></div>').join('');
document.getElementById('result-advice').textContent=weakest.advice+' 상대적으로 점수가 높은 영역은 '+strongest.name+'입니다.';
document.getElementById('service-link').href=weakest.url;document.getElementById('service-link').textContent=weakest.name+' 서비스 살펴보기 ↗';
result.classList.add('show');result.scrollIntoView({behavior:'smooth',block:'start'});
});
document.getElementById('retry').addEventListener('click',()=>{form.reset();result.classList.remove('show');document.querySelector('.progress-head').scrollIntoView({behavior:'smooth'});});
update();
})();
