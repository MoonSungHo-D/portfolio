(()=>{const pages=[...document.querySelectorAll('[data-page]')],theme=document.getElementById('theme'),progress=document.querySelector('.progress');let current=null,dark=false;dark=document.body.classList.contains("dark");function update(){let m=document.documentElement.scrollHeight-innerHeight;progress.style.width=(m>0?Math.max(0,Math.min(100,scrollY/m*100)):0)+'%';if(!current||current.id==='home')return;let secs=[...current.querySelectorAll('.case-section')],active=secs[0]?.id;for(const sec of secs){if(sec.getBoundingClientRect().top<=155)active=sec.id}current.querySelectorAll('.sidebar a').forEach(a=>{let on=a.hash==='#'+active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}function route(){let h=decodeURIComponent(location.hash.slice(1)||'home'),target=document.getElementById(h),page=target?.closest('[data-page]')||pages[0];pages.forEach(p=>p.hidden=p!==page);current=page;for(let parent=target?.parentElement;parent;parent=parent.parentElement){if(parent.tagName==='DETAILS')parent.open=true;}if(target){let parent=target.parentElement;while(parent&&parent!==page){if(parent.tagName==='DETAILS')parent.open=true;parent=parent.parentElement}}document.querySelectorAll('.nav a[href^="#"]').forEach(a=>{if(a.hash===('#'+page.id))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.title=(page.id==='home'?"문성호 | PLAYDATA · Master Portfolio":page.querySelector('h1').textContent+' | '+"문성호 | PLAYDATA · Master Portfolio");requestAnimationFrame(()=>{if(target&&target!==page){target.scrollIntoView({block:'start',behavior:'instant'})}else{window.scrollTo({top:0,behavior:'instant'})}update()})}window.addEventListener('hashchange',route);window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);document.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',update));route()})();
(()=>{
 const el=id=>document.getElementById(id);
 const baseline=el('baseline'),mde=el('mde');
 function calc(){
   const b=+baseline.value, d=+mde.value, p=b/100, q=(b+d)/100, m=(p+q)/2;
   const n=Math.ceil(((1.959963984540054*Math.sqrt(2*m*(1-m))+.8416212335729143*Math.sqrt(p*(1-p)+q*(1-q)))/(d/100))**2);
   el('baselineOut').textContent=b+'%';
   el('mdeOut').textContent='+'+d+'%p';
   baseline.setAttribute('aria-valuetext',b+'퍼센트');
   mde.setAttribute('aria-valuetext',d+'퍼센트포인트');
   el('plannedDiff').textContent=b+'% → '+(b+d)+'% 가정 시';
   el('perArm').textContent='그룹당 '+n.toLocaleString('ko-KR')+'명';
   el('totalArm').textContent='총 '+(2*n).toLocaleString('ko-KR')+'명 · 1:1 배정';
 }
 [baseline,mde].forEach(input=>input.addEventListener('input',calc));
 el('resetPlan').addEventListener('click',()=>{baseline.value='70';mde.value='10';calc()});calc();
})();
