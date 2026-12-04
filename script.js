'use strict';
(() => {
 const root=document.documentElement,scenes=[...document.querySelectorAll('.scene')],videos=scenes.map(s=>s.querySelector('video'));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),mute=document.querySelector('#muteBtn'),pause=document.querySelector('#pauseAllBtn'),status=document.querySelector('#storyStatus');
 let active=-1,muted=true,paused=false,scheduled=false,audioRevision=0,audioState=null,audioPromise=null,creatingContext=null,cueVisit=0,cuePlayedVisit=-1;
 const wantsVideo=videos.map(()=>false);
 const voices=(window.STORY_VOICES||[]).map(src=>{if(!src)return null;const el=new Audio(src);el.preload='metadata';return el;});
 const dots=scenes.map((s,i)=>{const b=document.createElement('button');b.type='button';b.className='dot';b.setAttribute('aria-label',`Go to scene ${i+1}: ${s.getAttribute('aria-label')}`);b.addEventListener('click',()=>s.scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'}));document.querySelector('#dots').append(b);return b;});
 const manual=videos.map((v,i)=>{v.muted=true;v.autoplay=false;v.pause();const b=scenes[i].querySelector('.scene-play');b.hidden=!reduce.matches;b.addEventListener('click',()=>{if(paused){status.textContent='Select Resume first.';return;}if(v.paused)playVideo(i,true);else {wantsVideo[i]=false;v.pause();}});v.addEventListener('play',()=>b.textContent='Pause scene');v.addEventListener('pause',()=>b.textContent='Play scene');return b;});
 function playVideo(i,explicit=false){if(paused||i!==active||(reduce.matches&&!explicit))return;const v=videos[i];wantsVideo[i]=true;v.play().then(()=>{if(paused||i!==active||!wantsVideo[i]||document.hidden||(reduce.matches&&!explicit))v.pause();}).catch(()=>{manual[i].hidden=false;});}
 async function ensureAudio(){
  if(audioState)return audioState;if(audioPromise)return audioPromise;
  audioPromise=(async()=>{
   const AudioCtor=window.AudioContext||window.webkitAudioContext;if(!AudioCtor)throw Error('Web Audio unavailable');
   const ctx=new AudioCtor(),master=ctx.createGain();creatingContext=ctx;master.gain.value=0;master.connect(ctx.destination);
   // Resume in the gesture before decoding; never rely on autoplay permission.
   await ctx.resume();
   const names=[...scenes.map((_,i)=>`ambient${i+1}`),'choice-bell'];
   const buffers=await Promise.all(names.map(async name=>{const r=await fetch(`media/${name}.mp3`);if(!r.ok)throw Error('Sound unavailable');return ctx.decodeAudioData(await r.arrayBuffer());}));
   const gains=buffers.slice(0,7).map(buffer=>{const node=ctx.createBufferSource(),gain=ctx.createGain();node.buffer=buffer;node.loop=true;gain.gain.value=0;node.connect(gain);gain.connect(master);node.start();return gain;});
   audioState={ctx,master,gains,cue:buffers[7]};return audioState;
  })();
  try{return await audioPromise;}catch(error){if(creatingContext&&creatingContext.state!=='closed')await creatingContext.close();creatingContext=null;audioPromise=null;status.textContent='Sound could not load. The complete story is available as text.';return null;}
 }
 function ramp(gain,value,seconds){const now=audioState.ctx.currentTime;gain.cancelScheduledValues(now);gain.setValueAtTime(gain.value,now);gain.linearRampToValueAtTime(value,now+seconds);}
 function fadeScene(){if(!audioState)return;audioState.gains.forEach((g,i)=>ramp(g.gain,i===active ? .56 : 0,1.15));}
 function voicePlay(){const v=voices[active];if(v&&!muted&&!paused&&!document.hidden){v.muted=false;v.volume=.9;v.play().then(()=>{if(muted||paused||voices[active]!==v)v.pause();}).catch(()=>{});}}
 async function syncSound(){const revision=++audioRevision;voices.forEach(v=>{if(v&&(muted||paused||document.hidden))v.pause();});
  if(muted||paused||document.hidden){if(audioState){audioState.master.gain.cancelScheduledValues(audioState.ctx.currentTime);audioState.master.gain.setValueAtTime(0,audioState.ctx.currentTime);if(paused||document.hidden)await audioState.ctx.suspend();}return;}
  const sound=await ensureAudio();if(!sound)return;if(revision!==audioRevision||muted||paused||document.hidden){sound.master.gain.value=0;if(paused||document.hidden)await sound.ctx.suspend();return;}
  await sound.ctx.resume();if(revision!==audioRevision)return;fadeScene();ramp(sound.master.gain,1,.25);voicePlay();if(active===4)bell();
 }
 function bell(){if(!audioState||muted||paused||cuePlayedVisit===cueVisit)return;cuePlayedVisit=cueVisit;const s=audioState.ctx.createBufferSource(),g=audioState.ctx.createGain();s.buffer=audioState.cue;g.gain.value=.5;s.connect(g);g.connect(audioState.master);s.start();status.textContent='A soft bell marks the two possible paths.';}
 function activate(i){const old=active;active=i;if(i===4)cueVisit++;videos.forEach((v,j)=>{if(j!==i){wantsVideo[j]=false;v.pause();}});voices.forEach((v,j)=>{if(v&&j!==i){v.pause();v.currentTime=0;}});scenes.forEach((s,j)=>{s.classList.toggle('active',j===i);if(j===i)dots[j].setAttribute('aria-current','step');else dots[j].removeAttribute('aria-current');});playVideo(i);fadeScene();voicePlay();if(i===4&&old!==4)bell();}
 function clamp(x){return Math.max(0,Math.min(1,x));}
 const colors=[[15,32,31],[38,47,37],[59,44,31],[74,59,35],[60,60,37],[111,128,95],[42,62,43]];
 function paint(){scheduled=false;let best=0,dist=Infinity;const p=scenes.map((s,i)=>{const r=s.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<dist){dist=d;best=i;}return clamp((innerHeight-r.top)/(innerHeight+r.height));});if(best!==active)activate(best);
  if(paused)return;
  const at=clamp((p[best]-.25)*2),a=colors[best],b=colors[Math.min(6,best+1)];root.style.setProperty('--wash',a.map((v,j)=>Math.round(v+(b[j]-v)*at)).join(','));
  document.querySelector('.story-map').style.setProperty('--route',reduce.matches?1:clamp((p[2]-.16)/.65));
  document.querySelector('.scroll-light').style.setProperty('--drift',reduce.matches?0:p[3]-.5);
  dispatchEvent(new CustomEvent('story:3d',{detail:{progress:reduce.matches?.55:clamp((p[2]-.2)/.6),moving:best===2&&!reduce.matches}}));
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(paint);}}
 const reveal=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){if(!reduce.matches&&!paused){e.target.querySelectorAll('.line').forEach((line,i)=>line.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:i*180,easing:'ease-out'}));}reveal.unobserve(e.target);}}},{threshold:.2});
 scenes.forEach(s=>reveal.observe(s.querySelector('.panel')));
 let titleAnimation=null;if(!reduce.matches)titleAnimation=document.querySelector('.story-title').animate([{opacity:0,transform:'translateY(14px)',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:1050,easing:'cubic-bezier(.2,.8,.2,1)'});
 mute.addEventListener('click',()=>{muted=!muted;mute.textContent=muted?'Muted':'Sound On';mute.setAttribute('aria-pressed',String(muted));status.textContent=muted?'All story sound muted.':'Story sound on.';syncSound();});
 pause.addEventListener('click',()=>{paused=!paused;root.classList.toggle('paused',paused);pause.textContent=paused?'Resume':'Pause All';pause.setAttribute('aria-pressed',String(paused));for(const animation of document.getAnimations()){if(paused){if(animation.effect?.target?.matches('.line,.story-title'))animation.finish();else animation.pause();}else if(animation.playState==='paused')animation.play();}if(paused)videos.forEach((v,i)=>{wantsVideo[i]=false;v.pause();});else playVideo(active);syncSound();schedule();});
 reduce.addEventListener('change',()=>{document.getAnimations().forEach(a=>a.finish());videos.forEach((v,i)=>{wantsVideo[i]=false;v.pause();});manual.forEach(b=>b.hidden=!reduce.matches);if(!reduce.matches)playVideo(active);schedule();});
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.addEventListener('visibilitychange',()=>{if(document.hidden)videos.forEach((v,i)=>{wantsVideo[i]=false;v.pause();});else playVideo(active);syncSound();});schedule();
 // Read-only diagnostics support reproducible browser checks without collecting user data.
 const diagnostics=()=>({active:active+1,muted,paused,reducedMotion:reduce.matches,playingVideos:videos.map((v,i)=>!v.paused?i+1:null).filter(Boolean),voiceFiles:voices.filter(Boolean).length,playingVoices:voices.map((v,i)=>v&&!v.paused&&!v.ended?i+1:null).filter(Boolean),voiceTimes:voices.map(v=>v?Number(v.currentTime.toFixed(2)):null),voiceErrors:voices.map(v=>v?.error?.code||null),audioState:audioState?.ctx.state||'not started',masterGain:audioState?.master.gain.value??0,ambientGains:audioState?.gains.map(g=>Number(g.gain.value.toFixed(3)))||[]});
 window.storyDiagnostics=diagnostics;
 // Expose read-only state on the document for browser QA; no telemetry is sent.
 setInterval(()=>root.dataset.playback=JSON.stringify(diagnostics()),350);
})();

