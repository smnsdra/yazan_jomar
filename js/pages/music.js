(()=>{
'use strict';
const {$,$$,T,iconSVG,autoplayControl,configureAutoplay}=window.YazanSite;
const COLLABS=[["Huthayan Arqam","هذيان أرقام","Hussein Al Jassmi","حسين الجسمي","https://youtu.be/31Z0_AsGHwg?is=bKrajtgMTZr04flJ"],["Sahak El Shawq","صحاك الشوق","Fadel Shaker","فضل شاكر","https://youtu.be/pDy8B_r81vY?is=Ht5C0M4UxFR0rzDB"],["Hada Aref","حدا عارف","Adam","آدم","https://youtu.be/N1JWUo7zjz4?is=cyyPto_1qWZ03b4k"],["Albi Mertah","قلبي مرتاح","Adam","آدم","https://youtu.be/oB5q2qpRxKA?is=onK8KwErkJCLSDbz"],["Qahwa","قهوة","Badr Hakim","بدر حكيم","https://youtu.be/tCUN1ukVXww?is=zTA7ZA7DU84pqRHt"],["Zelzal","زلزال","Rabeh Saqer","رابح صقر","https://youtu.be/uJfrv_754fk?is=UNJ-gCvvBYvbVk_w"]];
const TAQ=[["Hijaz Taqasim","تقاسيم حجاز","An oud improvisation built around the Hijaz maqam.","تقاسيم على آلة العود في مقام الحجاز.","hijaz"],["Bayat Taqasim","تقاسيم بيات","","","bayat"]];
const COV=[["يا طير — صباح النور","","ya-tayr"],["على جسر اللوزية","","jisr-lawzieh"],["وغلبني","","wghalabni"],["قالولي هان الود عليه","","qalouli"],["نسم علينا الهوى","","nassam"],["مقطوعة نداء — عبده داغر","","nida"]];
const STUDIO=[["fadelchaker_houssamsaabi"],["omar_sabbagh_studio"]];
const REL=[
 {id:'hallucinations',en:'Hallucinations',ar:'هلوسات',dEn:'An original instrumental composition by Yazan Jomar.',dAr:'مقطوعة موسيقية آلية من تأليف يزن جومر.',tag:['Original composition','مقطوعة أصلية']},
 {id:'yatoul',en:'يطول عمرك أم زياد',ar:'يطول عمرك أم زياد',dEn:'Yazan contributed to the composition and arrangement.',dAr:'شارك يزن في التلحين والتوزيع الموسيقي.',tag:['Nabad Band','فرقة نبض']},
 {id:'lira',en:'الليرة',ar:'الليرة',alt:'الدهب بحاله ملبك',dEn:'A musical work from Nabad Band’s repertoire.',dAr:'عمل موسيقي من أعمال فرقة نبض.',tag:['Nabad Band','فرقة نبض']},
 {id:'amfakker',en:'عم فكر فل عم فكر ضل',ar:'عم فكر فل عم فكر ضل',dEn:'Yazan contributed to the composition and arrangement. Lyrics by Rami Koussa.',dAr:'شارك يزن في التلحين والتوزيع الموسيقي. الكلمات: رامي كوسا.',tag:['Nabad Band','فرقة نبض']},
 {id:'madfoun',en:'What Is Buried Must Remain',ar:'ما دُفن يجب أن يبقى',dEn:'A film project featuring Yazan’s musical contribution through studio-based music work.',dAr:'مشروع سينمائي ساهم فيه يزن من خلال العمل الموسيقي داخل الاستوديو.',tag:['Film Music · 2022','الموسيقى السينمائية · 2022'],noAudio:true}];

const renderVideoCarousel=(container,items,label)=>{
 if(!container||!items.length)return;
 container.classList.add('video-carousel');
 container.setAttribute('role','region');
 container.setAttribute('aria-roledescription','carousel');
 container.setAttribute('aria-label',label);
 container.innerHTML=`<div class="video-feature"><div class="video-screen"><video class="video-player" controls preload="metadata" playsinline></video></div><div class="video-caption"><p class="eyebrow">${T('Featured recording','تسجيل مختار')}</p><p class="video-count" aria-live="polite"></p><h4 class="video-title"></h4><p class="video-description"></p></div></div><div class="video-collection"><button class="video-step video-previous" type="button" aria-label="Previous video">${iconSVG('arrow-left')}</button><div class="video-items" role="group" aria-label="Choose a video"></div><button class="video-step video-next" type="button" aria-label="Next video">${iconSVG('arrow-right')}</button>${autoplayControl}</div><div class="carousel-progress" aria-hidden="true"><span></span></div>`;
 const player=$('.video-player',container),title=$('.video-title',container),description=$('.video-description',container),count=$('.video-count',container),itemsNode=$('.video-items',container);
 let active=-1,dragStartX=null,dragStartScroll=0,dragged=false;
 const setActive=index=>{
  const next=Math.max(0,Math.min(index,items.length-1));
  if(next===active)return;
  active=next;
  const item=items[active];
  player.pause();
  player.src=`media/video/${item[4]}.mp4`;
  player.load();
  title.innerHTML=T(item[0],item[1]||item[0]);
  description.innerHTML=item[2]||item[3]?T(item[2]||'',item[3]||item[2]||''):'';
  count.textContent=`${String(active+1).padStart(2,'0')} / ${String(items.length).padStart(2,'0')}`;
  $$('.video-choice',itemsNode).forEach((button,index)=>button.setAttribute('aria-pressed',String(index===active)));
  $('.video-previous',container).disabled=active===0;
  $('.video-next',container).disabled=active===items.length-1;
  $('.carousel-progress span',container).style.width=`${((active+1)/items.length)*100}%`;
 };
 itemsNode.innerHTML=items.map((item,index)=>`<button class="video-choice" type="button" aria-pressed="false"><span class="video-choice-number">${String(index+1).padStart(2,'0')}</span><span>${T(item[0],item[1]||item[0])}</span></button>`).join('');
 itemsNode.addEventListener('click',event=>{
  if(dragged){event.preventDefault();dragged=false;return}
  const button=event.target.closest('.video-choice');
  if(button)setActive($$('.video-choice',itemsNode).indexOf(button));
 });
 itemsNode.addEventListener('pointerdown',event=>{
  if(event.pointerType!=='mouse'||event.button!==0)return;
  dragStartX=event.clientX;
  dragStartScroll=itemsNode.scrollLeft;
  dragged=false;
 });
 itemsNode.addEventListener('pointermove',event=>{
  if(dragStartX===null)return;
  const distance=event.clientX-dragStartX;
  if(Math.abs(distance)>5)dragged=true;
  if(dragged)itemsNode.scrollLeft=dragStartScroll-distance;
 });
 const endDrag=()=>{dragStartX=null;if(dragged)setTimeout(()=>{dragged=false},0)};
 itemsNode.addEventListener('pointerup',endDrag);
 itemsNode.addEventListener('pointercancel',endDrag);
 $('.video-previous',container).addEventListener('click',()=>setActive(active-1));
 $('.video-next',container).addEventListener('click',()=>setActive(active+1));
 setActive(0);
 configureAutoplay(container,()=>setActive((active+1)%items.length));
};

renderVideoCarousel($('#taqasim'),TAQ,'Oud and taqasim videos');
renderVideoCarousel($('#covers'),COV.map(item=>[item[0],item[1]||item[0],'','',item[2]]),'Oud cover videos');
renderVideoCarousel($('#studio'),STUDIO.map(item=>['Studio session','جلسة استوديو','','',item[0]]),'Studio videos');
const collaborations=$('#collabs');
if(collaborations)collaborations.innerHTML=COLLABS.map(item=>`<li><div><h4>${T(item[0]+' — '+item[2],item[1]+' — '+item[3])}</h4><small>${T('Role: Oud Player','الدور: عازف عود')}</small></div><a class="btn" target="_blank" rel="noopener" href="${item[4]}">${T('Listen Now','استمع الآن')}</a></li>`).join('');

const tabs=$$('.music-tab',$('.music-tabs'));
if(tabs.length){
 const activateTab=(index,moveFocus=false)=>{
  const activeTab=tabs[index];
  if(!activeTab)return;
  tabs.forEach((tab,tabIndex)=>{
   const selected=tabIndex===index;
   tab.setAttribute('aria-selected',String(selected));
   tab.tabIndex=selected?0:-1;
   const panel=document.getElementById(tab.getAttribute('aria-controls'));
   if(panel)panel.hidden=!selected;
  });
  if(moveFocus)activeTab.focus();
 };
 tabs.forEach((tab,index)=>{
  tab.addEventListener('click',()=>activateTab(index));
  tab.addEventListener('keydown',event=>{
   const rtl=document.documentElement.dir==='rtl';
   let nextIndex;
   if(event.key==='ArrowRight')nextIndex=(index+(rtl?-1:1)+tabs.length)%tabs.length;
   else if(event.key==='ArrowLeft')nextIndex=(index+(rtl?1:-1)+tabs.length)%tabs.length;
   else if(event.key==='Home')nextIndex=0;
   else if(event.key==='End')nextIndex=tabs.length-1;
   else return;
   event.preventDefault();
   activateTab(nextIndex,true);
  });
 });
 const selectedIndex=tabs.findIndex(tab=>tab.getAttribute('aria-selected')==='true');
 activateTab(selectedIndex<0?0:selectedIndex);
}

const playIcon=iconSVG('play','p1'),pauseIcon=iconSVG('pause','p2');
const releases=$('#releases');
if(releases)releases.innerHTML=REL.map(release=>`<article class="rel" data-id="${release.id}">
<div class="sleeve"><div class="vinyl"></div><img class="cover" src="img/covers/${release.id}.webp" alt="${release.en}"></div>
<div><p class="eyebrow">${T(release.tag[0],release.tag[1])}</p><h4>${T(release.en,release.ar)}</h4>${release.alt?`<p class="alt">${release.alt}</p>`:''}<p>${T(release.dEn,release.dAr)}</p><p class="small">Yazan Jomar · يزن جومر</p>
<div class="player">${release.noAudio?`<span class="soon">${T('Audio coming soon','الصوت قريبًا')}</span>`:`<canvas aria-hidden="true"></canvas><div class="ctl"><button class="play" aria-label="Play / Pause">${playIcon}${pauseIcon}</button><span class="t cur">0:00</span><input class="prog" type="range" min="0" max="1000" value="0" aria-label="Progress"><span class="t dur">0:00</span></div><audio preload="none" src="media/audio/${release.id}.mp3"></audio>`}</div></div></article>`).join('');
const formatTime=seconds=>isFinite(seconds)?Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0'):'0:00';
let audioContext,currentAudio=null;
const canAnalyzeAudio=location.protocol.startsWith('http');
const BAR_COUNT=72;
$$('.rel').forEach(release=>{
 const audio=$('audio',release);
 if(!audio)return;
 const canvas=$('canvas',release),context=canvas.getContext('2d'),button=$('.play',release),progress=$('.prog',release);
 let analyser,data,animationFrame;
 const resizeCanvas=()=>{
  const ratio=devicePixelRatio||1;
  canvas.width=canvas.clientWidth*ratio;
  canvas.height=canvas.clientHeight*ratio;
 };
 const drawWaveform=()=>{
  const width=canvas.width,height=canvas.height,barWidth=width/BAR_COUNT;
  context.clearRect(0,0,width,height);
  if(!analyser||audio.paused)return;
  analyser.getByteFrequencyData(data);
  for(let index=0;index<BAR_COUNT;index++){
   const bin=Math.floor(Math.pow(index/BAR_COUNT,1.6)*data.length*.7),value=data[bin]/255;
   context.fillStyle=`rgba(217,147,59,${.35+value*.65})`;
   const barHeight=Math.max(1,value*height*.82);
   context.fillRect(index*barWidth+barWidth*.2,(height-barHeight)/2,barWidth*.6,barHeight);
  }
  animationFrame=requestAnimationFrame(drawWaveform);
 };
 const setupAnalyser=()=>{
  if(analyser||!canAnalyzeAudio)return;
  try{
   audioContext=audioContext||new(window.AudioContext||window.webkitAudioContext)();
   const source=audioContext.createMediaElementSource(audio);
   analyser=audioContext.createAnalyser();
   analyser.fftSize=512;
   analyser.smoothingTimeConstant=.8;
   data=new Uint8Array(analyser.frequencyBinCount);
   source.connect(analyser);
   analyser.connect(audioContext.destination);
  }catch(error){analyser=null}
 };
 const togglePlayback=async()=>{
  if(audio.paused){
   if(currentAudio&&currentAudio!==audio)currentAudio.pause();
   setupAnalyser();
   if(audioContext&&audioContext.state==='suspended')await audioContext.resume();
   try{await audio.play()}catch(error){return}
  }else audio.pause();
 };
 button.addEventListener('click',togglePlayback);
 canvas.addEventListener('click',event=>{
  if(!audio.duration)return;
  const rect=canvas.getBoundingClientRect(),position=(event.clientX-rect.left)/rect.width;
  audio.currentTime=position*audio.duration;
  drawWaveform();
 });
 audio.addEventListener('playing',()=>{
  currentAudio=audio;
  release.classList.add('playing','spinning');
  $('.vinyl',release).style.animationPlayState='running';
  cancelAnimationFrame(animationFrame);
  drawWaveform();
 });
 audio.addEventListener('pause',()=>{
  release.classList.remove('playing');
  $('.vinyl',release).style.animationPlayState='paused';
  cancelAnimationFrame(animationFrame);
  drawWaveform();
 });
 audio.addEventListener('ended',()=>{
  audio.currentTime=0;
  release.classList.remove('playing','spinning');
  $('.vinyl',release).style.animationPlayState='';
  drawWaveform();
 });
 audio.addEventListener('loadedmetadata',()=>{$('.dur',release).textContent=formatTime(audio.duration);drawWaveform()});
 audio.addEventListener('timeupdate',()=>{
  $('.cur',release).textContent=formatTime(audio.currentTime);
  progress.value=audio.duration?audio.currentTime/audio.duration*1000:0;
 });
 progress.addEventListener('input',()=>{
  if(audio.duration)audio.currentTime=progress.value/1000*audio.duration;
  drawWaveform();
 });
 audio.preload='metadata';
 resizeCanvas();
 drawWaveform();
 addEventListener('resize',()=>{resizeCanvas();drawWaveform()});
});
})();
