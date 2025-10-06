
    /* ************ Sample image data ************ */
    const IMAGES = [
      {id:1, title:'Misty Mountains', cat:'nature', src:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop&ixlib=rb-4.0.3&s=1'},
      {id:2, title:'City Lines', cat:'architecture', src:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1400&auto=format&fit=crop'},
      {id:3, title:'Serene Lake', cat:'nature', src:'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop'},
      {id:4, title:'Abstract Colors', cat:'abstract', src:'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1400&auto=format&fit=crop'},
      {id:5, title:'Old Alley', cat:'architecture', src:'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1400&auto=format&fit=crop'},
      {id:6, title:'Smiling Stranger', cat:'people', src:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop'},
      {id:7, title:'Forest Trail', cat:'nature', src:'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1400&auto=format&fit=crop'},
      {id:8, title:'Modern Bridge', cat:'architecture', src:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1400&auto=format&fit=crop'},
      {id:9, title:'Portrait Study', cat:'people', src:'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?q=80&w=1400&auto=format&fit=crop'},
      {id:10, title:'Color Splash', cat:'abstract', src:'https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb?q=80&w=1400&auto=format&fit=crop'},
      {id:11, title:'Coastline', cat:'nature', src:'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1400&auto=format&fit=crop'},
      {id:12, title:'Urban Night', cat:'architecture', src:'https://images.unsplash.com/photo-1499346030926-9a72daac6c63?q=80&w=1400&auto=format&fit=crop'},
    ];

    /* State */
    let currentIndex = 0;
    let visibleItems = [];
    let captionsOn = true;
    let activeEffect = 'none';

    const gallery = document.getElementById('gallery');
    const visibleCount = document.getElementById('visibleCount');
    const lightbox = document.getElementById('lightbox');
    const lbImageWrap = document.getElementById('lbImageWrap');
    const lbTitle = document.getElementById('lbTitle');
    const lbDesc = document.getElementById('lbDesc');
    const lbClose = document.getElementById('lbClose');
    const lbPrev = document.getElementById('lbPrev');
    const lbNext = document.getElementById('lbNext');

    /* Render gallery */
    function renderGallery(items){
      gallery.innerHTML = '';
      items.forEach((it, idx) => {
        const fig = document.createElement('figure');
        fig.className = 'card-figure';
        fig.setAttribute('tabindex','0');
        fig.dataset.index = idx;
        fig.dataset.id = it.id;
        fig.dataset.category = it.cat;

        // image
        const img = document.createElement('img');
        img.loading = 'lazy';
        img.src = it.src;
        img.alt = it.title;

        // overlay meta
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.innerHTML = `<div class=\"meta\"><h6>${escapeHtml(it.title)}</h6><p>${escapeHtml(it.cat)}</p></div>`;

        fig.appendChild(img);
        if (captionsOn) fig.appendChild(overlay);

        // click -> open lightbox
        fig.addEventListener('click', () => openLightbox(idx));
        fig.addEventListener('keydown', (e) => { if(e.key==='Enter') openLightbox(idx); });

        gallery.appendChild(fig);
      });

      visibleCount.textContent = items.length;

      // apply effect classes and animate in
      applyEffectClass(activeEffect);
      gsap.fromTo(Array.from(gallery.children), {y:20, opacity:0, scale:0.98},{y:0, opacity:1, scale:1, stagger:0.06, ease:'power3.out', duration:0.6});
    }

    function escapeHtml(s){ return (s+'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[c]); }

    /* Initial filter = all */
    visibleItems = IMAGES.slice();
    renderGallery(visibleItems);

    /* Category filtering */
    document.querySelectorAll('[data-filter]').forEach(btn => {
      btn.addEventListener('click', (e)=>{
        const filter = btn.dataset.filter;
        document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        if(filter === 'all'){ visibleItems = IMAGES.slice(); }
        else { visibleItems = IMAGES.filter(x=> x.cat === filter); }
        renderGallery(visibleItems);
      });
    });

    // effect buttons
    document.querySelectorAll('[data-effect]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('[data-effect]').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
        activeEffect = btn.dataset.effect;
        applyEffectClass(activeEffect);
      });
    });

    function applyEffectClass(effect){
      gallery.querySelectorAll('.card-figure img').forEach(img=>{
        img.style.filter = '';
        img.style.mixBlendMode = '';
        if(effect === 'bw') img.style.filter = 'grayscale(100%) contrast(1.05)';
        if(effect === 'warm') img.style.filter = 'sepia(0.18) saturate(1.15) contrast(1.02)';
        if(effect === 'cool') img.style.filter = 'saturate(0.95) hue-rotate(200deg)';
      });
    }

    // toggle captions
    document.getElementById('toggleCaptions').addEventListener('click', (e)=>{
      captionsOn = !captionsOn; renderGallery(visibleItems);
    });

    document.getElementById('resetFilter').addEventListener('click', ()=>{
      document.querySelector('[data-filter="all"]').click();
    });

    // shuffle
    document.getElementById('shuffleBtn').addEventListener('click', ()=>{
      visibleItems = shuffleArray(visibleItems.slice()); renderGallery(visibleItems);
    });

    function shuffleArray(a){
      for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a;
    }

    /* Lightbox functions */
    function openLightbox(idx){
      currentIndex = idx;
      const item = visibleItems[currentIndex];
      if(!item) return;
      lbTitle.textContent = item.title;
      lbDesc.textContent = item.cat;

      lbImageWrap.innerHTML = '';
      const img = document.createElement('img'); img.src = item.src; img.alt = item.title;
      lbImageWrap.appendChild(img);

      // gsap animation on open
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden','false');
      gsap.fromTo('.lightbox-img', {scale:0.96, opacity:0},{scale:1, opacity:1, duration:0.45, ease:'expo.out'});
      gsap.fromTo(lbImageWrap.querySelector('img'), {y:30, opacity:0},{y:0, opacity:1, duration:0.6, ease:'power3.out'});

      // prefetch next image -- create an Image object
      const nextItem = visibleItems[(currentIndex+1)%visibleItems.length];
      if(nextItem){ const p = new Image(); p.src = nextItem.src; }
    }

    function closeLightbox(){
      gsap.to('.lightbox-img', {scale:0.98, opacity:0, duration:0.25, ease:'power2.in', onComplete: ()=>{
        lightbox.classList.remove('open');
        lightbox.setAttribute('aria-hidden','true');
        lbImageWrap.innerHTML = '';
      }});
    }

    function showPrev(){ currentIndex = (currentIndex-1 + visibleItems.length) % visibleItems.length; openLightbox(currentIndex); }
    function showNext(){ currentIndex = (currentIndex+1) % visibleItems.length; openLightbox(currentIndex); }

    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', (e)=>{ e.stopPropagation(); showPrev(); });
    lbNext.addEventListener('click', (e)=>{ e.stopPropagation(); showNext(); });

    // click outside to close
    lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) closeLightbox(); });

    // keyboard navigation
    document.addEventListener('keydown', (e)=>{
      if(lightbox.classList.contains('open')){
        if(e.key === 'Escape') closeLightbox();
        if(e.key === 'ArrowLeft') showPrev();
        if(e.key === 'ArrowRight') showNext();
      }
    });

    // accessible focus trap minimal (push focus into close button)
    lightbox.addEventListener('keydown', (e)=>{
      if(e.key === 'Tab'){
        e.preventDefault(); lbClose.focus();
      }
    });

    /* small UX polish: keyboard nav for gallery focus */
    gallery.addEventListener('keydown', (e)=>{
      const el = document.activeElement;
      if(!el || !el.matches('.card-figure')) return;
      if(e.key === 'ArrowRight'){
        const next = el.nextElementSibling; if(next) next.focus();
      }
      if(e.key === 'ArrowLeft'){
        const prev = el.previousElementSibling; if(prev) prev.focus();
      }
    });

    // ensure images are responsive (optional: replace with srcset in production)

    /* Helper: basic mobile swipe support for lightbox */
    (function addSwipe(){
      let startX = 0, startY=0; const wrap = document.querySelector('.lightbox-img');
      if(!wrap) return; // not rendered yet
      wrap.addEventListener('touchstart', (e)=>{ const t = e.touches[0]; startX = t.clientX; startY = t.clientY; });
      wrap.addEventListener('touchend', (e)=>{
        const t = e.changedTouches[0]; const dx = t.clientX - startX; const dy = t.clientY - startY;
        if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){
          if(dx<0) showNext(); else showPrev();
        }
      });
    })();

    // small entrance animation for header
    gsap.from('.brand', {y:-8, opacity:0, duration:0.8, ease:'power3.out'});
