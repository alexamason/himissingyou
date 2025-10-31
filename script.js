(function(){
  const gallery = document.getElementById('gallery');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lb-img');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  let items = Array.from(gallery.querySelectorAll('.card'));
  let index = 0;

  function openAt(i){
    const node = items[i];
    if(!node) return;
    const img = node.querySelector('img');
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    lbCaption.textContent = node.querySelector('figcaption')?.textContent || '';
    index = i;
    lightbox.setAttribute('aria-hidden','false');
  }

  function close(){
    lightbox.setAttribute('aria-hidden','true');
    lbImg.src = '';
  }

  gallery.addEventListener('click', (e)=>{
    const card = e.target.closest('.card');
    if(!card) return;
    const i = items.indexOf(card);
    openAt(i);
  });

  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', ()=> openAt((index-1+items.length)%items.length));
  lbNext.addEventListener('click', ()=> openAt((index+1)%items.length));

  document.addEventListener('keydown', (e)=>{
    if(lightbox.getAttribute('aria-hidden')==='false'){
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowLeft') lbPrev.click();
      if(e.key === 'ArrowRight') lbNext.click();
    }
  });

  // If you add images dynamically later, re-sync items.
  window.refreshGallery = function(){ 
    items = Array.from(gallery.querySelectorAll('.card'));
    // re-bind aspect sync for new items
    items.forEach(card=>{
      const img = card.querySelector('img');
      if(!img) return;
      if(img.complete) syncAspect(img);
      else img.addEventListener('load', ()=> syncAspect(img));
    });
    // if helper exists, update show-more visibility
    if(typeof updateShowMoreVisibility === 'function') try{ updateShowMoreVisibility(); }catch(e){}
  }

  // Keep cards sized to the actual image aspect so iPhone photos (portrait/landscape)
  // fit naturally without distortion or awkward fixed cropping.
  function syncAspect(img){
    const card = img.closest('.card');
    if(!card) return;
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    if(w && h){
      // set aspect-ratio on the card to match the image
      try{ card.style.setProperty('aspect-ratio', `${w}/${h}`); }
      catch(e){}
    }
  }

  // initialize aspect sync for existing items
  items.forEach(card=>{
    const img = card.querySelector('img');
    if(!img) return;
    if(img.complete) syncAspect(img);
    else img.addEventListener('load', ()=> syncAspect(img));
  });

  // Show more / Show less control to present 2 rows x 3 columns by default
  const showMoreBtn = document.getElementById('show-more');
  const galleryGrid = document.getElementById('gallery');
  const EXP_KEY = 'gallery_expanded_v1';

  function applyExpanded(expanded){
    if(!galleryGrid || !showMoreBtn) return;
    if(expanded){
      galleryGrid.classList.remove('collapsed');
      showMoreBtn.setAttribute('aria-expanded','true');
      showMoreBtn.textContent = 'Show less';
    } else {
      galleryGrid.classList.add('collapsed');
      showMoreBtn.setAttribute('aria-expanded','false');
      showMoreBtn.textContent = 'Show more';
    }
  }

  // Hide the show-more button when there are <= 6 items and ensure grid shows all
  function updateShowMoreVisibility(){
    if(!showMoreBtn || !galleryGrid) return;
    if(items.length <= 6){
      showMoreBtn.style.display = 'none';
      galleryGrid.classList.remove('collapsed');
      showMoreBtn.setAttribute('aria-expanded','true');
    } else {
      showMoreBtn.style.display = '';
      // respect current stored state (applyExpanded already called during init)
    }
  }

  // init from localStorage (keep last choice)
  try{
    const saved = localStorage.getItem(EXP_KEY);
    applyExpanded(saved === 'true');
  }catch(e){ applyExpanded(false); }

  // After initial expanded state, hide the button if there are <= 6 items
  try{ updateShowMoreVisibility(); }catch(e){}

  if(showMoreBtn){
    showMoreBtn.addEventListener('click', ()=>{
      const currently = showMoreBtn.getAttribute('aria-expanded') === 'true';
      const next = !currently;
      applyExpanded(next);
      try{ localStorage.setItem(EXP_KEY, String(next)); }catch(e){}
    });
  }

  // Nickname toggle (personalization)
  const nickToggle = document.getElementById('nick-toggle');
  const nickEl = document.getElementById('nicknames');
  const NICK_KEY = 'gallery_show_nicknames_v1';

  function applyNickState(show){
    if(!nickEl || !nickToggle) return;
    nickEl.setAttribute('aria-hidden', show ? 'false' : 'true');
    nickToggle.setAttribute('aria-pressed', String(show));
    nickToggle.textContent = show ? 'Hide nicknames' : 'Show nicknames';
  }

  // Initialize from localStorage
  try{
    const saved = localStorage.getItem(NICK_KEY);
    applyNickState(saved === 'true');
  }catch(e){ applyNickState(false); }

  if(nickToggle){
    nickToggle.addEventListener('click', ()=>{
      const currently = nickToggle.getAttribute('aria-pressed') === 'true';
      const next = !currently;
      applyNickState(next);
      try{ localStorage.setItem(NICK_KEY, String(next)); }catch(e){}
    });
  }
})();