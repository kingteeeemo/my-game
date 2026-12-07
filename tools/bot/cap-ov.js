/* 사제 정화의 빛 캡처: node cap-purge.js [gold|blue] [cup] — /tmp/cap/purge_<pal>[_cup]_<n>.png */
const fs=require('fs'),path=require('path');
const pp=require('puppeteer-core');
const pal=process.argv[2]||'blue',CUP=process.argv[3]==='cup';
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
  await p.goto('file://'+(process.env.IDX||path.resolve(__dirname,'../../index.html'))+(process.env.VOID?'#void':''),{waitUntil:'load',timeout:90000});
  await new Promise(r=>setTimeout(r,3000));
  await p.evaluate(()=>{window.requestAnimationFrame=()=>0});
  await p.addScriptTag({content:fs.readFileSync(path.join(__dirname,'bot-page.js'),'utf8')});
  const info=await p.evaluate(async (pal,CUP)=>{try{
    BOT.setup({cls:'mage',main:'totem',ch:7,lv:30,tier:5,enh:4,q:.5,skill:'good'});BOT.on=false;S.test=1;
    {const st=document.createElement('style');st.textContent='.scrim,#cl{display:none!important}';document.head.appendChild(st);for(const e of document.querySelectorAll('.scrim'))e.hidden=true}
    for(const id of ['guide','notice','bossAsk','resume','title','slots','classSel','nick','cine'])if($(id))$(id).hidden=true;
    return {ok:1,cls:S.cls,sk:C().skills[0]}}catch(e){return {err:String(e.stack||e).slice(0,500)}}},pal,CUP);
  console.log(JSON.stringify(info));
  if(info.err){await b.close();return}
  const fix=()=>p.evaluate(()=>{const r=[];window.CL_PAUSE=false;if(window.PRO)window.PRO.on=false;try{if(TALK){r.push('TALK');let n=0;while(TALK&&n++<60)talkNext()}}catch(_){}
    for(const id of ['resume','riftRes','cine','slots','title','nick','bossAsk','lvl','clear','notice','classSel','guide','pause','hmenu'])if($(id)&&!$(id).hidden){r.push(id);$(id).hidden=true}
    try{cinePause=0}catch(_){}try{if(paused())r.push('STILL')}catch(e){r.push('E'+e)}return r.join(',')});
  console.log('fix1',await fix());
  let T=1000;
  const adv=n=>p.evaluate(n=>{for(let i=0;i<n;i++){T=(window._T=(window._T||(performance.now()+5000))+33);step(window._T);if(window._void){camera.layers.set(1);scene.background=new THREE.Color(0);if(scene.fog)scene.fog.far=1e5;hero.traverse(x=>x.layers.enable(1));scene.traverse(o=>{const m=o.material,ms=m?(Array.isArray(m)?m:[m]):[];const add=ms.some(q=>q.blending===THREE.AdditiveBlending),fresh=!window._pre.has(o);if(fresh||(o.isInstancedMesh&&add)||(o.isPoints&&add)){if(fresh||add||(o.isInstancedMesh))o.layers.enable(1)}});document.querySelectorAll('.hud,#mini,.feed,.vig,#flash').forEach(e=>e.style.display='none')}for(const id of ['notice','guide','lvl','clear'])if($(id)&&!$(id).hidden)$(id).hidden=true}},n);
  await adv(150);console.log('fix2',await fix());
  const spawn=()=>p.evaluate(()=>{try{for(let i=0;i<9;i++){const a=i/9*6.28,d=2.2+(i%3)*1.1;const e=spawnEnemy('grunt',P.pos.x+Math.cos(a)*d,P.pos.z+Math.sin(a)*d,1,{});}for(const e of enemies){e.hp=Math.min(e.hp,e.mhp*.08)}}catch(e){window._se=String(e)}});
  await adv(3);
  if(process.env.VOID)await p.evaluate(()=>{window._pre=new Set();scene.traverse(o=>window._pre.add(o));window._void=1});
  console.log(await p.evaluate(()=>JSON.stringify({st:skOf(hero)&&skOf(hero).st,acts:skOf(hero)&&Object.keys(skOf(hero).acts||{})})));
  const tag='totem';for(let i=0;i<60&&!(await p.evaluate(()=>skOf(hero)&&skOf(hero).st===2&&hero.userData.sk));i++)await adv(5);
  await p.evaluate(()=>{S.sk=S.sk||{};S.sk.totem={tcnt:10,tpow:10};S.sk2=S.sk2||{};S.sk2.ttwin=5;S.test=1;P.mp=P.mmp;P.hp=P.mhp=1e9;for(const e of enemies){e.hp=e.mhp=1e9}});
  await p.evaluate(()=>{for(const e of [...enemies])dropEnemy(e);P.hp=P.mhp=1e9;S.sk.totem={tcnt:0,tpow:0};S.sk2.ttwin=0;S.test=1;
    const st=skillStats('totem');st.tn=3;const xs=[[-1.6,2.2],[1.4,2.8],[0,4.4]];window._f=[];for(const q of xs){totemPlace(P.pos.x+q[0],P.pos.z+q[1],st,baseDmg(),0)}
    for(let i=0;i<6;i++){const a=i/6*6.283+.4,d=6+(i%2)*2;const e=spawnEnemy('grunt',P.pos.x+Math.sin(a)*d,P.pos.z+3+Math.cos(a)*d,1,{});e.hp=e.mhp=1e12;e.aggro=false;e.spd=0}});await adv(40);
  console.log(await p.evaluate(()=>JSON.stringify({live:TTM.length})));
  const tg=process.env.TAG||'new';
  await p.evaluate(()=>{window._cu=cuOn('mage1');TTM.forEach((f,i)=>{window['_t'+i]=f})});
  await p.evaluate(()=>{for(const f of TTM)totemPulse(f)});await adv(2);await p.screenshot({path:`/tmp/cap/ov_${tg}_1.png`});
  await adv(3);await p.screenshot({path:`/tmp/cap/ov_${tg}_2.png`});
  await adv(4);await p.screenshot({path:`/tmp/cap/ov_${tg}_3.png`});
  await b.close();
})();
