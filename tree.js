(() => {
  const host=document.querySelector('.tree'); if(!host)return;
  host.textContent=''; host.style.cssText='width:100%;height:100%;display:block;filter:none;animation:none';
  const canvas=document.createElement('canvas');canvas.setAttribute('aria-label','Glowing particle Christmas tree');
  canvas.style.cssText='width:100%;height:100%;display:block;position:relative;z-index:1';host.appendChild(canvas);
  const ctx=canvas.getContext('2d');let w=0,h=0,dpr=1,particles=[],start=performance.now();
  const rand=(a,b)=>a+Math.random()*(b-a);
  function resize(){const r=canvas.getBoundingClientRect();dpr=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);particles=[];const cx=w/2,top=h*.08,base=h*.87;
    for(let i=0;i<950;i++){const y=rand(top,base),t=(y-top)/(base-top),half=w*.34*t,x=rand(cx-half,cx+half);particles.push({x,y,r:rand(.7,2.1),phase:rand(0,6.28),speed:rand(.5,2.3),hue:rand(145,190),bright:false});}
    for(let i=0;i<120;i++){const y=rand(top,base),t=(y-top)/(base-top),half=w*.34*t;particles.push({x:rand(cx-half,cx+half),y,r:rand(1,2.8),phase:rand(0,6),speed:rand(1,3),hue:[42,350,190][i%3],bright:true});}}
  function draw(now){ctx.clearRect(0,0,w,h);const t=(now-start)/1000,cx=w/2;const glow=ctx.createRadialGradient(cx,h*.48,5,cx,h*.48,w*.48);glow.addColorStop(0,'rgba(53,221,177,.16)');glow.addColorStop(1,'rgba(4,22,30,0)');ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
    for(const p of particles){const pulse=.35+.65*(.5+.5*Math.sin(t*2.2+p.phase)),x=p.x+Math.sin(t*p.speed+p.phase)*2.8,y=p.y+Math.cos(t*p.speed*.65+p.phase)*1.8;ctx.beginPath();ctx.fillStyle='hsla('+p.hue+',95%,'+(65+pulse*25)+'%,'+(p.bright?pulse:pulse*.85)+')';ctx.shadowBlur=p.bright?12:7;ctx.shadowColor=p.bright?'#ffe5a1':'#70f5cf';ctx.arc(x,y,p.r*(.65+pulse*.55),0,Math.PI*2);ctx.fill();}
    ctx.shadowBlur=0;ctx.font='bold 32px serif';ctx.textAlign='center';ctx.fillText('✦',cx,h*.045);requestAnimationFrame(draw);}
  new ResizeObserver(resize).observe(host);resize();requestAnimationFrame(draw);
})();