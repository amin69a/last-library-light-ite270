'use strict';
(() => {
 const root=document.documentElement,scenes=[...document.querySelectorAll('.scene')],videos=scenes.map(s=>s.querySelector('video'));
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),mute=document.querySelector('#muteBtn'),pause=document.querySelector('#pauseAllBtn'),status=document.querySelector('#storyStatus');
 let active=-1,muted=true,paused=false,scheduled=false,audioRevision=0,audioState=null,audioPromise=null,ending=null;
 const wantsVideo=videos.map(()=>false);
 const voices=(window.STORY_VOICES||[]).map(src=>{if(!src)return null;const el=new Audio(src);el.preload='metadata';return el;});
 const dots=scenes.map((s,i)=>{const b=document.createElement('button');b.type='button';b.className='dot';b.setAttribute('aria-label',`Go to chapter ${i+1}: ${s.getAttribute('aria-label')}`);b.addEventListener('click',()=>goTo(i));document.querySelector('#dots').append(b);return b;});
 function goTo(i){if(scenes[i].hidden)return;const heading=scenes[i].querySelector('h1,h2');heading.focus({preventScroll:true});scenes[i].scrollIntoView({behavior:reduce.matches?'auto':'smooth',block:'start'});}

 // A chosen ending is the only ending in the layout and keyboard order.
 function showEnding(id){ending=id;scenes.forEach((s,i)=>{if(i>=5){s.hidden=i!==id-1;dots[i].hidden=s.hidden;}});goTo(id-1);status.textContent=`${scenes[id-1].getAttribute('aria-label')} selected. Choose again is available after the ending.`;schedule();}
 scenes.forEach((s,i)=>{if(i>=5){s.hidden=true;dots[i].hidden=true;}});
 document.querySelectorAll('[data-ending]').forEach(b=>b.addEventListener('click',()=>showEnding(Number(b.dataset.ending))));
 document.querySelectorAll('.choose-again').forEach(b=>b.addEventListener('click',()=>{goTo(4);ending=null;scenes.forEach((s,i)=>{if(i>=5){s.hidden=true;dots[i].hidden=true;}});status.textContent='Back at the choice. Either ending can be selected.';schedule();}));
 document.querySelectorAll('[data-reveal]').forEach(b=>b.addEventListener('click',()=>{const open=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',String(open));document.getElementById(b.getAttribute('aria-controls')).hidden=!open;if(open){status.textContent=document.getElementById(b.getAttribute('aria-controls')).textContent;if(b.dataset.reveal==='4')playCue();}schedule();}));

 const manual=videos.map((v,i)=>{v.muted=true;v.autoplay=false;v.pause();const b=scenes[i].querySelector('.scene-play');b.hidden=!reduce.matches;b.addEventListener('click',()=>{if(paused){status.textContent='Select Resume first.';return;}if(v.paused)playVideo(i,true);else{wantsVideo[i]=false;v.pause();}});v.addEventListener('play',()=>b.textContent='Pause scene');v.addEventListener('pause',()=>b.textContent='Play scene');return b;});
 // Only the active, visible scene may play. The final check handles late play promises.
 function playVideo(i,explicit=false){if(paused||i!==active||scenes[i].hidden||document.hidden||(reduce.matches&&!explicit))return;const v=videos[i];wantsVideo[i]=true;v.play().then(()=>{if(paused||i!==active||scenes[i].hidden||!wantsVideo[i]||document.hidden||(reduce.matches&&!explicit))v.pause();}).catch(()=>{manual[i].hidden=false;});}
 async function ensureAudio(){
  if(audioState)return audioState;if(audioPromise)return audioPromise;
  audioPromise=(async()=>{const ctx=new (window.AudioContext||window.webkitAudioContext)(),master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
   try{await ctx.resume();const names=[...scenes.map((_,i)=>`ambient${i+1}`),'choice-bell'];const buffers=await Promise.all(names.map(async name=>{const r=await fetch(`media/${name}.mp3`);if(!r.ok)throw Error('Sound unavailable');return ctx.decodeAudioData(await r.arrayBuffer());}));
    const gains=buffers.slice(0,7).map(buffer=>{const node=ctx.createBufferSource(),gain=ctx.createGain();node.buffer=buffer;node.loop=true;gain.gain.value=0;node.connect(gain);gain.connect(master);node.start();return gain;});audioState={ctx,master,gains,cue:buffers[7]};return audioState;
   }catch(error){await ctx.close();throw error;}
  })();try{return await audioPromise;}catch(error){audioPromise=null;status.textContent='Sound could not load. The complete story is available as text.';return null;}
 }
 function ramp(gain,value,seconds){const now=audioState.ctx.currentTime;gain.cancelScheduledValues(now);gain.setValueAtTime(gain.value,now);gain.linearRampToValueAtTime(value,now+seconds);}
 // The old scene fades out as the new scene fades in over the same 1.15 seconds.
 function fadeScene(){if(!audioState)return;audioState.gains.forEach((g,i)=>ramp(g.gain,i===active?.56:0,1.15));}
 function voicePlay(){const v=voices[active];if(v&&!muted&&!paused&&!document.hidden&&!scenes[active].hidden){v.volume=.9;v.play().then(()=>{if(muted||paused||voices[active]!==v||document.hidden)v.pause();}).catch(()=>{status.textContent='Narration could not start. Toggle sound to retry; the words remain on screen.';});}}
 async function syncSound(){const revision=++audioRevision;voices.forEach(v=>{if(v&&(muted||paused||document.hidden))v.pause();});if(muted||paused||document.hidden){if(audioState){audioState.master.gain.cancelScheduledValues(audioState.ctx.currentTime);audioState.master.gain.setValueAtTime(0,audioState.ctx.currentTime);if(paused||document.hidden)await audioState.ctx.suspend();}return;}
  const sound=await ensureAudio();if(!sound||revision!==audioRevision||muted||paused||document.hidden)return;await sound.ctx.resume();if(revision!==audioRevision||muted||paused||document.hidden)return;fadeScene();ramp(sound.master.gain,1,.25);voicePlay();}
 async function playCue(){if(muted||paused||document.hidden)return;const sound=await ensureAudio();if(!sound||muted||paused||document.hidden)return;const node=sound.ctx.createBufferSource(),gain=sound.ctx.createGain();node.buffer=sound.cue;gain.gain.value=.5;node.connect(gain);gain.connect(sound.master);node.start();}
 function activate(i){active=i;videos.forEach((v,j)=>{if(j!==i){wantsVideo[j]=false;v.pause();}});voices.forEach((v,j)=>{if(v&&j!==i){v.pause();v.currentTime=0;}});scenes.forEach((s,j)=>{s.classList.toggle('active',j===i);if(j===i)dots[j].setAttribute('aria-current','step');else dots[j].removeAttribute('aria-current');});playVideo(i);fadeScene();voicePlay();}
 const clamp=x=>Math.max(0,Math.min(1,x)),colors=[[15,32,31],[38,47,37],[59,44,31],[74,59,35],[60,60,37],[111,128,95],[42,62,43]];
 function paint(){scheduled=false;let best=0,dist=Infinity;const p=scenes.map((s,i)=>{if(s.hidden)return 0;const r=s.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<dist){dist=d;best=i;}return clamp((innerHeight-r.top)/(innerHeight+r.height));});if(best!==active)activate(best);if(paused)return;
  const at=reduce.matches?0:clamp((p[best]-.25)*2),a=colors[best],b=colors[Math.min(6,best+1)];root.style.setProperty('--wash',a.map((v,j)=>Math.round(v+(b[j]-v)*at)).join(','));
  // Drawing the route connects the catalog discovery to the reading room.
  document.querySelector('.story-map').style.setProperty('--route',reduce.matches?1:clamp((p[2]-.16)/.65));document.querySelector('.scroll-light').style.setProperty('--drift',reduce.matches?0:p[3]-.5);dispatchEvent(new CustomEvent('story:3d',{detail:{progress:reduce.matches?.55:clamp((p[2]-.2)/.6),moving:best===2&&!reduce.matches}}));
 }
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(paint);}}
 const reveal=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){if(!reduce.matches&&!paused)e.target.querySelectorAll('.line').forEach((line,i)=>line.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,delay:i*180,easing:'ease-out'}));reveal.unobserve(e.target);}},{threshold:.2});scenes.forEach(s=>reveal.observe(s.querySelector('.panel')));
 if(!reduce.matches)document.querySelector('.story-title').animate([{opacity:0,transform:'translateY(14px)',filter:'blur(5px)'},{opacity:1,transform:'translateY(0)',filter:'blur(0)'}],{duration:1050,easing:'cubic-bezier(.2,.8,.2,1)'});
 mute.addEventListener('click',()=>{muted=!muted;mute.textContent=muted?'Muted':'Sound On';mute.setAttribute('aria-pressed',String(muted));status.textContent=muted?'All story sound muted.':'Story sound on.';syncSound();});
 pause.addEventListener('click',()=>{paused=!paused;root.classList.toggle('paused',paused);pause.textContent=paused?'Resume':'Pause All';pause.setAttribute('aria-pressed',String(paused));for(const a of document.getAnimations()){if(paused){if(a.effect?.target?.matches('.line,.story-title'))a.finish();else a.pause();}else if(a.playState==='paused')a.play();}if(paused)videos.forEach((v,i)=>{wantsVideo[i]=false;v.pause();});else playVideo(active);syncSound();schedule();});
 reduce.addEventListener('change',()=>{document.getAnimations().forEach(a=>a.finish());videos.forEach((v,i)=>{wantsVideo[i]=false;v.pause();});manual.forEach(b=>b.hidden=!reduce.matches);if(!reduce.matches)playVideo(active);schedule();});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);document.addEventListener('visibilitychange',()=>{if(document.hidden)videos.forEach((v,i)=>{wantsVideo[i]=false;v.pause();});else playVideo(active);syncSound();});
 // Read-only, local diagnostics for the actual browser checks; no information is sent.
 setInterval(()=>root.dataset.playback=JSON.stringify({active:active+1,ending,muted,paused,reducedMotion:reduce.matches,playingVideos:videos.map((v,i)=>!v.paused?i+1:null).filter(Boolean),playingVoices:voices.map((v,i)=>v&&!v.paused&&!v.ended?i+1:null).filter(Boolean),audioState:audioState?.ctx.state||'not started',ambientGains:audioState?.gains.map(g=>Number(g.gain.value.toFixed(2)))||[]}),400);schedule();
})();
