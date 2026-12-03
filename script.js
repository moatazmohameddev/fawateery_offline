const modal = document.getElementById('modal');
const playBtn = document.getElementById('playBtn');
const closeButtons = [document.getElementById('modalX'), document.getElementById('modalDone')];
function openModal(){modal.classList.add('active');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeModal(){modal.classList.remove('active');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';playBtn.focus();}
playBtn.addEventListener('click',openModal);
closeButtons.forEach(button=>button.addEventListener('click',closeModal));
modal.addEventListener('click',event=>{if(event.target===modal)closeModal();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('active'))closeModal();});
const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const isOpen=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(isOpen));menu.setAttribute('aria-label',isOpen?'إغلاق القائمة':'فتح القائمة');menu.textContent=isOpen?'×':'☰';});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','فتح القائمة');menu.textContent='☰';}));
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();


// Load YouTube Shorts only after the visitor presses play; playback stays on this page.
document.querySelectorAll('.tutorial-player').forEach(player => {
  const trigger = player.querySelector('.tutorial-play');
  trigger.addEventListener('click', () => {
    const videoId = player.dataset.videoId;
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&playsinline=1&rel=0`;
    frame.title = `${player.dataset.videoTitle || 'شرح فواتيري أوفلاين'} - فواتيري أوفلاين`;
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.loading = 'lazy';
    player.replaceChildren(frame);
  }, { once: true });
});
