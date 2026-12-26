setupCasePage('PLAYDATA');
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
