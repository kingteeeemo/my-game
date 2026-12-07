/* 사제 정화의 빛 캡처: node cap-purge.js [gold|blue] [cup] — /tmp/cap/purge_<pal>[_cup]_<n>.png */
const fs=require('fs'),path=require('path');
const pp=require('puppeteer-core');
const CLS=process.argv[2]||'priest',CUP=process.argv[3]==='cup';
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
  const info=await p.evaluate(async (CLS,CUP)=>{try{
    BOT.setup({cls:CLS,main:CLS,ch:7,lv:30,tier:5,enh:4,q:.5,skill:'good'});BOT.on=false;S.test=1;
    {const st=document.createElement('style');st.textContent='.scrim,#cl{display:none!important}';document.head.appendChild(st);for(const e of document.querySelectorAll('.scrim'))e.hidden=true}
    for(const id of ['guide','notice','bossAsk','resume','title','slots','classSel','nick','cine'])if($(id))$(id).hidden=true;
    return {ok:1,cls:S.cls,sk:C().skills[0]}}catch(e){return {err:String(e.stack||e).slice(0,500)}}},CLS,CUP);
  console.log(JSON.stringify(info));
  if(info.err){await b.close();return}
  const fix=()=>p.evaluate(()=>{const r=[];window.CL_PAUSE=false;if(window.PRO)window.PRO.on=false;try{if(TALK){r.push('TALK');let n=0;while(TALK&&n++<60)talkNext()}}catch(_){}
    for(const id of ['resume','riftRes','cine','slots','title','nick','bossAsk','lvl','clear','notice','classSel','guide','pause','hmenu'])if($(id)&&!$(id).hidden){r.push(id);$(id).hidden=true}
    try{cinePause=0}catch(_){}try{if(paused())r.push('STILL')}catch(e){r.push('E'+e)}return r.join(',')});
  console.log('fix1',await fix());
  let T=1000;
  const adv=n=>p.evaluate(n=>{for(let i=0;i<n;i++){T=(window._T=(window._T||(performance.now()+5000))+33);step(window._T);if(window._void){camera.layers.set(1);scene.background=new THREE.Color(0);if(scene.fog)scene.fog.far=1e5;hero.traverse(x=>x.layers.enable(1));scene.traverse(o=>{const m=o.material,ms=m?(Array.isArray(m)?m:[m]):[];const add=ms.some(q=>q.blending===THREE.AdditiveBlending),fresh=!window._pre.has(o);if(fresh||(o.isInstancedMesh&&add)||(o.isPoints&&add)){if(fresh||add||(o.isInstancedMesh))o.layers.enable(1)}});document.querySelectorAll('.hud,#mini,.feed,.vig,#flash').forEach(e=>e.style.display='none')}for(const id of ['notice','guide','lvl','clear'])if($(id)&&!$(id).hidden)$(id).hidden=true}},n);
  await adv(150);console.log('fix2',await fix());
  for(let i=0;i<80&&!(await p.evaluate(()=>skOf(hero)&&skOf(hero).st===2&&hero.userData.sk));i++)await adv(5);
  if(process.env.BLOOK){await p.evaluate(B=>{S.blook=B;(S.lkOwn=S.lkOwn||{})[B]=1;applyLook&&applyLook()},process.env.BLOOK).catch(e=>console.log('lk',e));for(let i=0;i<120&&!(await p.evaluate(()=>{const K=skOf(hero);return K&&K.st===2&&K.sk&&hero.userData.sk===K.root}));i++)await adv(5)}
  console.log(await p.evaluate(()=>{const K=skOf(hero);return JSON.stringify({sk:K.sk,file:K.C.file,acts:Object.keys(K.acts),bk:!!K.bk,par:K.sw&&K.sw.parent&&K.sw.parent.name,run:K.acts.run._clip.duration})}));
  const shots=JSON.parse(process.env.SHOTS||'[["idle",0,0],["idle",3,0],["idle",1.5,1.2],["run",0.1,0],["run",0.43,0],["run",0.3,1.4],["hit",0.5,0],["orb",1,0.4]]');
  let k=0;for(const [cl,t,yaw] of shots){const url=await p.evaluate((cl,t,yaw)=>{const K=skOf(hero),r=K.root;for(const n in K.acts){const a=K.acts[n];a.setEffectiveWeight(n===cl?1:0);if(n===cl)a.time=t}K.mx.update(0);prBook(K,.016);
    const w=new THREE.Vector3();hero.getWorldPosition(w);const cam=new THREE.PerspectiveCamera(30,1,.1,100),ry=hero.rotation.y+yaw;cam.position.set(w.x+Math.sin(ry)*6.5,w.y+2.2,w.z+Math.cos(ry)*6.5);cam.lookAt(w.x,w.y+1.45,w.z);
    renderer.setSize(600,600);renderer.render(scene,cam);return renderer.domElement.toDataURL('image/png')},cl,t,yaw);
    fs.writeFileSync('/tmp/cap/pi_'+(process.env.TAG||'')+(k++)+'_'+cl+'.png',Buffer.from(url.split(',')[1],'base64'))}
  await b.close();
})();