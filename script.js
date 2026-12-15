(()=>{
  const media=document.querySelector('.media');
  const videos=[...document.querySelectorAll('[data-hero-video]')];
  const dots=[...document.querySelectorAll('[data-hero-dot]')];
  const play=document.querySelector('#play');
  const note=document.querySelector('#media-note');
  const desktop=matchMedia('(min-width:900px) and (prefers-reduced-motion:no-preference)');
  let current=0,timer,paused=false;
  const failed=new Set();
  function setDot(){dots.forEach((dot,i)=>{dot.setAttribute('aria-current',i===current?'true':'false');dot.disabled=failed.has(i)})}
  function showStill(message=''){videos.forEach(video=>{video.pause();video.hidden=true;video.style.opacity='0'});setDot();if(note)note.textContent=message}
  function load(i,autoplay=true){let tries=0;while(tries<videos.length&&failed.has(i)){i=(i+1)%videos.length;tries++}if(tries===videos.length){showStill('Video unavailable. Showing a still.');if(play)play.hidden=true;return}const video=videos[i];current=i;videos.forEach((item,index)=>{item.hidden=false;item.style.opacity=index===i?'1':'0'});setDot();if(!video.src)video.src=video.dataset.src;video.load();if(autoplay)video.play().then(()=>{if(play)play.textContent='Pause background video'}).catch(()=>{failed.add(i);load((i+1)%videos.length)})}
  function next(){if(!paused&&desktop.matches)load((current+1)%videos.length)}
  function start(){clearInterval(timer);const able=desktop.matches&&!(navigator.connection&&navigator.connection.saveData);if(!able){showStill();if(play)play.hidden=true;return}if(play)play.hidden=false;load(current);timer=setInterval(next,6000)}
  if(media&&videos.length){desktop.addEventListener('change',start);dots.forEach((dot,i)=>dot.addEventListener('click',()=>{paused=false;load(i)}));play.addEventListener('click',()=>{if(paused){paused=false;load(current);timer=setInterval(next,6000)}else{paused=true;videos[current].pause();play.textContent='Play background video';clearInterval(timer)}});videos.forEach((video,i)=>video.addEventListener('error',()=>{failed.add(i);if(i===current)load((i+1)%videos.length)}));start()}

  const supporting=document.querySelector('[data-supporting-video]');
  const supportingNote=document.querySelector('[data-supporting-note]');
  if(supporting){const eligible=desktop.matches&&!(navigator.connection&&navigator.connection.saveData);if(eligible){supporting.src=supporting.dataset.src;supporting.play().catch(()=>{supporting.hidden=true;if(supportingNote)supportingNote.textContent='Video unavailable. Showing a still.'})}else{supporting.hidden=true}desktop.addEventListener('change',()=>{if(desktop.matches){supporting.hidden=false;if(!supporting.src)supporting.src=supporting.dataset.src;supporting.play().catch(()=>{supporting.hidden=true})}else{supporting.pause();supporting.hidden=true}});supporting.addEventListener('error',()=>{supporting.hidden=true;if(supportingNote)supportingNote.textContent='Video unavailable. Showing a still.'})}

  function copyButton(button,target,status){if(!button||!target||!status)return;button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(target.textContent.trim());status.textContent='Caption copied.'}catch{const range=document.createRange();range.selectNodeContents(target);getSelection().removeAllRanges();getSelection().addRange(range);status.textContent='Caption selected. Use your usual copy shortcut.'}})}
  copyButton(document.querySelector('#copy'),document.querySelector('#caption'),document.querySelector('#copied'));copyButton(document.querySelector('#copy-two'),document.querySelector('#caption-two'),document.querySelector('#copied-two'))
  function copyField(button,field,status){if(!button||!field||!status)return;button.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(field.value);status.textContent='Letter copied.'}catch{field.focus();field.select();status.textContent='Letter selected. Use your usual copy shortcut.'}})}
  copyField(document.querySelector('#copy-mp-short'),document.querySelector('#mp-short'),document.querySelector('#copied-mp-short'));copyField(document.querySelector('#copy-mp-long'),document.querySelector('#mp-long'),document.querySelector('#copied-mp-long'))
  const articleBody=document.querySelector('.article-body');if(articleBody){document.querySelectorAll('.article-visuals,.article-explainers').forEach(block=>articleBody.append(block))}
})();
