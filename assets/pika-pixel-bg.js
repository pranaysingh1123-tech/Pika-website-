(function(){const VIDEO_URL='';
const c=document.getElementById('bg'),x=c.getContext('2d'),rm=matchMedia('(prefers-reduced-motion:reduce)').matches,SP=rm?.35:1;
if(VIDEO_URL){const v=document.createElement('video');v.src=VIDEO_URL;v.muted=true;v.loop=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');v.style.cssText='position:fixed;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;pointer-events:none';document.body.insertBefore(v,c);c.style.display='none';v.play().catch(()=>{});return}
const o=document.createElement('canvas'),ox=o.getContext('2d');let W,H,s,lw,lh,raf,last=performance.now(),T=3;
const h=n=>{n=Math.imul(n^n>>>15,2246822519);n=Math.imul(n^n>>>13,3266489917);return((n^n>>>16)>>>0)/4294967296},md=(a,m)=>((a%m)+m)%m,rg=(a,al)=>'rgba('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+','+(al==null?1:al)+')',lp=(a,b,k)=>a.map((v,i)=>v+(b[i]-v)*k);
function size(){W=innerWidth;H=innerHeight;c.width=W;c.height=H;s=W<700?5:6;lw=Math.ceil(W/s);lh=Math.ceil(H/s);o.width=lw;o.height=lh}
const L=[{b:.64,a:7,v:3,g:[52,92,84],d:[70,52,72],t:[48,44,78]},{b:.72,a:9,v:7,g:[70,128,92],d:[105,75,70],t:[70,68,104]},{b:.82,a:10,v:14,g:[96,172,80],d:[128,88,60],t:[92,90,118]}];
const NT=[20,10,55],NH=[120,60,190],DT=[92,66,205],DH=[240,160,230];
function draw(){const hz=lh*.72,ph=T*.14,d=Math.max(0,Math.min(1,.5+Math.sin(ph)*.9)),tp=lp(NT,DT,d),hr=lp(NH,DH,d);
for(let y=0;y<lh;y+=3){const k=Math.min(1,y/hz);ox.fillStyle=rg(lp(tp,hr,k));ox.fillRect(0,y,lw,3)}
const sa=1-d;if(sa>.02)for(let i=0;i<55;i++){ox.fillStyle='rgba(255,255,255,'+sa*(.35+.65*Math.abs(Math.sin(T*.9+i*1.7)))+')';ox.fillRect(h(i*7+1)*lw|0,h(i*13+2)*lh*.42|0,1,1)}
[[0,'sun'],[Math.PI,'moon']].forEach(([o2,k])=>{const a=ph+o2,sx=lw*(.5-.42*Math.cos(a))|0,sy=hz*.98-Math.sin(a)*hz*.82|0;if(Math.sin(a)<-.05)return;if(k=='sun'){ox.fillStyle='rgba(255,230,170,.18)';ox.fillRect(sx-9,sy-9,24,24);ox.fillStyle='rgba(255,230,170,.3)';ox.fillRect(sx-5,sy-5,16,16);ox.fillStyle='#ffe9a8';ox.fillRect(sx,sy,6,6)}else{ox.fillStyle='#ece6ff';ox.fillRect(sx,sy,9,9);ox.fillStyle='#bfb3e6';ox.fillRect(sx+2,sy+2,2,2);ox.fillRect(sx+5,sy+5,3,2)}});
for(let i=0;i<7;i++){const w=14+h(i+40)*16|0,cx=md(h(i+3)*(lw+60)-T*(2+h(i+50)*2.5),lw+60)-30|0,cy=lh*.08+h(i+9)*lh*.3|0;ox.fillStyle='rgba(255,255,255,'+(.18+d*.2)+')';ox.fillRect(cx,cy,w,3);ox.fillRect(cx+3,cy-2,w-6,2);ox.fillRect(cx+6,cy+3,w-12,1)}
for(let i=0;i<4;i++){const w=12+i*3,ix=md(h(i+120)*(lw+80)-T*(1.4+i*.5),lw+80)-40|0,iy=lh*(.16+.1*i)+Math.sin(T*.8+i*2)*3|0;ox.fillStyle=rg(L[2].g);ox.fillRect(ix,iy,w,1);ox.fillStyle=rg(L[2].d);ox.fillRect(ix+1,iy+1,w-2,2);ox.fillStyle=rg(L[2].t);ox.fillRect(ix+3,iy+3,w-6,2);ox.fillRect(ix+5,iy+5,w-10,1)}
const lt=T%13,sd=Math.floor(T/13);if(lt<.55){const f=1-lt/.55;ox.fillStyle='rgba(225,205,255,'+.3*f+')';ox.fillRect(0,0,lw,lh);let bx=h(sd)*lw*.8+lw*.1|0;ox.fillStyle='rgba(255,255,255,'+f+')';for(let y=0;y<hz;y+=4){bx+=(h(sd*131+y)*7-3.5)|0;ox.fillRect(bx,y,2,4)}}
L.forEach((l,li)=>{const off=Math.floor(T*l.v);for(let cx=0;cx<lw;cx++){const wx=cx+off,hh=Math.round(l.b*lh+Math.sin(wx*.045+li*3)*l.a*.6+Math.sin(wx*.017+li)*l.a*.8);
ox.fillStyle=rg(l.g);ox.fillRect(cx,hh,1,1);ox.fillStyle=rg(l.d);ox.fillRect(cx,hh+1,1,3);ox.fillStyle=rg(l.t);ox.fillRect(cx,hh+4,1,lh-hh-4);
if(h(wx*3+li*997)<.1){ox.globalAlpha=.55;ox.fillStyle='#000';ox.fillRect(cx,hh+5+(h(wx*11+li)*10|0),1,1);ox.globalAlpha=1}
if(li>0&&h(wx*5+li*31)<.035){ox.fillStyle='#5a3c28';ox.fillRect(cx,hh-4,1,4);ox.fillStyle=rg([40+li*14,100+li*18,56]);ox.fillRect(cx-2,hh-7,5,3);ox.fillRect(cx-1,hh-9,3,2)}}});
for(let i=0;i<26;i++){const px=md(h(i+70)*lw+Math.sin(T*.6+i)*4,lw)|0,py=md(h(i+90)*lh-T*(1+h(i+3)*2),lh)|0;ox.fillStyle='rgba(216,180,254,'+(.4+.6*Math.abs(Math.sin(T*2+i)))+')';ox.fillRect(px,py,1,1)}
x.imageSmoothingEnabled=false;x.drawImage(o,0,0,lw*s,lh*s)}
function frame(n){const dt=Math.min(.05,(n-last)/1000);last=n;T+=dt*SP;draw();raf=requestAnimationFrame(frame)}
size();raf=requestAnimationFrame(frame);addEventListener('resize',size);
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}})})();