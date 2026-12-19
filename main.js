document.documentElement.classList.add("js");
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],src=f=>encodeURI(f);
const isVid=f=>/\.(mp4|webm|mov)$/i.test(f);
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion: reduce)").matches;

/* hero name: letters rise in one by one and lift on hover */
const nm=$("#name");nm.setAttribute("aria-label",nm.textContent);
nm.innerHTML=[...nm.textContent].map((c,i)=>`<span class="ch" aria-hidden="true" style="--i:${i}">${c===" "?"&nbsp;":c}</span>`).join("");

/* marquee: duplicate the track so it loops seamlessly */
const tr=$(".track");tr.innerHTML+=tr.innerHTML;

/* projects: tabs, cards, detail window */
const grid=$("#grid"),tabs=$("#tabs"),dlg=$("#dlg");
const mc=document.createElement("div");dlg.prepend(mc); /* holds the cover image above the title */
function show(i){
  $$("#tabs button").forEach((b,j)=>b.setAttribute("aria-selected",i===j));
  grid.innerHTML="";let n=0;
  P.forEach((p,k)=>{if(p.c!==i)return;const th=p.cover||(p.img&&p.img[0]);
    const b=document.createElement("button");b.className="card";b.style.setProperty("--i",n++);
    b.innerHTML=`<div class="thumb">${th?(isVid(th)?`<video src="${src(th)}" autoplay muted loop playsinline preload="auto"></video>`:`<img src="${src(th)}" alt="" loading="lazy">`):`<i>${p.t[0]}</i>`}<span class="go">↗</span></div><div class="cbody"><h3>${p.t}</h3><p>${p.d}</p>${p.s?`<span class="badge">${p.s}</span>`:""}</div>`;
    b.onclick=()=>openP(k);grid.appendChild(b);});
}
C.forEach((n,i)=>{const b=document.createElement("button");b.textContent=n;b.setAttribute("role","tab");b.onclick=()=>show(i);tabs.appendChild(b);});
show(0);
function openP(k){const p=P[k],sec=(h,v)=>v?`<h4>${h}</h4><p>${v}</p>`:"";
  mc.innerHTML=p.cover?(isVid(p.cover)?`<video class="cover" src="${src(p.cover)}" autoplay controls playsinline preload="auto"></video>`:`<img class="cover" src="${src(p.cover)}" alt="${p.t} cover">`):"";$("#dc").textContent=C[p.c];$("#dt").textContent=p.t;
  $("#db").innerHTML=(p.s?`<span class="badge" style="display:inline-block;margin-top:6px">${p.s}</span>`:"")+
    `<p style="margin-top:16px">${p.d}</p>`+sec("Objective",p.o)+sec("Results",p.res)+sec("My role",p.role)+sec("Team",p.team)+sec("Tools",p.tools&&p.tools.join(", "))+
    (p.img?`<h4>Gallery</h4><div class="cwrap"><div class="car" tabindex="0">${p.img.map(f=>`<img src="${src(f)}" alt="${p.t} preview" loading="lazy">`).join("")}</div>${p.img.length>1?`<button class="cb" data-d="-1" aria-label="Previous image">‹</button><button class="cb" data-d="1" aria-label="Next image">›</button>`:""}</div>`:"")+
    (p.l?`<div class="links">${p.l.map(x=>`<a class="btn ghost" href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join("")}</div>`:"");
  dlg.showModal();dlg.scrollTop=0;
  const v=mc.querySelector("video");if(v)v.play().catch(()=>{v.muted=true;v.play().catch(()=>{});});}
$("#close").onclick=()=>dlg.close();
dlg.addEventListener("close",()=>{mc.innerHTML="";});
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close();
  const a=e.target.closest(".cb");if(a){const c=a.parentElement.querySelector(".car");c.scrollBy({left:a.dataset.d*c.clientWidth*.8,behavior:"smooth"});}});

/* scroll: progress bar, reveal-on-scroll, active nav link */
const bar=$("#bar");
addEventListener("scroll",()=>{bar.style.width=scrollY/(document.documentElement.scrollHeight-innerHeight)*100+"%";},{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
$$(".rv").forEach(el=>io.observe(el));
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$("nav a").forEach(a=>a.toggleAttribute("aria-current",a.getAttribute("href")==="#"+e.target.id));}),{rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s=>spy.observe(s));

/* desktop-only touches: follower cursor, magnetic buttons, hero parallax */
if(fine){
  document.body.classList.add("cx");
  const ring=$("#ring"),dot=$("#dot");let x=0,y=0,rx=0,ry=0;
  addEventListener("mousemove",e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`;});
  (function loop(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop);})();
  document.addEventListener("mouseover",e=>{
    ring.classList.toggle("view",!!e.target.closest(".card"));
    ring.classList.toggle("on",!!e.target.closest("a,button,.xr,.rows li,.chips li,.hc div,input,textarea")&&!e.target.closest(".card"));});
  $$(".mag").forEach(b=>{
    b.addEventListener("mousemove",e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.35}px)`;});
    b.addEventListener("mouseleave",()=>b.style.transform="");});
  const hero=$("#home");
  hero.addEventListener("mousemove",e=>{const mx=e.clientX/innerWidth-.5,my=e.clientY/innerHeight-.5;
    $$("#device [data-d]").forEach(g=>{const d=+g.dataset.d;g.style.transform=`translate(${mx*d}px,${my*d}px)`;});});
}

/* theme (keeps the original "theme" storage key) */
const root=document.documentElement,tg=$("#darkToggle");
function setTheme(t){root.dataset.theme=t;tg.textContent=t==="dark"?"☀":"☾";}
let saved=null;try{saved=localStorage.getItem("theme");}catch(e){}
setTheme(saved||"light");
tg.onclick=()=>{const t=root.dataset.theme==="dark"?"light":"dark";setTheme(t);try{localStorage.setItem("theme",t);}catch(e){}};

/* mobile menu */
const nav=$("#nav"),mb=$("#menu");
function menu(o){nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",o);mb.textContent=o?"Close":"Menu";}
mb.onclick=()=>menu(!nav.classList.contains("open"));
nav.onclick=e=>{if(e.target.tagName==="A")menu(false);};

/* contact: opens the visitor's email app addressed to you */
$("#form").onsubmit=e=>{e.preventDefault();const f=e.target,n=$("#note");
  if(!CONTACT_EMAIL){n.textContent="The contact form is not connected yet. Please check back soon.";return;}
  location.href=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Portfolio message from "+f.name.value)}&body=${encodeURIComponent(f.msg.value+"\n\n"+f.name.value+" ("+f.email.value+")")}`;
  n.textContent="Opening your email app to send the message.";};
