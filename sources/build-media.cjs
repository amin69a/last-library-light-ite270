/* Brief 1: retain the seven-scene script; create a separate Assignment 2 workspace.
   Brief 2: create seven original library illustrations and scene-specific looping motion.
   Brief 3: encode web-ready 8-second H.264 MP4s and immediate-loading posters.
   Each brief: context=existing story; goal=its next production stage; constraints=
   preserve script, original assets, 1280x720, <20MB; output=source plus media;
   check=probe duration/dimensions/bytes and visually review posters. */
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const sharp=require('C:/Program Files/WindowsApps/OpenAI.CodexPrimaryRuntime.v26-1201-1055-0_26.1201.1055.0_x64__3k8sg7r9htsxt/dependencies/node/node_modules/sharp');
const root=path.resolve('outputs/module9-assignment2'),site=path.join(root,'site');
for(const p of [site,path.join(site,'media'),path.join(site,'vendor'),path.join(root,'sources'),path.join(root,'recordings')])fs.mkdirSync(p,{recursive:true});
const old=path.resolve('outputs/module9-last-library-light/site');
for(const f of ['Inter.ttf','LibreBaskerville.ttf','Inter-OFL.txt','LibreBaskerville-OFL.txt','favicon.svg'])fs.copyFileSync(path.join(old,f),path.join(site,f));
fs.copyFileSync('work/library-story.json',path.join(root,'story-data.json'));
const ff=path.resolve('work/video-tools/package/ffmpeg.exe');
const C={ink:'#102923',wood:'#916747',gold:'#e9bf73',paper:'#f6eedb',blue:'#3d6572',dark:'#081613'};
const rect=(x,y,w,h,fill,rx=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
const line=(x,y,x2,y2,c,w=2)=>`<path d="M${x} ${y}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
const lamp=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cy="12" rx="88" ry="13" fill="#000" opacity=".18"/><path d="M-36 0h72l-10-10H-26Z" fill="#c39b57"/>${line(0,-10,0,-160,C.gold,7)}<path d="M-68-110H68L35-182H-35Z" fill="${C.gold}"/>${line(-60,-108,60,-108,C.paper,3)}</g>`;
const book=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M-152-65Q-70-95 0-60Q70-95 152-65V70Q70 40 0 70Q-70 40-152 70Z" fill="${C.wood}"/><path d="M-145-74Q-70-99 0-68Q70-99 145-74V57Q70 32 0 60Q-70 32-145 57Z" fill="${C.paper}"/>${line(0,-67,0,60,'#b8aa87',3)}${[-38,-15,8,31].map(y=>line(-124,y,-26,y-3,'#b4ad99',2)+line(26,y-3,124,y,'#b4ad99',2)).join('')}</g>`;
const chair=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${rect(-72,-180,144,138,'#466253',25)}${rect(-84,-52,168,28,C.wood,7)}${line(-66,-24,-84,100,C.wood,12)}${line(66,-24,84,100,C.wood,12)}${line(-50,-170,-50,-67,'#6e8973',3)}${line(50,-170,50,-67,'#6e8973',3)}</g>`;
function svg(scene,t){let a=t*Math.PI*2,wave=Math.sin(a),s='';
 const stars=Array.from({length:24},(_,i)=>`<circle cx="${(i*113+670)%1280}" cy="${(i*47)%360}" r="1.2" fill="#dfdbc3" opacity="${.2+.15*Math.sin(a+i)}"/>`).join('');
 const shelves=Array.from({length:3},(_,r)=>`${rect(70,170+r*110,240,7,'#476056')}${Array.from({length:13},(_,i)=>rect(78+i*17,100+r*110+(i%4)*8,12,65-(i%4)*8,['#735342','#3d5d50','#c1a06b','#455861'][i%4],1)).join('')}`).join('');
 const window=(day=false)=>`${rect(750,80,370,350,day?'#799c93':'#274653',130)}${stars}${day?`<circle cx="1030" cy="${220+wave*8}" r="67" fill="#edc778"/>`:''}${line(935,80,935,430,'#a8946f',8)}${line(750,263,1120,263,'#a8946f',8)}${rect(735,425,400,14,'#a8946f',4)}`;
 if(scene===1){s=shelves+window()+Array.from({length:42},(_,i)=>{let x=766+(i*53)%340,y=100+((i*37+t*300)%300);return line(x,y,x-5,y+18,'#789ba3',1.5)}).join('')+`<ellipse cx="987" cy="540" rx="200" ry="130" fill="url(#glow)" opacity="${.6+.06*wave}"/>`+rect(750,555,400,18,C.wood,5)+lamp(1030,550,.85)+book(855,546,.48);}
 if(scene===2){s=window()+rect(655,500,555,25,C.wood,8)+book(905,480,1.3)+`<g transform="translate(920 ${370+wave*16}) rotate(${wave*3})">${rect(-95,-58,190,115,C.gold,3)}${[-30,-12,6,24].map(y=>line(-68,y,65,y,'#826647',2)).join('')}<path d="M-10 38h20V17H-10Zm0-21 10-12 10 12" stroke="#705439" fill="none" stroke-width="3"/></g>`+lamp(1155,473,.65);}
 if(scene===3){s=shelves+rect(700,110,440,440,'#72533c',7)+Array.from({length:3},(_,r)=>rect(721,130+r*135,398,117,'#9b7955',4)+rect(864,172+r*135,112,37,C.dark,4)+rect(885,178+r*135,70,23,C.paper,2)).join('')+`<g transform="translate(${wave*4} ${wave*2})">${rect(753,542,360,107,C.paper,4)}<path d="m788 610 70-35 65 34 60-40 90 23" stroke="#ac8c55" stroke-width="4" stroke-dasharray="7 8" fill="none"/></g>`;}
 if(scene===4){s=window()+`<ellipse cx="1000" cy="460" rx="245" ry="195" fill="url(#glow)" opacity="${.65+.08*wave}"/>`+rect(670,550,255,18,C.wood,5)+lamp(795,550,.9)+chair(1060,533,1.1)+rect(960,482,180,66,C.paper,3);}
 if(scene===5){s=rect(655,190,550,390,'#795a43',15)+`<g transform="translate(800 ${365+wave*4}) rotate(-8)">${rect(-100,-100,200,200,C.paper,3)}<path d="M-65 65-10 5 38 40 75-65" stroke="#8e805e" stroke-width="5" fill="none" stroke-dasharray="9 6"/><circle cx="75" cy="-65" r="10" fill="${C.gold}"/></g><g transform="translate(1040 ${365-wave*4}) rotate(8)">${rect(-85,-90,170,180,C.paper,3)}${line(-55,-35,55,-35,'#c9c1ad',3)}${line(-55,-5,55,-5,'#c9c1ad',3)}${line(-55,25,30,25,'#c9c1ad',3)}</g><path d="m1130 255 20 10-60 175-20-10Z" fill="${C.gold}"/>`;}
 if(scene===6){s=shelves+window(true)+`<path d="M1060 250 1280 650H570Z" fill="#edc778" opacity="${.10+.02*wave}"/>`+chair(970,525,1.18)+book(970,456,.55)+rect(735,553,105,14,C.wood,3)+lamp(785,549,.6);}
 if(scene===7){s=window()+rect(680,535,500,20,C.wood,6)+book(920,505,1.3)+`<g transform="translate(920 ${414+wave*5}) rotate(-5)">${rect(-110,-65,220,130,C.gold,3)}${[-35,-10,15,40].map(y=>line(-82,y,80,y,'#8e6e42',3)).join('')}</g>`+lamp(1160,529,.7);}
 const dust=Array.from({length:16},(_,i)=>`<circle cx="${690+(i*47)%470+Math.sin(a+i)*8}" cy="${200+(i*31)%390+Math.cos(a+i)*7}" r="1.8" fill="#f1d5a0" opacity="${.10+.05*Math.sin(a+i)}"/>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720"><defs><linearGradient id="wall" x2="1" y2="1"><stop stop-color="#0a1a17"/><stop offset="1" stop-color="${scene===6?'#466052':'#29433b'}"/></linearGradient><radialGradient id="glow"><stop stop-color="#edc477" stop-opacity=".5"/><stop offset="1" stop-color="#edc477" stop-opacity="0"/></radialGradient></defs>${rect(0,0,1280,720,'url(#wall)')}${rect(0,600,1280,120,C.dark)}${line(0,600,1280,600,'#66816a',2)}${s}${dust}<path d="M0 0H1280V720H0Z" fill="none" stroke="#000" stroke-opacity=".1" stroke-width="40"/></svg>`;
}
async function build(){
 if(!fs.existsSync(path.join(site,'vendor/three.module.js'))){
  const meta=await(await fetch('https://registry.npmjs.org/three/latest')).json();
  for(const f of ['build/three.module.js','build/three.core.js','LICENSE']){let r=await fetch(`https://unpkg.com/three@${meta.version}/${f}`);if(!r.ok)throw Error('Three.js download '+r.status);fs.writeFileSync(path.join(site,'vendor',path.basename(f)),Buffer.from(await r.arrayBuffer()));}
  fs.writeFileSync(path.join(root,'sources/three-version.json'),JSON.stringify({name:'three',version:meta.version,license:'MIT',source:`https://www.npmjs.com/package/three/v/${meta.version}`},null,2));
 }
 for(let n=1;n<=7;n++){
  if(process.argv[2]&&Number(process.argv[2])!==n)continue;
  fs.writeFileSync(path.join(root,`sources/scene-${n}.svg`),svg(n,0));
  await sharp(Buffer.from(svg(n,0))).jpeg({quality:88}).toFile(path.join(site,`media/poster${n}.jpg`));
  const enc=cp.spawn(ff,['-hide_banner','-loglevel','error','-y','-f','image2pipe','-framerate','12','-i','pipe:0','-an','-c:v','libx264','-preset','veryfast','-crf','22','-r','24','-pix_fmt','yuv420p','-movflags','+faststart',path.join(site,`media/scene${n}.mp4`)],{stdio:['pipe','ignore','pipe'],windowsHide:true});
  let errors='';enc.stderr.on('data',d=>errors+=d);const done=new Promise((res,rej)=>enc.on('exit',c=>c===0?res():rej(Error(errors))));
  for(let f=0;f<96;f++){const b=await sharp(Buffer.from(svg(n,f/96))).png().toBuffer();if(!enc.stdin.write(b))await new Promise(r=>enc.stdin.once('drain',r));}
  enc.stdin.end();await done;console.log(`Scene ${n}: original 8-second MP4 and poster ready.`);
 }
 fs.copyFileSync(__filename,path.join(root,'sources/build-media.cjs'));
}
build().catch(e=>{console.error(e);process.exitCode=1});
