
(()=>{const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets=document.querySelectorAll('main > section,.service,.industry,.principle,.process-item,.faq-list details');
targets.forEach((el,i)=>{el.classList.add('reveal');if(el.matches('.service,.industry,.principle,.process-item'))el.dataset.delay=String(i%4)});
if(!reduced&&'IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -30px 0px'});targets.forEach(el=>io.observe(el))}else targets.forEach(el=>el.classList.add('is-visible'));

const notice=document.getElementById('notice-popup');
const closeNotice=()=>{notice.classList.remove('is-open');document.body.style.overflow=''};
const showNotice=()=>{let hidden=false;try{hidden=localStorage.getItem('nexora-notice-hidden-date')===new Date().toDateString()}catch(e){}if(!hidden){notice.classList.add('is-open');document.body.style.overflow='hidden';notice.querySelector('.notice-close').focus()}};
notice.querySelectorAll('.notice-close,.notice-dismiss').forEach(b=>b.addEventListener('click',closeNotice));
notice.addEventListener('click',e=>{if(e.target===notice)closeNotice()});
document.getElementById('notice-hide-today').addEventListener('change',e=>{if(e.target.checked){try{localStorage.setItem('nexora-notice-hidden-date',new Date().toDateString())}catch(err){}closeNotice()}});
notice.querySelector('.notice-link').addEventListener('click',closeNotice);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&notice.classList.contains('is-open'))closeNotice()});
if(!reduced){setTimeout(showNotice,650)}else{showNotice()}

const bar=document.getElementById('scroll-progress');const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'};addEventListener('scroll',update,{passive:true});update();
document.querySelectorAll('[data-open-modal]').forEach(b=>b.addEventListener('click',()=>document.getElementById(b.dataset.openModal)?.classList.add('open')));
document.querySelectorAll('[data-close-modal]').forEach(b=>b.addEventListener('click',()=>b.closest('.modal-backdrop')?.classList.remove('open')));
document.querySelectorAll('.modal-backdrop').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.modal-backdrop.open').forEach(m=>m.classList.remove('open'))});

})();
