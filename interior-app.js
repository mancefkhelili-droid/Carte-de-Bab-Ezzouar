
const CORRIDOR_TEXT={
 ar:{title:"ممرات القاعات — USTHB",heading:"ممر القاعات",model:"نموذج ممر داخلي تفاعلي",back:"↩ العودة إلى خريطة الحرم",startWalk:"ابدأ التجول",stopWalk:"إيقاف التجول",resumeWalk:"استئناف التجول",ground:"الطابق الأرضي",first:"الطابق الأول",rooms:"قاعات",blockA:"كتلة القاعات A",blockB:"كتلة القاعات B",knownHelp:"ممر 100: أبواب خشبية مستوية على الجدران، نصف سفلي رمادي وعلوي أبيض. الأبعاد تقريبية.",corridorHelp:"نموذج ممر للطابق {floor}: أبواب ودورات مياه مخرج واسع وباب مزدوج.",unknownHelp:"هذا ممر تخطيطي وأرقام القاعات ما برحت غير مؤكدة.",entranceCorridor:"مدخل الممر",rightCorridor:"يمين الممر",leftCorridor:"يسار الممر",facultyExit:"مخرج 300/400",facultyExitTo100:"مخرج 100/200",wc:"دورات المياه",doubleExit:"مخرج مزدوج",exitTo300:"مخرج نحو صالات 300/400",exitTo100:"مخرج نحو صالات 100/200",exit:"مخرج",room:"قاعة",right:"يمين الممر",left:"يسار الممر",followSign:"اتبع اللوحة المضيئة",unknownRoom:"رقم القاعة غير مؤكد.",unknownFloor:"أرقام الأبواب غير مؤكدة.", knownStatus:"يمين الممر: 102 ← 128 · يسار الممر: 170 ← 132",turnLeft:"انعطف يساراً",turnRight:"انعطف يميناً",backStep:"ارجع",forwardStep:"تقدم"},
 fr:{title:"Couloirs des salles — USTHB",heading:"Couloir des salles",model:"Modèle interactif de couloir",back:"↩ Retour au plan du campus",startWalk:"Commencer la visite",stopWalk:"Arrêter la visite",resumeWalk:"Reprendre la visite",ground:"Rez-de-chaussée",first:"Premier étage",rooms:"Salles",blockA:"Bloc de salles A",blockB:"Bloc de salles B",knownHelp:"Couloir 100 : portes en bois intégrées aux murs, partie basse grise et partie haute blanche.",corridorHelp:"Modèle complet du couloir du {floor}e étage : portes, toilettes, sortie large et double porte.",unknownHelp:"Ce couloir est schématique ; les numéros des salles ne sont pas confirmés.",entranceCorridor:"Entrée du couloir",rightCorridor:"Côté droit",leftCorridor:"Côté gauche",facultyExit:"Sortie 300/400",facultyExitTo100:"Sortie 100/200",wc:"Toilettes",doubleExit:"Sortie double",exitTo300:"Sortie 300/400",exitTo100:"Sortie 100/200",exit:"Sortie",room:"Salle",right:"à droite",left:"à gauche",followSign:"Suivez le panneau lumineux",unknownRoom:"Numéro non confirmé.",unknownFloor:"Les numéros des portes ne sont pas confirmés.",knownStatus:"Côté droit : 102 → 128 · côté gauche : 170 → 132",turnLeft:"Tourner à gauche",turnRight:"Tourner à droite",backStep:"Reculer",forwardStep:"Avancer"},
 en:{title:"Classroom Corridors — USTHB",heading:"Classroom Corridor",model:"Interactive interior corridor model",back:"↩ Back to campus map",startWalk:"Start exploring",stopWalk:"Stop exploring",resumeWalk:"Resume exploring",ground:"Ground floor",first:"First floor",rooms:"Rooms",blockA:"Block A",blockB:"Block B",knownHelp:"Block 100 corridor: built-in wooden doors, gray lower walls and white upper walls.",corridorHelp:"Full corridor model for floor {floor}: doors, restroom, wide exit and a double door.",unknownHelp:"This corridor is schematic; room numbers are not confirmed.",entranceCorridor:"Corridor entrance",rightCorridor:"Right side",leftCorridor:"Left side",facultyExit:"Exit to 300/400",facultyExitTo100:"Exit to 100/200",wc:"Restroom",doubleExit:"Double exit",exitTo300:"Exit to 300/400",exitTo100:"Exit to 100/200",exit:"Exit",room:"Room",right:"on the right",left:"on the left",followSign:"Follow the illuminated sign",unknownRoom:"Room number is not confirmed.",unknownFloor:"Door numbers are not confirmed.",knownStatus:"Right side: 102 → 128 · left side: 170 → 132",turnLeft:"Turn left",turnRight:"Turn right",backStep:"Move back",forwardStep:"Move forward"}
};
const params=new URLSearchParams(location.search);
let language=params.get('lang')||'ar';
try{if(!params.has('lang'))language=localStorage.getItem('usthbLanguage')||language}catch(e){}
if(!CORRIDOR_TEXT[language])language='ar';
const ct=key=>CORRIDOR_TEXT[language][key];
document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
try{localStorage.setItem('usthbLanguage',language)}catch(e){}
const floorId=params.get('floor')||'bAa',requestedRoom=params.get('room')||'',roomConfirmed=params.get('confirmed')==='1';
const floorInfo={
 bAa:{number:'100',level:'ground',block:'blockA'},
 bAb:{number:'200',level:'first',block:'blockA'},
 bBa:{number:'300',level:'ground',block:'blockB'},
 bBb:{number:'400',level:'first',block:'blockB'}
};
const floor=floorInfo[floorId]||floorInfo.bAa;
document.title=ct('title');
document.getElementById('heading').textContent=ct('heading');
document.getElementById('floorName').textContent=ct('rooms')+' '+floor.number+' — '+ct(floor.level)+' · '+ct(floor.block)+' · '+ct('model');
document.getElementById('back').textContent=ct('back');
document.getElementById('walk').textContent=ct('startWalk');
document.getElementById('help').textContent=floorId==='bAa'?ct('knownHelp'):ct('corridorHelp').replace('{floor}',floor.number);
const languageSelector=document.getElementById('languageSelector');
languageSelector.value=language;languageSelector.setAttribute('aria-label',language==='ar'?'اللغة':language==='fr'?'Langue':'Language');
languageSelector.onchange=event=>{params.set('lang',event.target.value);try{localStorage.setItem('usthbLanguage',event.target.value)}catch(e){}const pageUrl=new URL(location.href);pageUrl.searchParams.set('lang',event.target.value);history.replaceState(null,'',pageUrl);location.reload()};
const moveLabels={turnLeft:'turnLeft',turnRight:'turnRight',back:'backStep',forward:'forwardStep'};
document.querySelectorAll('[data-turn]').forEach(button=>button.setAttribute('aria-label',ct(Number(button.dataset.turn)<0?'turnLeft':'turnRight')));
document.querySelectorAll('[data-move]').forEach(button=>button.setAttribute('aria-label',ct(moveLabels[button.dataset.move])));
const known=floorId==='bAa',fullCorridor=Boolean(floorInfo[floorId]),isBlockB=floorId==='bBa'||floorId==='bBb';
const sideExitText=ct(isBlockB?'facultyExitTo100':'facultyExit'),sideExitStatus=ct(isBlockB?'exitTo100':'exitTo300');
const rightNumbers=known?Array.from({length:14},(_,i)=>102+i*2):Array(14).fill(null);
const leftNumbers=known?Array.from({length:20},(_,i)=>170-i*2):Array(20).fill(null);
const doorStep=3.4,doorStart=7,doorCount=Math.max(rightNumbers.length,leftNumbers.length);
const roomEnd=doorStart+(doorCount-1)*doorStep,corridorLength=roomEnd+doorStep,endExitZ=corridorLength,lobbyStart=fullCorridor?roomEnd+1.4:endExitZ;
const exitGapIndex=Math.floor((doorCount-1)*.25),featureGapStart=doorStart+exitGapIndex*doorStep+.82,wcDoorWidth=.74,wcFrameHalf=wcDoorWidth/2+.07,wcZ=featureGapStart+wcFrameHalf+1.15,exitOpeningHalf=2.5,facultyExitZ=wcZ+wcFrameHalf+exitOpeningHalf+.6,postExitRoomIndex=exitGapIndex+1,rightPostExitStartZ=facultyExitZ+exitOpeningHalf+doorStep,rightPostExitStep=4.4;
const doors=[];
function addDoorRow(side,numbers){
 numbers.forEach((code,i)=>{
  const z=fullCorridor&&side==='right'&&i>=postExitRoomIndex?rightPostExitStartZ+(i-postExitRoomIndex)*rightPostExitStep:doorStart+i*doorStep;
  doors.push({side,code,z,panel:null,plaque:null})
 })
}
addDoorRow('right',rightNumbers);addDoorRow('left',leftNumbers);
const wallFeatures=fullCorridor?[
 {side:'right',z:facultyExitZ,label:sideExitText,lobby:true,openingHalf:exitOpeningHalf},
 {side:'right',z:wcZ,label:ct('wc'),openingHalf:wcFrameHalf,doorWidth:wcDoorWidth,plaqueWidth:.82}
]:[];
const scene=new THREE.Scene();scene.background=new THREE.Color(0xd8d8d2);scene.fog=new THREE.Fog(0xd8d8d2,35,corridorLength+30);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,.1,500);
camera.rotation.order='YXZ';
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.85;
document.getElementById('scene').appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xfff8ee,0x77766f,1.15));
const light=new THREE.DirectionalLight(0xffeed6,1.05);light.position.set(-5,9,8);light.castShadow=true;scene.add(light);
const floorMat=new THREE.MeshStandardMaterial({color:0xb8b5aa,roughness:.92}),wallMat=new THREE.MeshStandardMaterial({color:0xf0eee8,roughness:.95}),lowerWallMat=new THREE.MeshStandardMaterial({color:0x77797b,roughness:.95}),ceilingMat=new THREE.MeshStandardMaterial({color:0xf5f2ea,roughness:1});
const doorMat=new THREE.MeshStandardMaterial({color:0x70472f,roughness:.82}),frameMat=new THREE.MeshStandardMaterial({color:0xc2b9a7,roughness:.9}),accentMat=new THREE.MeshStandardMaterial({color:0x9b835f,roughness:.8});
const width=6.4,height=3.35,wallX=width/2,lobbyWallX=fullCorridor?wallX+1:wallX;
function sideSign(side){return side==='right'?-1:1}
function box(w,h,d,material,x,y,z,cast=true){
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);mesh.position.set(x,y,z);mesh.castShadow=cast;mesh.receiveShadow=true;scene.add(mesh);return mesh
}
function wallStack(w,d,x,z){
 const lowerHeight=height/2,upperHeight=height-lowerHeight;
 box(w,lowerHeight,d,lowerWallMat,x,lowerHeight/2,z);
 box(w,upperHeight,d,wallMat,x,lowerHeight+upperHeight/2,z)
}
box(width,.22,corridorLength+18,floorMat,0,-.12,corridorLength/2-2,false);
box(width,.16,corridorLength+18,ceilingMat,0,height,corridorLength/2-2,false);
if(fullCorridor){
 const lobbyDepth=endExitZ-lobbyStart,lobbyCenter=(lobbyStart+endExitZ)/2;
 for(const side of [-1,1]){
  box(lobbyWallX-wallX,.22,lobbyDepth,floorMat,side*(wallX+(lobbyWallX-wallX)/2),-.12,lobbyCenter,false);
  box(lobbyWallX-wallX,.16,lobbyDepth,ceilingMat,side*(wallX+(lobbyWallX-wallX)/2),height,lobbyCenter,false)
 }
}
function makePlaque(text,x,y,z,w=1.05,h=.53,depthTest=false){
 const canvas=document.createElement('canvas');canvas.width=256;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#f7f2e8';ctx.fillRect(0,0,256,128);ctx.strokeStyle='#6b745f';ctx.lineWidth=8;ctx.strokeRect(4,4,248,120);
 const label=String(text||'—');ctx.fillStyle='#23352d';ctx.font=`bold ${label.length>8?25:label.length>5?38:62}px Segoe UI, Arial`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,128,66,232);
 const texture=new THREE.CanvasTexture(canvas);texture.encoding=THREE.sRGBEncoding;
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest}));
 sprite.position.set(x,y,z);sprite.scale.set(w,h,1);scene.add(sprite);return sprite
}
function wallSegment(side,z1,z2){
 if(z2-z1<.1)return;
 if(z1<lobbyStart&&z2>lobbyStart){wallSegment(side,z1,lobbyStart);wallSegment(side,lobbyStart,z2);return}
 const sideX=(z1+z2)/2>=lobbyStart?lobbyWallX:wallX;
 const x=sideSign(side)*sideX,z=(z1+z2)/2;
 wallStack(.18,z2-z1,x,z)
}
function sideWall(side){
 const sideDoors=doors.concat(wallFeatures).filter(d=>d.side===side).sort((a,b)=>a.z-b.z);
 let cursor=-5;
 sideDoors.forEach(d=>{
  const half=d.openingHalf!==undefined?d.openingHalf:(d.lobby?0.82:d.wide?0.86:0.82),doorWidth=d.doorWidth||(d.wide?1.58:1.48),doorHeight=d.wide?2.58:2.18;
  const start=d.z-half,end=d.z+half;
  wallSegment(side,cursor,start);cursor=end;
  if(d.lobby)return;
  const baseX=d.z>=lobbyStart?lobbyWallX:wallX,x=sideSign(side)*(baseX-.08);
  d.panel=box(.12,doorHeight,doorWidth,doorMat,x,doorHeight/2,d.z);
  const frameHeight=doorHeight+.17,frameY=frameHeight/2,frameOffset=doorWidth/2+.07;
  box(.16,frameHeight,.1,frameMat,x,frameY,d.z-frameOffset,false);box(.16,frameHeight,.1,frameMat,x,frameY,d.z+frameOffset,false);
  box(.16,.16,doorWidth+.22,frameMat,x,doorHeight+.09,d.z,false);
  box(.08,.2,.08,accentMat,x-sideSign(side)*.08,1.05,d.z+doorWidth*.3,false);
  const plaqueText=d.code==null?d.label:d.code,plaqueWidth=d.plaqueWidth||(d.wide?1.7:1.05);
  d.plaque=makePlaque(plaqueText,sideSign(side)*(baseX-.02),d.wide?2.82:2.58,d.z,plaqueWidth,d.wide?0.62:0.53);
  d.panel.userData.door=d;d.plaque.userData.door=d;doorHits.push(d.panel,d.plaque)
 });
 wallSegment(side,cursor,endExitZ)
}
const doorHits=[];
sideWall('right');sideWall('left');
box(width,.2,.25,wallMat,0,.1,-5,false);
function addDoubleExit(){
 const opening=2.8,totalWidth=lobbyWallX*2,sideWidth=(totalWidth-opening)/2;
 wallStack(sideWidth,.18,-(opening/2+sideWidth/2),endExitZ);
 wallStack(sideWidth,.18,opening/2+sideWidth/2,endExitZ);
 box(opening,.72,.18,wallMat,0,height-.36,endExitZ);
 const leftLeaf=box(1.34,2.42,.12,doorMat,-.7,1.21,endExitZ-.09);
 const rightLeaf=box(1.34,2.42,.12,doorMat,.7,1.21,endExitZ-.09);
 box(.08,.2,.08,accentMat,-.12,1.05,endExitZ-.17,false);box(.08,.2,.08,accentMat,.12,1.05,endExitZ-.17,false);
 const exit={code:null,label:ct('doubleExit'),side:'forward'};
 leftLeaf.userData.door=exit;rightLeaf.userData.door=exit;doorHits.push(leftLeaf,rightLeaf);
 makePlaque(ct('doubleExit'),0,2.78,endExitZ-.15,2.15,.62);
 box(totalWidth,.16,.3,frameMat,0,.08,endExitZ-.13,false)
}
if(fullCorridor)addDoubleExit();
for(let z=3;z<endExitZ;z+=10){
 const lamp=box(1.25,.12,.48,new THREE.MeshStandardMaterial({color:0xfff6d8,emissive:0xffe6a8,emissiveIntensity:.75}),0,height-.15,z,false);
 lamp.castShadow=false
}
function sign(text,x,y,z,w=4.2,h=1.05){
 const canvas=document.createElement('canvas');canvas.width=512;canvas.height=128;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#f5f0e5';ctx.fillRect(0,0,512,128);ctx.fillStyle='#344a3d';ctx.font='bold 46px Segoe UI, Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,256,64);
 const sprite=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(canvas),depthTest:false}));
 sprite.position.set(x,y,z);sprite.scale.set(w,h,1);scene.add(sprite)
}
let exitPathEndX=-wallX,exitBranchWidth=0;
if(fullCorridor){
 const branchLength=4.2,branchWidth=5.2,branchCenterX=-wallX-branchLength/2,exitDoorWidth=4.2;
 exitBranchWidth=branchWidth;exitPathEndX=-wallX-branchLength;
 box(branchLength,.22,branchWidth,floorMat,branchCenterX,-.12,facultyExitZ,false);
 box(branchLength,.16,branchWidth,ceilingMat,branchCenterX,height,facultyExitZ,false);
 wallStack(branchLength,.18,branchCenterX,facultyExitZ-branchWidth/2);
 wallStack(branchLength,.18,branchCenterX,facultyExitZ+branchWidth/2);
 const backWallWidth=(branchWidth-exitDoorWidth)/2,doorX=exitPathEndX+.09;
 wallStack(.18,backWallWidth,exitPathEndX,facultyExitZ-exitDoorWidth/2-backWallWidth/2);
 wallStack(.18,backWallWidth,exitPathEndX,facultyExitZ+exitDoorWidth/2+backWallWidth/2);
 box(.18,.72,exitDoorWidth,wallMat,exitPathEndX,height-.36,facultyExitZ);
 const exitDoor=box(.12,2.18,exitDoorWidth,doorMat,doorX,1.09,facultyExitZ);
 const exitInfo={code:null,label:sideExitStatus,side:'forward'};
 exitDoor.userData.door=exitInfo;doorHits.push(exitDoor);
 const jambZ=exitDoorWidth/2+.07;
 box(.16,2.35,.1,frameMat,doorX,1.175,facultyExitZ-jambZ,false);
 box(.16,2.35,.1,frameMat,doorX,1.175,facultyExitZ+jambZ,false);
 box(.16,.16,exitDoorWidth+.22,frameMat,doorX,2.29,facultyExitZ,false);
 box(.08,.2,.08,accentMat,doorX-.08,1.05,facultyExitZ+exitDoorWidth*.3,false);
 makePlaque(sideExitText,exitPathEndX-.1,2.58,facultyExitZ,2.2,.53,true);
 makePlaque(ct('exit'),sideSign('right')*(wallX-.02),3.08,facultyExitZ,1.4,.48)
}
sign(ct('entranceCorridor'),0,2.65,-4.65);
sign(ct('rightCorridor'),-wallX+.25,3.02,doorStart,1.8,.45);
sign(ct('leftCorridor'),wallX-.25,3.02,doorStart,1.8,.45);
const eyeHeight=1.88;
const controls=new THREE.PointerLockControls(camera,renderer.domElement);scene.add(controls.getObject());
controls.getObject().position.set(0,eyeHeight,-3.2);controls.getObject().rotation.y=Math.PI;
const roomDoor=roomConfirmed?doors.find(d=>String(d.code)===requestedRoom):null;
const status=document.getElementById('status');
function showStatus(text){status.textContent=text;status.classList.add('show')}
if(roomDoor){
 const sideName=roomDoor.side==='right'?ct('right'):ct('left');
 roomDoor.plaque.material=roomDoor.plaque.material.clone();roomDoor.plaque.material.color.setHex(0xffd77a);
 roomDoor.panel.material=roomDoor.panel.material.clone();roomDoor.panel.material.color.setHex(0xc67a3e);
 controls.getObject().position.set(0,eyeHeight,Math.max(-2,roomDoor.z-3.2));
 const targetX=sideSign(roomDoor.side)*2.7;
 controls.getObject().rotation.y=Math.atan2(-targetX,-(roomDoor.z-controls.getObject().position.z));
 controls.getObject().rotation.x=-.08;
 showStatus(ct('room')+' '+requestedRoom+' — '+sideName+' · '+ct('followSign'))
}else if(requestedRoom){
 showStatus(ct('room')+' '+requestedRoom+' '+ct('unknownRoom'))
}else if(!known){
 showStatus(ct('unknownFloor'))
}else{
 showStatus(ct('knownStatus'))
}
document.getElementById('walk').onclick=()=>{if(controls.isLocked)controls.unlock();else controls.lock()};
controls.addEventListener('lock',()=>{document.getElementById('walk').textContent=ct('stopWalk');document.getElementById('help').style.opacity='.65'});
controls.addEventListener('unlock',()=>{document.getElementById('walk').textContent=ct('resumeWalk');document.getElementById('help').style.opacity='1'});
document.getElementById('back').onclick=()=>{if(history.length>1)history.back();else location.href='index.html?lang='+language};
const keys=new Set();
document.addEventListener('keydown',e=>{const key=e.key.toLowerCase();if(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(key)){keys.add(key);e.preventDefault()}});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function step(direction,distance=2.8){
 if(direction==='forward')controls.moveForward(distance);
 else if(direction==='back')controls.moveForward(-distance);
 clampPosition(controls.getObject().position)
}
document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>step(b.dataset.move));
document.querySelectorAll('[data-turn]').forEach(b=>b.onclick=()=>{controls.getObject().rotation.y+=Number(b.dataset.turn)*.42});
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
renderer.domElement.addEventListener('pointerdown',e=>{
 if(controls.isLocked)return;
 pointer.x=e.clientX/innerWidth*2-1;pointer.y=-(e.clientY/innerHeight)*2+1;raycaster.setFromCamera(pointer,camera);
 const hit=raycaster.intersectObjects(doorHits,false)[0];if(hit&&hit.object.userData.door){const d=hit.object.userData.door;showStatus(d.code==null?d.label:ct('room')+' '+d.code+' — '+(d.side==='right'?ct('right'):ct('left')))}
});
function clampPosition(p){
 const inFacultyConnector=fullCorridor&&p.x<=-wallX+.5&&p.x>=exitPathEndX-.6&&Math.abs(p.z-facultyExitZ)<=exitBranchWidth/2;
 const lateralLimit=inFacultyConnector?wallX+4.5:fullCorridor&&p.z>=lobbyStart?3.05:2.05;
 p.x=THREE.MathUtils.clamp(p.x,-lateralLimit,lateralLimit);p.z=THREE.MathUtils.clamp(p.z,-4.2,corridorLength+5);p.y=eyeHeight
}
let previous=performance.now();
function animate(){
 requestAnimationFrame(animate);const now=performance.now(),dt=Math.min(.05,(now-previous)/1000);previous=now;
 const speed=4.2*dt;
 if(keys.has('w')||keys.has('arrowup'))controls.moveForward(speed);
 if(keys.has('s')||keys.has('arrowdown'))controls.moveForward(-speed);
 if(keys.has('a'))controls.moveRight(-speed);
 if(keys.has('d'))controls.moveRight(speed);
 if(keys.has('arrowleft'))controls.getObject().rotation.y+=speed*.8;
 if(keys.has('arrowright'))controls.getObject().rotation.y-=speed*.8;
 clampPosition(controls.getObject().position);
 renderer.render(scene,camera)
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
