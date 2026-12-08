/* Tema festivo · Asesoría y Análisis. Solo se carga en temporada (ver fragmento en cada página). */
(() => {
  const root = document.documentElement, NY = root.classList.contains('xm-ny');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let off = /[?&]navidad=0/.test(location.search);
  try { if (localStorage.getItem('aya-xmas') === 'off') off = true; } catch (e) {}
  if (off) root.classList.add('xm-off');
  const $ = (s, r = document) => r.querySelector(s);
  const mk = (tag, cls, html) => { const e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e; };
  const STAR = '<svg viewBox="0 0 24 24" fill="#ffd166"><path d="M12 1.5l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z"/></svg>';

  document.querySelectorAll('.grid4 > a').forEach(a => a.classList.add('xm-card'));

  /* ---- topbar ---- */
  const top = $('.topbar');
  if (top) top.insertBefore(mk('span', 'xm xm-top', (NY ? '¡Feliz Año Nuevo!' : 'Felices fiestas')), top.firstChild);

  /* ---- luces en el menú ---- */
  const nav = $('#nav');
  const lights = mk('div', 'xm xm-lights');
  if (nav) nav.appendChild(lights);
  const COLORS = (NY ? ['#ffd166', '#4d9fff', '#ffffff', '#ffb347'] : ['#ff4d5e', '#ffd166', '#3ddc97', '#4d9fff']);
  const buildLights = () => {
    const w = innerWidth, seg = Math.max(120, w / 11), n = Math.ceil(w / seg), sag = 30;
    let wire = `M0,2`, bulbs = '';
    let k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * seg, x1 = x0 + seg, cx = x0 + seg / 2;
      wire += ` Q${cx},${2 + sag * 2} ${x1},2`;
      [.2, .5, .8].forEach(t => {
        const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
        const y = (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * (2 + sag * 2) + t * t * 2;
        const dx = 2 * (1 - t) * (cx - x0) + 2 * t * (x1 - cx), dy = 2 * (1 - t) * (2 + sag * 2 - 2) + 2 * t * (2 - (2 + sag * 2));
        const ang = Math.atan2(dy, dx) * 180 / Math.PI;
        const c = COLORS[k % 4];
        bulbs += `<g class="xm-b" style="--d:${(k * .37 % 2.4).toFixed(2)}s;--c:${c}" transform="translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${(ang * .55).toFixed(1)})">
          <rect x="-2.6" y="-1" width="5.2" height="6" rx="1" fill="#2a2f3a"/><ellipse cx="0" cy="11" rx="4.6" ry="7" fill="${c}"/><ellipse cx="-1.4" cy="8.6" rx="1.2" ry="2.2" fill="#fff" opacity=".7"/></g>`;
        k++;
      });
    }
    lights.innerHTML = `<svg viewBox="0 0 ${w} 56" preserveAspectRatio="none" aria-hidden="true"><path class="xm-wire" d="${wire}"/>${bulbs}</svg>`;
  };
  buildLights();
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(buildLights, 150); });

  /* ---- logo festivo: solo mientras dure el tema; el logo normal queda intacto en la página ---- */
  const nbImg = $('.nb img');
  const FEST = (NY ? '/navidad/logo-ano-nuevo.jpg' : '/navidad/logo-navidad.jpg');
  const logos = nbImg ? [...document.querySelectorAll('img')].filter(i => i.getAttribute('src') === nbImg.getAttribute('src')) : [];
  logos.forEach(i => { i.dataset.orig = i.getAttribute('src'); });
  const setLogo = (on) => logos.forEach(i => { if (on) { i.src = FEST; i.classList.add('xm-logo'); if(i.closest('#nav'))i.classList.add('xm-logo-nav'); } else { i.src = i.dataset.orig; i.classList.remove('xm-logo','xm-logo-nav'); } });
  setLogo(!off);

  /* ---- hero ---- */
  const hero = $('body > section, body > .ph');
  if (hero) {
    hero.appendChild(mk('div', 'xm xm-glow'));
    const fh = Math.min(1, Math.max(.45, (hero.offsetHeight - 30) / 280));
    const bb = mk('div', 'xm xm-baubles');
    [[70, 70, 34, (NY ? '#ffd166' : '#ff5468'), (NY ? '#b8841f' : '#9c1224'), 5.2, '-.4s'], [190, 150, 44, '#ffe08a', '#c58d12', 6.4, '-1.6s'], [315, 96, 36, '#7db8ff', '#1a4fb0', 5.8, '-.9s'],
     [430, 190, 50, (NY ? '#ffd166' : '#ff5468'), (NY ? '#b8841f' : '#9c1224'), 7.0, '-2.4s'], [560, 120, 38, '#e9f2ff', '#8aa3c4', 6.0, '-3.1s'], [680, 62, 30, '#ffe08a', '#c58d12', 5.0, '-1.1s']
    ].forEach(([r, len, s, c1, c2, dur, dl]) => {
      const b = mk('div', 'xm-bb'); b.style.cssText = `right:${r}px;--len:${Math.round(len * fh)}px;--s:${Math.round(s * Math.max(.7, fh))}px;--c1:${c1};--c2:${c2};--dur:${dur}s;--dl:${dl}`;
      bb.appendChild(b);
    });
    hero.appendChild(bb);
    const h1 = $('h1', hero), content = h1 && h1.parentElement;
    if (content) content.insertBefore(mk('div', 'xm xm-greet', `${STAR}<span>${NY ? '¡Feliz Año Nuevo 2027!' : 'Felices fiestas'} · les desea Asesoría y Análisis</span>`), content.firstChild);
    const mq = hero.nextElementSibling; if (mq && /marquee/.test(mq.innerHTML)) mq.classList.add('xm-marq');
  }


  /* ---- guirnalda sobre las tarjetas ---- */
  const grid = $('.grid4');
  if (grid) {
    const host = grid.parentElement; host.style.position = 'relative';
    const g = mk('div', 'xm xm-garland'); host.appendChild(g);
    const BOW = '<g><path d="M0,0C-9,-13 -23,-9 -21,1C-19,9 -7,6 0,0Z" fill="#d62839"/><path d="M0,0C9,-13 23,-9 21,1C19,9 7,6 0,0Z" fill="#b81d2e"/><path d="M-1,2L-9,19L-3,16L0,22Z" fill="#a81d2d"/><path d="M1,2L9,19L3,16L0,22Z" fill="#c4263a"/><circle r="4.4" fill="#ff5468"/></g>';
    const buildG = () => {
      const gr = grid.getBoundingClientRect(), hr = host.getBoundingClientRect();
      const cards = [...grid.children].filter(c => Math.abs(c.getBoundingClientRect().top - grid.children[0].getBoundingClientRect().top) < 8);
      g.style.cssText = `left:${gr.left - hr.left}px;top:${gr.top - hr.top - 34}px;width:${gr.width}px;height:120px`;
      const y0 = 30, sag = 46; let s = '', b = '', k = 0, bows = '';
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect(), x0 = r.left - gr.left + 3, x1 = r.right - gr.left - 3, cx = (x0 + x1) / 2;
        const d = `M${x0},${y0} Q${cx},${y0 + sag * 2} ${x1},${y0}`;
        s += `<path class="xm-rope" d="${d}"/><path class="xm-needles" d="${d}"/><path class="xm-gl" d="${d}"/>`;
        [.12, .27, .42, .58, .73, .88].forEach((t, q) => {
          const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0;
          if (q % 2 === 0) b += `<circle cx="${x.toFixed(1)}" cy="${(y + 4).toFixed(1)}" r="3.6" fill="#e0243a"/><circle cx="${(x - 1).toFixed(1)}" cy="${(y + 3).toFixed(1)}" r="1" fill="#fff" opacity=".7"/>`;
          else { const c2 = COLORS[k++ % 4]; b += `<g class="xm-b" style="--d:${(k * .41 % 2.4).toFixed(2)}s;--c:${c2}" transform="translate(${x.toFixed(1)},${(y + 3).toFixed(1)})"><rect x="-2.4" y="0" width="4.8" height="5" rx="1" fill="#2a2f3a"/><ellipse cx="0" cy="11" rx="4.4" ry="6.6" fill="${c2}"/><ellipse cx="-1.3" cy="8.8" rx="1.1" ry="2" fill="#fff" opacity=".7"/></g>`; }
        });
        bows += `<g transform="translate(${(i === 0 ? x0 : x1 - (i < cards.length - 1 ? 0 : 0)).toFixed(1)},${y0 - 1})">${i === 0 ? BOW : ''}</g>`;
        bows += `<g transform="translate(${x1.toFixed(1)},${y0 - 1})">${BOW}</g>`;
      });
      g.innerHTML = `<svg width="100%" height="120" viewBox="0 0 ${gr.width.toFixed(0)} 120" preserveAspectRatio="xMinYMin meet" overflow="visible" aria-hidden="true">${s}${b}${bows}</svg>`;
    };
    buildG(); addEventListener('load', () => setTimeout(buildG, 300)); setTimeout(buildG, 900);
    let gt; addEventListener('resize', () => { clearTimeout(gt); gt = setTimeout(buildG, 150); });
  }

  /* ---- nieve de cristales ---- */
  const cv = mk('canvas', 'xm xm-snow'); document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W, H, dpr = Math.min(2, devicePixelRatio || 1), flakes = [];
  const size = () => {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.max(55, Math.min(120, Math.round(W / 13)));
    while (flakes.length < n) flakes.push(spawn(true));
    flakes.length = n;
  };
  const spawn = (any) => {
    const r = 1.1 + Math.pow(Math.random(), 2.2) * 4.6;
    return { x: Math.random() * W, y: any ? Math.random() * H : -10, r, vy: .28 + r * .2 + Math.random() * .25, ph: Math.random() * 6.28, sw: .3 + Math.random() * .9,
      rot: Math.random() * 6.28, vr: (Math.random() - .5) * .014, crystal: r > 3.1 };
  };
  const crystal = (f) => {
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
    const L = f.r * 2.1;
    const arms = () => { for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.moveTo(0, 0); ctx.lineTo(L, 0); ctx.moveTo(L * .55, 0); ctx.lineTo(L * .8, L * .22); ctx.moveTo(L * .55, 0); ctx.lineTo(L * .8, -L * .22); } };
    ctx.beginPath(); arms(); ctx.strokeStyle = 'rgba(40,110,230,.32)'; ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.stroke();
    ctx.beginPath(); arms(); ctx.strokeStyle = 'rgba(245,250,255,.98)'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.restore();
  };
  let last = performance.now(), wind = 0, lastY = scrollY;
  const loop = (t) => {
    requestAnimationFrame(loop);
    if (document.hidden || root.classList.contains('xm-off')) { last = t; return; }
    const dt = Math.min(2.2, (t - last) / 16.7); last = t;
    const sv = scrollY - lastY; lastY = scrollY; wind += (Math.max(-3, Math.min(3, sv * .06)) - wind) * .05;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.vy * dt; f.ph += .012 * dt; f.x += (Math.sin(f.ph) * f.sw * .5 + wind * f.r * .25) * dt; f.rot += f.vr * dt;
      if (f.y > H + 12) { Object.assign(f, spawn(false)); f.x = Math.random() * W; }
      if (f.x < -12) f.x = W + 8; else if (f.x > W + 12) f.x = -8;
      if (f.crystal) crystal(f);
      else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fillStyle = 'rgba(248,252,255,.95)'; ctx.fill(); ctx.strokeStyle = 'rgba(40,110,230,.28)'; ctx.lineWidth = .8; ctx.stroke(); }
    }
  };
  size(); addEventListener('resize', size);
  if (!reduce) requestAnimationFrame(loop);

  /* ---- interruptor ---- */
  const tg = mk('button', 'xm xm-toggle', `${STAR}<span>${NY ? 'Tema Año Nuevo' : 'Tema navideño'}</span>`);
  tg.type = 'button'; tg.setAttribute('aria-pressed', String(!off));
  tg.style.display = 'flex';
  tg.addEventListener('click', () => {
    const on = root.classList.toggle('xm-off');
    setLogo(!on);
    tg.setAttribute('aria-pressed', String(!on));
    try { localStorage.setItem('aya-xmas', on ? 'off' : 'on'); } catch (e) {}
  });
  document.body.appendChild(tg);
  tg.classList.remove('xm'); // el botón siempre visible
})();

