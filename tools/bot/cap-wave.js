/* 매화참 이펙트 캡처: node cap-wave.js [red|blue] — /tmp/cap/wave_<pal>_<n>.png */
const fs=require('fs'),path=require('path');
const pp=require('puppeteer-core');
const pal=process.argv[2]||'blue';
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
  const info=await p.evaluate(async pal=>{try{
    BOT.setup({cls:'musa',main:'wave',ch:7,lv:30,tier:5,enh:4,q:.5,skill:'good'});BOT.on=false;if(window.__burst!==0){S.sk.wave=S.sk.wave||{};S.sk.wave.wburst=5}
    S.lumi=5000;if(pal!=='red'){window._b=lookBuy('ssk_wave_'+pal);S.slook='ssk_wave_'+pal}try{if(!window.__v){}nsSheet();nsKind='look';LKCAT='skill';if(!/void/.test(location.hash))renderLooks();window._h=($('nsBody')||{}).innerHTML||''}catch(e){window._h='ERR'+e}{const st=document.createElement('style');st.textContent='.scrim,#cl{display:none!important}';document.head.appendChild(st);for(const e of document.querySelectorAll('.scrim'))e.hidden=true;const el=document.getElementById('clRetry');if(el&&el.closest('.scrim,div'))el.closest('.scrim,div').remove()}
    for(const id of ['guide','notice','bossAsk','resume','title','slots','classSel','nick','cine'])if($(id))$(id).hidden=true;
    return {ok:1,skills:Object.keys(S.sk||{}).join(','),pos:[P.pos.x,P.pos.z]}}catch(e){return {err:String(e.stack||e).slice(0,500)}}},pal);
  console.log(JSON.stringify(info));
  if(info.err){await b.close();return}
  const fix=()=>p.evaluate(()=>{const r=[];window.CL_PAUSE=false;if(window.PRO)window.PRO.on=false;try{if(TALK){r.push('TALK');let n=0;while(TALK&&n++<60)talkNext()}}catch(_){}
    for(const id of ['resume','riftRes','cine','slots','title','nick','bossAsk','lvl','clear','notice','classSel','guide','pause','hmenu'])if($(id)&&!$(id).hidden){r.push(id);$(id).hidden=true}
    try{cinePause=0}catch(_){}try{if(paused())r.push('STILL')}catch(e){r.push('E'+e)}return r.join(',')});
  console.log('fix1',await fix());
  let T=1000;
  const adv=n=>p.evaluate(n=>{for(let i=0;i<n;i++){T=(window._T=(window._T||(performance.now()+5000))+33);step(window._T);if(window._void){camera.layers.set(1);scene.background=new THREE.Color(0);if(scene.fog)scene.fog.far=1e5;hero.traverse(x=>x.layers.enable(1));scene.traverse(o=>{const m=o.material,ms=m?(Array.isArray(m)?m:[m]):[];const add=ms.some(q=>q.blending===THREE.AdditiveBlending),fresh=!window._pre.has(o);if(fresh||(o.isInstancedMesh&&add)||(o.isPoints&&add)){if(fresh||add||(o.isInstancedMesh))o.layers.enable(1)}});document.querySelectorAll('.hud,#mini,.feed,.vig,#flash').forEach(e=>e.style.display='none')}for(const id of ['notice','guide','lvl','clear'])if($(id)&&!$(id).hidden)$(id).hidden=true}},n);
  if(process.env.BIG)await p.evaluate(()=>{S.uniq='blood';P.bloodS=Array(15).fill(time+9999)});
  await adv(150);console.log('fix2',await fix());
  // 앞에 몹 몇 마리
  if(process.env.NOENEMY)await p.evaluate(()=>{window.__ne=1});
  await p.evaluate(()=>{try{const a=P.rot!=null?P.rot:0;for(let i=0;i<(window.__ne?0:5);i++){spawnEnemy('grunt',P.pos.x+Math.sin(a)*(6+i*2.2),P.pos.z+Math.cos(a)*(6+i*2.2)+(i%2?1.2:-1.2),1,{})}}catch(e){window._se=String(e)}});
  await adv(10);
  if(process.env.VOID)await p.evaluate(()=>{window._pre=new Set();scene.traverse(o=>window._pre.add(o));window._void=1});
  await p.screenshot({path:'/tmp/cap/pre_'+pal+'.png'});
  await p.evaluate(()=>{P.mp=P.mmp;castSkill('s1')});
  for(let k=0;k<5;k++){await adv(k===0?4:5);if(k===0)console.log(await p.evaluate(()=>JSON.stringify({cast:!!P.cast,why:[window.CL_PAUSE,window.PRO&&window.PRO.on,TALK&&TALK.pz,cinePause,document.hidden,pausedUi(),autoLive(),['resume','riftRes','cine','slots','title','nick','bossAsk','lvl','clear','notice','classSel'].filter(i=>!$(i).hidden)],hs:hitStop,sl:slowT,ps:paused(),cd:P.cd,mp:P.mp})));await p.screenshot({path:`/tmp/cap/${process.env.VOID?'void':process.env.BIG?'big':'wave'}_${pal}_${k}.png`});}
  console.log('buy',await p.evaluate(()=>[window._b,S.lumi,S.lkOwn&&S.lkOwn.ssk_wave_blue,window._h.includes('청매참'),window._h.includes('2.5K')||window._h.includes('2,500')||window._h.includes('2500')]),'done',await p.evaluate(()=>window._se||''));
  await b.close();
})();
