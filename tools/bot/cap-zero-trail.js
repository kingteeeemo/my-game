/* 사제 정화의 빛 캡처: node cap-purge.js [gold|blue] [cup] — /tmp/cap/purge_<pal>[_cup]_<n>.png */
const fs=require('fs'),path=require('path');
const pp=require('puppeteer-core');
const CLS=process.argv[2]||'musa',pal='blue',CUP=process.argv[3]==='cup';
const rs=m=>require.resolve(m,{paths:[__dirname]});
(async()=>{
  const b=await pp.launch({executablePath:'/usr/bin/google-chrome',protocolTimeout:300000,args:['--no-sandbox','--use-gl=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files','--ignore-gpu-blocklist','--window-size=900,600']});
  const p=await b.newPage();await p.setViewport({width:900,height:600});
  p.on('pageerror',e=>console.log('ERR',String(e).slice(0,200)));
  await p.evaluateOnNewDocument(()=>{Object.defineProperty(document,'hidden',{get:()=>false});try{localStorage.clear()}catch(_){}});
  await p.setRequestInterception(true);
  p.on('request',r=>{const u=r.url();
    if(u.includes('three.min.js'))return r.respond({contentType:'text/javascript',body:fs.readFileSync(rs('three/build/three.min.js'))});
    if(u.includes('GLTFLoader'))return r.respond({contentType:'text/javascript',body:fs.readFileSync(rs('three/examples/js/loaders/GLTFLoader.js'))});
    if(u.includes('meshopt_decoder'))return r.respond({contentType:'text/javascript',body:fs.readFileSync(rs('three/examples/js/libs/meshopt_decoder.js'))});
    if(u.startsWith('http'))return r.respond({contentType:'text/plain',body:''});r.continue()});
  await p.goto('file://'+path.resolve(__dirname,'../../index.html')+(process.env.VOID?'#void':''),{waitUntil:'load',timeout:90000});
  await new Promise(r=>setTimeout(r,3000));
  await p.evaluate(()=>{window.requestAnimationFrame=()=>0});
  await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'bot-page.js'),'utf8')});
  const info=await p.evaluate(async (pal,CUP,CLS)=>{try{
    BOT.setup({cls:CLS,ch:7,lv:30,tier:5,enh:4,q:.5,skill:'good'});BOT.on=false;S.test=1;
    {const st=document.createElement('style');st.textContent='.scrim,#cl{display:none!important}';document.head.appendChild(st);for(const e of document.querySelectorAll('.scrim'))e.hidden=true}
    for(const id of ['guide','notice','bossAsk','resume','title','slots','classSel','nick','cine'])if($(id))$(id).hidden=true;
    return {ok:1,cls:S.cls,sk:C().skills[0]}}catch(e){return {err:String(e.stack||e).slice(0,500)}}},pal,CUP,CLS);
  console.log(JSON.stringify(info));
  if(info.err){await b.close();return}
  const fix=()=>p.evaluate(()=>{const r=[];window.CL_PAUSE=false;if(window.PRO)window.PRO.on=false;try{if(TALK){r.push('TALK');let n=0;while(TALK&&n++<60)talkNext()}}catch(_){}
    for(const id of ['resume','riftRes','cine','slots','title','nick','bossAsk','lvl','clear','notice','classSel','guide','pause','hmenu'])if($(id)&&!$(id).hidden){r.push(id);$(id).hidden=true}
    try{cinePause=0}catch(_){}try{if(paused())r.push('STILL')}catch(e){r.push('E'+e)}return r.join(',')});
  const fix2=fix;console.log('fix1',await fix());
  let T=1000;
  const adv=n=>p.evaluate(n=>{for(let i=0;i<n;i++){T=(window._T=(window._T||(performance.now()+5000))+33);step(window._T);if(window._void){camera.layers.set(1);scene.background=new THREE.Color(0);if(scene.fog)scene.fog.far=1e5;hero.traverse(x=>x.layers.enable(1));scene.traverse(o=>{const m=o.material,ms=m?(Array.isArray(m)?m:[m]):[];const add=ms.some(q=>q.blending===THREE.AdditiveBlending),fresh=!window._pre.has(o);if(fresh||(o.isInstancedMesh&&add)||(o.isPoints&&add)){if(fresh||add||(o.isInstancedMesh))o.layers.enable(1)}});document.querySelectorAll('.hud,#mini,.feed,.vig,#flash').forEach(e=>e.style.display='none')}for(const id of ['notice','guide','lvl','clear'])if($(id)&&!$(id).hidden)$(id).hidden=true}},n);
  await adv(150);console.log('fix2',await fix());
  const WL=process.env.WL||'wsk_zero';
  await p.evaluate((WL,BL)=>{if(BL){S.blook=BL;(S.lkOwn=S.lkOwn||{})[BL]=1}S.wlook=WL;(S.lkOwn=S.lkOwn||{})[WL]=1;wskLoad(WL,()=>{})},WL,process.env.BL||'');
  for(let i=0;i<40;i++){await new Promise(r=>setTimeout(r,500));const st=await p.evaluate(WL=>wskS(WL).st,WL);if(st>=2){console.log('loaded',st);break}}
  await p.evaluate(()=>{const K=skOf(hero);K.wsk=undefined;wskSync(K)});await adv(10);
  console.log('sync',await p.evaluate(()=>{const K=skOf(hero);return JSON.stringify({wsk:K.wsk,g:K.wskG&&K.wskG.length})}));
  await p.evaluate((R,Z,PY)=>{openInv();IVS.rot=R;IVS.zoom=Z;IVS.py=PY},+(process.env.ROT||-1.5708),+(process.env.Z||3.2),+(process.env.PY||-0.6));await adv(30);
  for(let i=0;i<8;i++){await adv(4);await fix2()}
  for(let r=0;r<3;r++){await p.evaluate((DX,DZ)=>{if(invOpen)closeInv();invStudioOff();input.x=DX;input.z=DZ},+(process.env.DX||1),+(process.env.DZ||-.4));await adv(+(process.env.RUNF||24)+r*6);
    await p.evaluate(()=>{camera.zoom=2.6;camera.updateProjectionMatrix()});await adv(1);
    console.log('dbg',await p.evaluate(()=>{const K=skOf(hero);return JSON.stringify({inv:invOpen,ivs:IVS.on,m:!!K.wskM,par:!!(K.wskM&&K.wskM.parent),inp:[input.x,input.z],pos:[+P.pos.x.toFixed(1),+P.pos.z.toFixed(1)]})}));console.log('tr',await p.evaluate(()=>{const h=LZT.h,f=v=>[+v.x.toFixed(2),+v.y.toFixed(2),+v.z.toFixed(2)];const cs=LZT.m.geometry.attributes.color.array;return JSON.stringify({lay:camera.layers.test(LZT.m.layers),inScene:LZT.m.parent===scene,c0:[...cs.slice(0,6)].map(x=>+x.toFixed(2)),n:h.length,amp:+LZT.amp.toFixed(2),b0:f(h[0].b),e0:f(h[0].e),eN:f(h[h.length-1].e),dt:+(h[0].t-h[h.length-1].t).toFixed(3),hero:f(hero.position)})}));
    await p.screenshot({path:'/tmp/cap/zero_trail_'+CLS+'_'+r+'.png'})}
  await p.evaluate(()=>{input.x=0;input.z=0;try{castSkill?0:0}catch(_){}});
  await b.close();
})();