(function(){
 if(!document.documentElement.classList.contains('xm-ny'))return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches; if(reduce)return;
 const hero=document.querySelector('body > section, body > .ph'); const GOLD=['#ffd166','#ffb347','#fff3c4','#ffe08a'],MIX=['#ffd166','#4d9fff','#ffffff','#9ad0ff','#f4c752'];
 // ---- fuegos artificiales dentro del hero
 if(hero){
  const cv=document.createElement('canvas');cv.className='xm xm-fw';hero.style.position=hero.style.position||'relative';hero.appendChild(cv);
  const x=cv.getContext('2d');let W,H,P=[],R=[];
  const rs=()=>{const r=hero.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=cv.width=r.width*d;H=cv.height=r.height*d;cv.style.width=r.width+'px';cv.style.height=r.height+'px';x.setTransform(d,0,0,d,0,0);W/=d;H/=d};rs();addEventListener('resize',rs);
  const burst=(bx,by,cols)=>{const n=70+Math.random()*40|0,col=cols[Math.random()*cols.length|0],ring=Math.random()<.4;
   for(let i=0;i<n;i++){const a=i/n*6.283+Math.random()*.1,s=ring?3.4:(1.2+Math.random()*3.6);P.push({x:bx,y:by,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,c:Math.random()<.25?'#fff':col,t:[]})}};
  const launch=()=>{const bx=W*(.12+Math.random()*.8),by=H*(.18+Math.random()*.4);R.push({x:bx,y:H,ty:by,vy:-7-Math.random()*2,c:GOLD})};
  let last=0;const tick=(t)=>{x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
   if(t-last>1100){last=t;launch();if(Math.random()<.5)setTimeout(launch,250)}
   R=R.filter(r=>{r.y+=r.vy;r.vy*=.985;x.fillStyle='#ffe9b0';x.beginPath();x.arc(r.x,r.y,1.8,0,6.3);x.fill();if(r.y<=r.ty||r.vy>-1.5){burst(r.x,r.y,Math.random()<.5?GOLD:MIX);return false}return true});
   P=P.filter(p=>{p.t.push([p.x,p.y]);if(p.t.length>6)p.t.shift();p.vx*=.97;p.vy=p.vy*.97+.045;p.x+=p.vx;p.y+=p.vy;p.l-=.011;if(p.l<=0)return false;
    x.strokeStyle=p.c;x.globalAlpha=Math.max(p.l,0);x.lineWidth=2;x.beginPath();p.t.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();return true});
   x.globalAlpha=1;requestAnimationFrame(tick)};
  [0,350,800].forEach((d,i)=>setTimeout(()=>{launch()},d+80));requestAnimationFrame(tick);
 }
 // ---- confeti (reemplaza la nieve)
 const c2=document.createElement('canvas');c2.className='xm xm-conf';document.body.appendChild(c2);const y=c2.getContext('2d');let w,h;
 const rz=()=>{w=c2.width=innerWidth;h=c2.height=innerHeight};rz();addEventListener('resize',rz);
 const C=Array.from({length:55},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,s:4+Math.random()*5,v:.5+Math.random()*1.1,r:Math.random()*6,vr:(Math.random()-.5)*.1,c:MIX[Math.random()*5|0],sw:Math.random()*6}));
 (function f(){y.clearRect(0,0,w,h);C.forEach(p=>{p.y+=p.v;p.sw+=.03;p.x+=Math.sin(p.sw)*.6;p.r+=p.vr;if(p.y>h+10){p.y=-10;p.x=Math.random()*w}
  y.save();y.translate(p.x,p.y);y.rotate(p.r);y.fillStyle=p.c;y.globalAlpha=.85;y.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);y.restore()});requestAnimationFrame(f)})();
})();
