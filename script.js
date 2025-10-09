
    /* ---------- SAMPLE DATA (24 IMAGES from Unsplash) ---------- */
    const IMAGES = [
      {id:1,src:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',title:'Misty Mountains',desc:'Nature • early morning',cat:'nature'},
      {id:2, src:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80', title:'Mountain Sunrise', desc:'Nature • early morning', cat:'nature'},
      {id:3,src:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',title:'Forest Stream',desc:'Nature • flowing water',cat:'nature'},
      {id:4,src:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',title:'Lake Reflection',desc:'Nature • calm',cat:'nature'},

      {id:5, src:'https://images.unsplash.com/photo-1518176258769-f227c798150e?auto=format&fit=crop&w=1600&q=80', title:'River in Forest', desc:'Nature • tranquil waters', cat:'nature'},
      {id:6,src:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',title:'Desert Curve',desc:'Abstract • dunes',cat:'abstract'},
      {id:7, src:'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1600&q=80', title:'Happy Child', desc:'People • playful moment', cat:'people'},
      {id:8,src:'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80',title:'Glass Tower',desc:'Architecture • reflections',cat:'architecture'},

      {id:9,src:'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=1600&q=80',title:'Portrait Smile',desc:'People • candid moment',cat:'people'},
      {id:10,src:'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=1600&q=80',title:'Laugh',desc:'People • joy',cat:'people'},
      {id:11, src:'https://images.unsplash.com/photo-1505685296765-3a2736de412f?auto=format&fit=crop&w=1600&q=80', title:'Color Explosion', desc:'Abstract • geometric design', cat:'abstract'},
      {id:12,src:'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?auto=format&fit=crop&w=1600&q=80',title:'Street Vendor',desc:'People • city life',cat:'people'},

       {id:13,src:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80',title:'Pattern Play',desc:'Abstract • textures',cat:'abstract'},
      {id:14,src:'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1600&q=80',title:'Abstract Lines',desc:'Abstract • color blocks',cat:'abstract'},
      {id:15,src:'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80',title:'Color Wash',desc:'Abstract • paint',cat:'abstract'},
      {id:16,src:'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1600&q=80',title:'Smoke & Light',desc:'Abstract • atmosphere',cat:'abstract'},

      {id:17,src:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',title:'Mountain Mirror',desc:'Nature • high peaks',cat:'nature'},
      {id:18,src:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',title:'Coastal Cliffs',desc:'Nature • seaside',cat:'nature'},
      {id:19,src:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=80',title:'Autumn Path',desc:'Nature • foliage',cat:'nature'},
      {id:20, src:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80', title:'Sunset Valley', desc:'Nature • golden hour', cat:'nature'},


    
      {id:21, src:'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1600&q=80', title:'Urban Angles', desc:'Architecture • city geometry', cat:'architecture'},
      {id:22,src:'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80',title:'Rooftop City',desc:'Architecture • skyline',cat:'architecture'},
      {id:23,src:'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1600&q=80',title:'Eyes',desc:'People • portrait',cat:'people'},
      {id:24, src:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?auto=format&fit=crop&w=1600&q=80', title:'Modern Facade', desc:'Architecture • sleek design', cat:'architecture'}

    ];

    /* ---------- STATE ---------- */
    let currentEffect = 'none';
    let showCaptions = true;
    let activeFilter = 'all';
    let filteredList = IMAGES.slice();
    let currIndex = 0;

    /* ---------- ELEMENTS ---------- */
    const gallery = document.getElementById('gallery');
    const visibleCount = document.getElementById('visibleCount');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const toggleCaptions = document.getElementById('toggleCaptions');
    const resetFilter = document.getElementById('resetFilter');

    const lb = document.getElementById('lightbox');
    const lbImageWrap = document.getElementById('lbImageWrap');
    const lbTitle = document.getElementById('lbTitle');
    const lbDesc = document.getElementById('lbDesc');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');
    const lbClose = document.getElementById('lbClose');

    /* ---------- INIT ---------- */
    function renderGallery(list){
      gallery.innerHTML = '';
      list.forEach((it, i)=>{
        const card = document.createElement('div');
        card.className = 'card-figure';
        card.setAttribute('tabindex','0');
        card.dataset.index = i;
        card.dataset.cat = it.cat;

        card.innerHTML = `
          <div style="position:relative;height:100%">
            <img loading="lazy" src="${it.src}" alt="${it.title}">
            <div class="shimmer"></div>
            ${showCaptions?`<div class="caption-badge">${it.cat.toUpperCase()}</div>`:``}
            <div class="overlay">
              <div class="meta">
                <h6>${it.title}</h6>
                <p>${it.desc}</p>
              </div>
            </div>
          </div>`;

        // event open lightbox
        card.addEventListener('click', ()=>openLightbox(i, list));
        card.addEventListener('keydown', (e)=>{ if(e.key==='Enter') openLightbox(i,list); });

        gallery.appendChild(card);
      });

      applyEffect(currentEffect);
      animateIn();
      updateCount();
      attachHoverTilt();
      checkImageErrors();
    }

    function updateCount(){
      visibleCount.textContent = gallery.children.length;
      // quick pop animation
      gsap.fromTo(visibleCount,{scale:0.9,opacity:0.6},{scale:1,opacity:1,duration:0.5,ease:'elastic.out(1,0.6)'});
    }

    /* ---------- ANIMATION ---------- */
    function animateIn(){
      gsap.from('.card-figure',{y:20,opacity:0,stagger:0.06,duration:0.6,ease:'power3.out',overwrite:true});
    }

    function attachHoverTilt(){
      // remove previous listeners
      document.querySelectorAll('.card-figure').forEach(el=>{
        el.onmousemove = null; el.onmouseleave = null;

        el.onmousemove = (e)=>{
          const r = el.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          const rx = (py - 0.5) * 6; // tilt
          const ry = (px - 0.5) * -8;
          gsap.to(el,{rotationX:rx,rotationY:ry,scale:1.02,duration:0.4,ease:'power3.out'});
        };
        el.onmouseleave = ()=> gsap.to(el,{rotationX:0,rotationY:0,scale:1,duration:0.6,ease:'elastic.out(1,0.6)'});
      });
    }

    /* ---------- FILTERS & EFFECTS ---------- */
    document.querySelectorAll('[data-filter]').forEach(btn=>{
      btn.addEventListener('click',(e)=>{
        document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.dataset.filter;
        applyFilter();
      });
    });

    document.querySelectorAll('[data-effect]').forEach(b=>{
      b.addEventListener('click',()=>{
        document.querySelectorAll('[data-effect]').forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        currentEffect = b.dataset.effect;
        applyEffect(currentEffect);
      });
    });

    function applyFilter(){
      if(activeFilter==='all') filteredList = IMAGES.slice();
      else filteredList = IMAGES.filter(i=>i.cat===activeFilter);
      renderGallery(filteredList);
    }

    function applyEffect(effect){
      gallery.classList.remove('effect-bw','effect-warm','effect-cool');
      if(effect==='bw') gallery.classList.add('effect-bw');
      if(effect==='warm') gallery.classList.add('effect-warm');
      if(effect==='cool') gallery.classList.add('effect-cool');
    }

    /* ---------- SHUFFLE ---------- */
    shuffleBtn.addEventListener('click', ()=>{
      // simple Fisher-Yates
      for(let i=filteredList.length-1;i>0;i--){
        const j = Math.floor(Math.random()*(i+1));
        [filteredList[i],filteredList[j]] = [filteredList[j],filteredList[i]];
      }
      // playful tilt + scatter animation
      gsap.to('.card-figure',{rotation:()=>Math.random()*12-6,x:()=>Math.random()*20-10,y:()=>Math.random()*18-9,duration:0.6,stagger:0.02,ease:'power2.out'});
      setTimeout(()=>renderGallery(filteredList),420);
    });

    /* ---------- CAPTIONS & RESET ---------- */
    toggleCaptions.addEventListener('click',(e)=>{ e.preventDefault(); showCaptions = !showCaptions; renderGallery(filteredList); });
    resetFilter.addEventListener('click',(e)=>{ e.preventDefault(); document.querySelector('[data-filter="all"]').click(); document.querySelector('[data-effect="none"]').click(); });

    /* ---------- LIGHTBOX ---------- */
    function openLightbox(index, list){
      currIndex = index;
      const item = list[index];
      lbImageWrap.innerHTML = '';
      const img = document.createElement('img'); img.src = item.src; img.alt = item.title;
      lbImageWrap.appendChild(img);
      lbTitle.textContent = item.title; lbDesc.textContent = item.desc + ' • ' + item.cat;
      lb.classList.add('open'); lb.setAttribute('aria-hidden','false');
      // animate open
      gsap.fromTo('.lightbox-inner',{y:20,opacity:0},{y:0,opacity:1,duration:0.45,ease:'power3.out'});

      // keyboard focus
      document.addEventListener('keydown', lbKeyHandler);
    }

    function closeLightbox(){
      lb.classList.remove('open'); lb.setAttribute('aria-hidden','true');
      document.removeEventListener('keydown', lbKeyHandler);
    }

    function lbKeyHandler(e){
      if(e.key==='Escape') closeLightbox();
      if(e.key==='ArrowLeft') lbPrev.click();
      if(e.key==='ArrowRight') lbNext.click();
    }

    lbPrev.addEventListener('click', ()=>{
      const list = filteredList;
      currIndex = (currIndex - 1 + list.length) % list.length;
      cycleLightbox(currIndex,list,'left');
    });
    lbNext.addEventListener('click', ()=>{
      const list = filteredList;
      currIndex = (currIndex + 1) % list.length;
      cycleLightbox(currIndex,list,'right');
    });
    lbClose.addEventListener('click', closeLightbox);
    lb.addEventListener('click',(e)=>{ if(e.target===lb) closeLightbox(); });

    function cycleLightbox(index,list,dir){
      // Animate old image out then replace
      const out = lbImageWrap.querySelector('img');
      if(!out) return openLightbox(index,list);
      gsap.to(out,{x: dir==='right'? -80:80,opacity:0,duration:0.35,ease:'power2.in',onComplete:()=>{
        openLightbox(index,list);
      }});
    }
function openLightbox(index, list) {
  currIndex = index;
  const item = list[index];
  lbImageWrap.innerHTML = '';

  const img = document.createElement('img');
  img.alt = item.title || 'Image';
  img.style.maxWidth = '100%';
  img.style.maxHeight = '80vh';
  img.style.opacity = '0';

  // Preload and show
  const loader = document.createElement('div');
  loader.textContent = 'Loading...';
  loader.style.color = '#ccc';
  loader.style.fontSize = '1rem';
  loader.style.padding = '20px';
  lbImageWrap.appendChild(loader);

  // Handle load + error
  img.onload = () => {
    lbImageWrap.innerHTML = '';
    lbImageWrap.appendChild(img);
    gsap.to(img, { opacity: 1, duration: 0.4, ease: 'power2.out' });
  };
  img.onerror = () => {
    lbImageWrap.innerHTML = '<img src="https://images.unsplash.com/photo-1494475673543-6a6a27143b22?auto=format&fit=crop&w=800&q=80" alt="Fallback" style="max-width:100%;max-height:80vh;opacity:0.9">';
  };

  // Begin loading after assigning handlers
  img.src = item.src;

  // Update title/desc
  lbTitle.textContent = item.title || 'Untitled';
  lbDesc.textContent = `${item.desc || ''} • ${item.cat || ''}`;

  // Show modal container
  lb.classList.add('open');
  lb.setAttribute('aria-hidden', 'false');

  // Animate open
  gsap.fromTo(
    '.lightbox-inner',
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
  );

  document.addEventListener('keydown', lbKeyHandler);
}

function closeLightbox() {
  lb.classList.remove('open');
  lb.setAttribute('aria-hidden', 'true');
  document.removeEventListener('keydown', lbKeyHandler);
}

function cycleLightbox(index, list, dir) {
  const out = lbImageWrap.querySelector('img');
  if (!out) return openLightbox(index, list);

  gsap.to(out, {
    x: dir === 'right' ? -80 : 80,
    opacity: 0,
    duration: 0.35,
    ease: 'power2.in',
    onComplete: () => openLightbox(index, list),
  });
}

    /* ---------- INIT RENDER ---------- */
    renderGallery(filteredList);

    /* ---------- accessibility: keyboard on cards ---------- */
    // already added Enter handler on cards in renderGallery

    /* ---------- touch: basic swipe on lightbox ---------- */
    let startX = 0; let isTouching = false;
    lbImageWrap.addEventListener('touchstart', (e)=>{ startX = e.touches[0].clientX; isTouching=true; });
    lbImageWrap.addEventListener('touchmove', (e)=>{ if(!isTouching) return; const dx = e.touches[0].clientX - startX; lbImageWrap.style.transform = `translateX(${dx}px)`; });
    lbImageWrap.addEventListener('touchend', (e)=>{ if(!isTouching) return; const dx = (e.changedTouches[0].clientX - startX); lbImageWrap.style.transform=''; isTouching=false; if(dx>80) lbPrev.click(); else if(dx<-80) lbNext.click(); });

    /* ---------- IMAGE ERROR CHECK & fallback ---------- */
    function checkImageErrors(){
      document.querySelectorAll('.card-figure img').forEach(img=>{
        img.onerror = ()=>{
          // simple placeholder fallback from unsplash source
          img.onerror = null;
          img.src = 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1600&q=80';
        };
      });
    }

    /* ---------- end ---------- */
  