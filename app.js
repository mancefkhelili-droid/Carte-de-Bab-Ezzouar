
const UI_TEXT={
 ar:{
  title:'USTHB — الحرم الجامعي ثلاثي الأبعاد',subtitle:'مجسم معماري للحرم الجامعي',
  search:'ابحث عن قاعة مثل 102 أو R1 أو اسم مبنى...',empty:'لا توجد نتائج مطابقة.',
  campus:'USTHB — الحرم الجامعي',hint:'ابدأ بكتابة اسم مبنى أو رقم قاعة لعرض الاقتراحات.',
  selected:'المكان المحدد',room:'قاعة',entrance:'مدخل',faculty:'كلية',block:'كتلة قاعات',
  tp:'مبنى أعمال تطبيقية',amphi:'مدرج',service:'مرفق',floorGround:'الطابق الأرضي',
  floorFirst:'الطابق الأول',notConfirmed:'ترقيم القاعات غير مؤكد بعد.',
  mapData:'بيانات الخرائط:',contributors:'مساهمو OpenStreetMap',language:'اللغة',reset:'إعادة العرض',zoomIn:'تكبير',zoomOut:'تصغير',
  noRoom:'تعذر تحديد هذه القاعة.',wrongBuilding:'تعذر تحديد المبنى على الخريطة.',
  roomTitle:'قاعة {code} — {building}',roomDescription:'{building} · {floor}',
  more:'اكتب للبحث عن مزيد من الأماكن.'
 },
 fr:{
  title:'USTHB — Campus universitaire 3D',subtitle:'Modèle architectural du campus',
  search:'Rechercher une salle (102, R1) ou un bâtiment...',empty:'Aucun résultat correspondant.',
  campus:'USTHB — Campus universitaire',hint:'Saisissez un nom ou un numéro de salle pour afficher les suggestions.',
  selected:'Lieu sélectionné',room:'Salle',entrance:'Entrée',faculty:'Faculté',block:'Bloc de salles',
  tp:'Travaux pratiques',amphi:'Amphithéâtre',service:'Service',floorGround:'Rez-de-chaussée',
  floorFirst:'Premier étage',notConfirmed:'Numérotation des salles non confirmée.',
  mapData:'Données cartographiques :',contributors:'Contributeurs OpenStreetMap',language:'Langue',reset:'Réinitialiser la vue',zoomIn:'Zoom avant',zoomOut:'Zoom arrière',
  noRoom:'Impossible de localiser cette salle.',wrongBuilding:'Bâtiment introuvable sur la carte.',
  roomTitle:'Salle {code} — {building}',roomDescription:'{building} · {floor}',
  more:'Saisissez davantage de caractères pour affiner la recherche.'
 },
 en:{
  title:'USTHB — 3D University Campus',subtitle:'Architectural campus model',
  search:'Search room (102, R1) or building...',empty:'No matching results.',
  campus:'USTHB — University Campus',hint:'Type a building name or room number to see suggestions.',
  selected:'Selected place',room:'Room',entrance:'Entrance',faculty:'Faculty',block:'Classroom block',
  tp:'Laboratory building',amphi:'Lecture hall',service:'Facility',floorGround:'Ground floor',
  floorFirst:'First floor',notConfirmed:'Room numbering is not confirmed yet.',
  mapData:'Map data:',contributors:'OpenStreetMap contributors',language:'Language',reset:'Reset view',zoomIn:'Zoom in',zoomOut:'Zoom out',
  noRoom:'Could not locate this room.',wrongBuilding:'Could not locate the building on the map.',
  roomTitle:'Room {code} — {building}',roomDescription:'{building} · {floor}',
  more:'Type more to narrow the results.'
 }
 };
const PLACE_NAMES={
 ar:{entree:"مدخل باب الزوار الرئيسي",rect:"مبنى الرئاسة",annex:"ملحقة الرئاسة",library:"مكتبة الجامعة",maths:"كلية الرياضيات",civil:"كلية الهندسة المدنية",phys:"كلية الفيزياء",chem:"كلية الكيمياء",bio:"كلية علوم الطبيعة والحياة",info:"كلية الإعلام الآلي",halltech:"القاعة التكنولوجية","entree-nw":"مدخل الجهة الغربية — قرب الرئاسة","entree-n":"مدخل الجامعة الشمالي — طريق باب الزوار","entree-ne":"مدحل الكليات الشمالي — شارع كادا رزيق","entree-se":"مدحل الجنوب الشرقي — محطة القطار وCEIL","entree-bd":"مدخل الجاهة الشرقية — شارع كادا رزيق","entree-bd2":"مدخل الكليات الشرقي — شارع كادا رزيق"},
 fr:{entree:"Entrée principale — Bab Ezzouar",rect:"Rectorat",annex:"Annexe du rectorat","entree-nw":"Entrée ouest — près du Rectorat","entree-n":"Entrée nord — Route de Bab Ezzouar","entree-ne":"Entrée nord des facultés — Boulevard Kada Rezig","entree-se":"Entrée sud-est — Gare SNTF / CEIL",library:"Bibliothèque de l’USTHB",maths:"Faculté de mathématiques",civil:"Faculté de génie civil",phys:"Faculté de physique",chem:"Faculté de chimie",bio:"Faculté des sciences biologiques",info:"Faculté d’informatique",halltech:"Hall Technologique","entree-bd":"Entrée — Boulevard Kada Rezig","entree-bd2":"Entrée est des facultés — Boulevard Kada Rezig"},
 en:{entree:"Main entrance — Bab Ezzouar",rect:"Rectorate",annex:"Rectorate Annex","entree-nw":"West entrance — near the Rectorate","entree-n":"North entrance — Bab Ezzouar Road","entree-ne":"North faculties entrance — Kada Rezig Boulevard","entree-se":"South-east entrance — Train station / CEIL",library:"USTHB Library",maths:"Faculty of Mathematics",civil:"Faculty of Civil Engineering",phys:"Faculty of Physics",chem:"Faculty of Chemistry",bio:"Faculty of Biological Sciences",info:"Faculty of Computer Science",halltech:"Technology Hall","entree-bd":"Entrance — Kada Rezig Boulevard","entree-bd2":"East Faculties Entrance — Kada Rezig Boulevard"}
};
const MAP_LABELS={
 ar:{"route de bab ezzouar":"طريق باب الزوار","bd kada rezig":"شارع كادا رزيق","bd de l'universite":"شارع الجامعة","chemin des classes":"ممر القاعات","petit lac":"البحيرة الصغيرة","grand lac":"البحيرة الكبيرة"},
 fr:{"route de bab ezzouar":"Route de Bab Ezzouar","bd kada rezig":"Boulevard Kada Rezig","bd de l'universite":"Boulevard de l’Université","chemin des classes":"Allée des salles","petit lac":"Petit lac","grand lac":"Grand lac"},
 en:{"route de bab ezzouar":"Bab Ezzouar Road","bd kada rezig":"Kada Rezig Boulevard","bd de l'universite":"University Boulevard","chemin des classes":"Classroom Walkway","petit lac":"Small Lake","grand lac":"Large Lake"}
};
const initialLanguage=new URLSearchParams(location.search).get('lang');
let currentLanguage=UI_TEXT[initialLanguage]?initialLanguage:'ar';
try{const savedLanguage=localStorage.getItem('usthbLanguage');if(UI_TEXT[savedLanguage])currentLanguage=savedLanguage}catch(e){}
function tr(key){return UI_TEXT[currentLanguage][key]||UI_TEXT.en[key]||key}
function normalizeSearchText(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f\u064b-\u065f]/g,'').replace(/[٠-٩]/g,d=>String(d.charCodeAt(0)-1632)).replace(/[۰-۹]/g,d=>String(d.charCodeAt(0)-1776)).toLowerCase().replace(/[’'`]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ')}
function placeDisplayName(item,language=currentLanguage){
 const roomCode=item.interiorRoomCode||item.roomCode;
 if(item.roomPreview&&roomCode){const base=item.baseBuilding||buildings.find(b=>b.id===item.interiorFloorId);return UI_TEXT[language].roomTitle.replace('{code}',roomCode).replace('{building}',base?placeDisplayName(base,language):'USTHB')}
 const duplicate=duplicatePlaceNames&&duplicatePlaceNames.get(item.id);
 if(duplicate)return duplicate[language];
 if(item.id.startsWith('amphi-'))return language==='ar'?'مدرج '+item.id.slice(6):language==='en'?'Lecture Hall '+item.id.slice(6):'Amphi '+item.id.slice(6);
 return PLACE_NAMES[language][item.id]||item.name||'';
}
function categoryDisplayName(item,language=currentLanguage){
 const key=item.isEntrance?'entrance':item.category;
 return UI_TEXT[language][key]||UI_TEXT[language].service;
}
function selectedDescription(item,language=currentLanguage){
 if(item.roomPreview&&item.interiorRoomCode){const building=item.baseBuilding||buildings.find(b=>b.id===item.interiorFloorId),floor=UI_TEXT[language][item.floorKey||'floorGround'];return UI_TEXT[language].roomDescription.replace('{building}',building?placeDisplayName(building,language):'USTHB').replace('{floor}',floor)}
 return UI_TEXT[language].selected+' · '+categoryDisplayName(item,language);
}
function translatedMapLabel(source,language=currentLanguage){
 const normalized=normalizeSearchText(source);
 const translated=Object.entries(MAP_LABELS[language]).find(([key])=>normalizeSearchText(key)===normalized);
 if(translated)return translated[1];
 const roomMatch=String(source).match(/^(?:Salle|Room)\s+([A-Z]?\d+)$/i);
 if(roomMatch)return UI_TEXT[language].room+' '+roomMatch[1];
 const mapped=buildings.find(item=>normalizeSearchText(item.name)===normalized);
 if(mapped)return placeDisplayName(mapped,language);
 const feature=mapData.buildings.find(item=>normalizeSearchText(item.n)===normalized&&item.item);
 if(feature)return placeDisplayName(feature.item,language);
 return source;
}
const root=document.getElementById('scene');
const scene=new THREE.Scene();
function makeSkyTexture(top,mid,bot){const c=document.createElement('canvas');c.width=2;c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,top);g.addColorStop(.58,mid);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,2,256);return new THREE.CanvasTexture(c)}
scene.background=makeSkyTexture('#9fb8c7','#d8e1de','#efe9dc');
scene.fog=new THREE.FogExp2(0xe2e4dc,.00016);
const camera=new THREE.PerspectiveCamera(42,innerWidth/innerHeight,4,4800);camera.position.set(1300,1850,1550);
const MOB=matchMedia('(pointer:coarse)').matches||innerWidth<900;
const lowSpecDevice=MOB||innerWidth<900||(navigator.deviceMemory&&navigator.deviceMemory<=4)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=6);
let ecoMode=lowSpecDevice,manualQuality=false;try{const savedQuality=localStorage.getItem('usthbQuality');if(savedQuality==='eco'){ecoMode=true;manualQuality=true}else if(savedQuality==='high'){ecoMode=false;manualQuality=true}}catch(e){}
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,ecoMode?1:MOB?1.25:1.5));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;renderer.shadowMap.autoUpdate=false;renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=.98;root.appendChild(renderer.domElement);
const controls=new THREE.OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=MOB?.12:.16;controls.rotateSpeed=MOB?.55:.45;controls.zoomSpeed=MOB?.65:.78;controls.panSpeed=.6;controls.screenSpacePanning=false;controls.minPolarAngle=.1;controls.maxPolarAngle=Math.PI*.42;controls.minDistance=25;controls.maxDistance=3400;controls.target.set(80,0,-60);
let renderFrames=4,labelsDirty=true;
function requestRender(frames=3){renderFrames=Math.max(renderFrames,frames);labelsDirty=true}
controls.addEventListener('change',()=>{const t=controls.target;const cx=THREE.MathUtils.clamp(t.x,-900,1050),cz=THREE.MathUtils.clamp(t.z,-920,800);if(cx!==t.x||cz!==t.z){camera.position.x+=cx-t.x;camera.position.z+=cz-t.z;t.x=cx;t.z=cz}t.y=0;requestRender(3)});
const hemiLight=new THREE.HemisphereLight(0xf1eadb,0x77776b,.9);scene.add(hemiLight);
const sun=new THREE.DirectionalLight(0xffe6c6,1.25);sun.position.set(-300,700,300);sun.target.position.set(100,0,-80);scene.add(sun.target);sun.castShadow=!ecoMode;sun.shadow.mapSize.set(ecoMode?1024:2048,ecoMode?1024:2048);sun.shadow.bias=-.0004;Object.assign(sun.shadow.camera,{left:-1200,right:1200,top:950,bottom:-950,far:3000});scene.add(sun);
const lodMid=[],lodMicro=[];
const slabTex=(()=>{const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#8c8f90';x.fillRect(0,0,512,512);
 for(let i=0;i<2;i++)for(let j=0;j<2;j++){const v=148+Math.floor(Math.random()*20);x.fillStyle='rgb('+v+','+(v+1)+','+(v+2)+')';x.fillRect(i*256+2,j*256+2,252,252);
  for(let k=0;k<900;k++){const g=v-22+Math.random()*44;x.fillStyle='rgba('+g+','+g+','+g+',.30)';x.fillRect(i*256+2+Math.random()*252,j*256+2+Math.random()*252,1.6,1.6)}
  x.strokeStyle='rgba(60,62,64,.55)';x.lineWidth=2;x.strokeRect(i*256+1,j*256+1,254,254)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
const grassTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#87916a';x.fillRect(0,0,256,256);
 for(let k=0;k<3200;k++){const r=Math.random();x.fillStyle=r<.18?'rgba(181,157,112,.32)':r<.5?'rgba(91,119,78,.30)':'rgba(166,169,116,.30)';x.fillRect(Math.random()*256,Math.random()*256,2+Math.random()*3,2+Math.random()*3)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(3200/22,2600/22);t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
const facTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#cfcac0';x.fillRect(0,0,256,256);
 for(let k=0;k<2200;k++){const g=190+Math.random()*40;x.fillStyle='rgba('+g+','+g+','+(g-6)+',.35)';x.fillRect(Math.random()*256,Math.random()*256,1.5,1.5)}
 const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()};
 [[22,22],[22,150]].forEach(([wx,wy])=>{x.fillStyle='#b9b3a7';rr(wx-8,wy-8,228,100,18);x.fill();x.fillStyle='#2a3a48';rr(wx,wy,212,84,12);x.fill();x.fillStyle='rgba(120,150,170,.35)';x.fillRect(wx+4,wy+4,204,24);x.strokeStyle='#c8c4ba';x.lineWidth=3;x.beginPath();x.moveTo(wx+106,wy);x.lineTo(wx+106,wy+84);x.moveTo(wx,wy+42);x.lineTo(wx+212,wy+42);x.stroke()});
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
const ground=new THREE.Mesh(new THREE.PlaneGeometry(3200,2600),new THREE.MeshStandardMaterial({map:grassTex,color:0xffffff,roughness:1}));const slabMat=new THREE.MeshStandardMaterial({map:slabTex,roughness:.95,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});ground.position.set(100,0,-80);ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
const grid=new THREE.GridHelper(2400,120,0x5d8445,0x5d8445);grid.position.y=.03;grid.material.opacity=.12;grid.material.transparent=true;grid.visible=false;scene.add(grid);
function mat(color,rough=.86){return new THREE.MeshStandardMaterial({color,roughness:rough})}
const asphaltTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#68706d';x.fillRect(0,0,256,256);for(let k=0;k<2600;k++){const g=76+Math.random()*32;x.fillStyle='rgba('+g+','+g+','+(g-2)+',.48)';x.fillRect(Math.random()*256,Math.random()*256,1.6,1.6)}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
const markTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.drawImage(asphaltTex.image,0,0);x.fillStyle='rgba(235,235,225,.9)';x.fillRect(0,126,128,4);x.fillRect(0,8,256,3);x.fillRect(0,245,256,3);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.encoding=THREE.sRGBEncoding;t.anisotropy=4;return t})();
const asphaltMat=new THREE.MeshStandardMaterial({map:asphaltTex,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),roadMarkMat=new THREE.MeshStandardMaterial({map:markTex,roughness:.95,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});asphaltMat.userData.tile=12;roadMarkMat.userData.tile=12;roadMarkMat.userData.fullV=1;slabMat.userData.tile=7;
const concreteTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#ece9e2';x.fillRect(0,0,256,256);
 for(let y=0;y<256;y+=32){x.fillStyle='rgba(70,66,58,.08)';x.fillRect(0,y,256,2)}
 for(let k=0;k<2200;k++){const g=200+Math.random()*46;x.fillStyle='rgba('+g+','+(g-2)+','+(g-6)+',.22)';x.fillRect(Math.random()*256,Math.random()*256,1.6,1.6)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.08,.08);t.encoding=THREE.sRGBEncoding;return t})();
const waterRippleTex=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.fillStyle='#808080';x.fillRect(0,0,256,256);
 for(let k=0;k<650;k++){x.fillStyle=k%2?'rgba(255,255,255,.12)':'rgba(30,30,30,.12)';x.fillRect(Math.random()*256,Math.random()*256,10+Math.random()*22,1.5)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.05,.05);return t})();
const waterMat=new THREE.MeshStandardMaterial({color:0x4b7d8a,roughness:.09,metalness:.42,bumpMap:waterRippleTex,bumpScale:.08,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
const buildings=[],occ=[];
const LABELS=[];
function labelTexture(text){const c=document.createElement('canvas'),x=c.getContext('2d');x.font='bold 40px Segoe UI, Arial';const w=Math.ceil(x.measureText(text).width)+40;c.width=w;c.height=64;x.font='bold 40px Segoe UI, Arial';x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.roundRect?x.roundRect(0,0,w,64,32):x.rect(0,0,w,64);x.fill();x.fillStyle='#1b2a24';x.textBaseline='middle';x.fillText(text,20,34);const texture=new THREE.CanvasTexture(c);texture.minFilter=THREE.LinearFilter;return{texture,width:w/64}}
function makeLabel(text,sc=2){const{texture,width}=labelTexture(text),s=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest:false,transparent:true}));s.visible=false;s.scale.set(width*sc,sc,1);s.renderOrder=10;s.userData={w:width,sc,sourceText:text};LABELS.push(s);return s}
function label(text,x,z,y=2,sc=1.4){const l=makeLabel(text,sc);l.position.set(x,y,z);scene.add(l);return l}
function add(item){buildings.push(item);return item}
// Metadata definitions for place records; 3D geometry is built strictly from OSM data below.
const R=()=>{},Wk=()=>{},ring=()=>{},water=()=>{},plaza=()=>{};
function building(id,name,cat,x,z,w,d,h,rot=0,desc=''){return add({id,name,category:cat,x,z,desc:desc||name,group:null})}
function lot(id,name,x,z,w,d,rot=0,desc){return add({id,name,category:'service',x,z,desc,group:null})}
function gate(id,name,x,z,rot,desc){return add({id,name,category:'service',isEntrance:true,x,z,desc,group:null})}
function arcadeNS(id,name,x,z,len,dep,h,desc){return add({id,name,category:'service',x,z,desc,group:null})}
gate('entree','مدخل باب الزوار الرئيسي',-12,-598,0,'مدخل باب الزوار الرئيسي لجامعة USTHB.');
lot('pk-n1','Parking',-151,-537,44,16,-.12,'موقف السيارات عند مدخل باب الزوار.');lot('pk-n2','Parking',-42,-526,32,18,-.12,'موقف السيارات عند مدخل باب الزوار.');
arcadeNS('rect','Rectorat',-90,-387,124,28,12,'مبنى رئاسة الجامعة — على يمينك عند الدخول من مدخل باب الزوار.');
building('annex','Annexe Rectorat','service',-132,-403,28,190,10,0,'Ù…Ù„Ø?Ù‚Ø© Ø±Ø¦Ø§Ø³Ø© Ø§Ù„Ø¬Ø§Ù…Ø¹Ø© (Annexe Rectorat).');
add({id:'auditorium',name:'Auditorium â€” Ø§Ù„Ù…Ø³Ù…Ø¹ (qat mhadrat)',category:'service',x:63,z:-401,desc:'Ø§Ù„Ù…Ø³Ù…Ø¹ (Salle des confÃ©rences) â€” Ø´Ø¨Ù‡ Ù…Ù†Ø?Ø±Ù? Ù…Ø³Ø§Ø?ØªÙ‡ 3276 Ù…Â² ÙˆÙ‚Ø§Ø¹Ø© Ø¨Ù€ 1800 Ù…Ù‚Ø¹Ø¯ØŒ Ø³Ù‚Ù? Ù…Ø§Ø¦Ù„ ÙˆÙˆØ§Ø¬Ù‡Ø© Ø¨Ø¯Ø¹Ø§Ù…Ø§Øª Ø®Ø±Ø³Ø§Ù†ÙŠØ© Ù…Ø«Ù„Ø«Ø© ØªØ·Ù„ Ø¹Ù„Ù‰ Ø§Ù„Ø¨Ø?ÙŠØ±Ø©.',group:null});
add({id:'village',name:'Village universitaire',category:'service',x:-260,z:-215,desc:'Ø§Ù„Ù‚Ø±ÙŠØ© Ø§Ù„Ø¬Ø§Ù…Ø¹ÙŠØ© (qryt aljamt) â€” Ù…Ù†Ù‡Ø§ ÙŠØ¨Ø¯Ø£ Passage couvert (le serpent). Ù?ÙŠÙ‡Ø§ Ù…Ø·Ø¹Ù… Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© ÙˆÙ…ÙƒØªØ¨ Ø§Ù„Ø¨Ø±ÙŠØ¯.',group:null});
building('resto-ens','Restaurant des enseignants','service',-324,-224,14,12,6,0,'Ù…Ø·Ø¹Ù… Ø§Ù„Ø£Ø³Ø§ØªØ°Ø© Ø¯Ø§Ø®Ù„ Ø§Ù„Ù‚Ø±ÙŠØ© Ø§Ù„Ø¬Ø§Ù…Ø¹ÙŠØ©.');
building('poste','Bureau d\'AlgÃ©rie Poste USTHB','service',-301,-157,12,9,6,0,'Ù…ÙƒØªØ¨ Ø§Ù„Ø¨Ø±ÙŠØ¯ (AlgÃ©rie Poste) Ø¯Ø§Ø®Ù„ Ø§Ù„Ù‚Ø±ÙŠØ© Ø§Ù„Ø¬Ø§Ù…Ø¹ÙŠØ©.');
building('maison-sc','Maison de la science','service',-210,-432,52,60,10,0,'Maison de la science (byt allm).');
building('omni','Salle omnisport','service',-300,-415,38,54,12,0,'Ø§Ù„Ù‚Ø§Ø¹Ø© Ù…ØªØ¹Ø¯Ø¯Ø© Ø§Ù„Ø±ÙŠØ§Ø¶Ø§Øª.');
building('buv-nw','Buvette','service',-286,-358,8,6,3,0,'Buvette.');
add({id:'terrain-foot',name:"Terrain football de l'USTHB",category:'service',x:-448,z:-196,desc:'Ù…Ù„Ø¹Ø¨ ÙƒØ±Ø© Ø§Ù„Ù‚Ø¯Ù… Ø¨Ù…Ø¶Ù…Ø§Ø± Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ù‚ÙˆÙ‰ Ø?ÙˆÙ„Ù‡ (Ù†Ø?Ùˆ 86Ã—128 Ù…).',group:null});
add({id:'serpent',name:'Passage couvert â€” Ø·Ø±ÙŠÙ‚ Ø§Ù„Ø£Ù?Ø¹Ù‰',category:'service',x:60,z:-234,desc:'Passage couvert (le serpent) â€” Ù…Ù…Ø± Ù…Ø³Ù‚ÙˆÙ? Ø·ÙˆÙŠÙ„ Ù…Ù† Ø§Ù„Ù‚Ø±ÙŠØ© Ø§Ù„Ø¬Ø§Ù…Ø¹ÙŠØ© Ø¥Ù„Ù‰ Bloc de liaison ÙˆÙƒÙ„ÙŠØ© Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…Ø¯Ù†ÙŠØ©. Ø§Ù„Ù…ÙƒØªØ¨Ø© Ø¹Ù„Ù‰ Ø¬Ø§Ù†Ø¨Ù‡.',group:null});
building('library','BibliothÃ¨que de l\'USTHB','service',180,-180,78,68,10,0,'Ø§Ù„Ù…ÙƒØªØ¨Ø© Ø§Ù„Ù…Ø±ÙƒØ²ÙŠØ© â€” Ø¹Ù„Ù‰ Ø¬Ø§Ù†Ø¨ Ø·Ø±ÙŠÙ‚ Ø§Ù„Ø£Ù?Ø¹Ù‰.');
function floorsEW(id,x,z,len,d,low,up){
 add({id:id+'a',name:low+' (RDC)',category:'block',x,z,desc:low+' Ù?ÙŠ Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£Ø±Ø¶ÙŠ â€” Ø§Ù„Ù?Ø±Ø¯ÙŠØ© (impaires) Ù?ÙŠ Ø§Ù„Ù†ØµÙ? Ø§Ù„ØºØ±Ø¨ÙŠ ÙˆØ§Ù„Ø²ÙˆØ¬ÙŠØ© (paires) Ù?ÙŠ Ø§Ù„Ù†ØµÙ? Ø§Ù„Ø´Ø±Ù‚ÙŠ.',group:null});
 add({id:id+'b',name:up+' (1er Ã©tage)',category:'block',x,z,desc:up+' Ù?ÙŠ Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£ÙˆÙ„ â€” Ø§Ù„Ù?Ø±Ø¯ÙŠØ© (impaires) Ù?ÙŠ Ø§Ù„Ù†ØµÙ? Ø§Ù„ØºØ±Ø¨ÙŠ ÙˆØ§Ù„Ø²ÙˆØ¬ÙŠØ© (paires) Ù?ÙŠ Ø§Ù„Ù†ØµÙ? Ø§Ù„Ø´Ø±Ù‚ÙŠ.',group:null});
}
floorsEW('bA',0,1,276,34,'Salles 100','Salles 200');
floorsEW('bB',0,72,276,32,'Salles 300','Salles 400');
function amphi(n,x,z){add({id:'amphi-'+n,name:'Amphi '+n,category:'amphi',x,z,desc:'Ù…Ø¯Ø±Ø¬ '+n+' â€” Ù…Ø¬Ù…Ø¹ Ø§Ù„Ù…Ø¯Ø±Ø¬Ø§Øª (Bloc de classes A/B).',group:null})}
[['L',-115,-96],['K',-109,-66],['H',-90,-96],['G',-77,-66],['I',-67,-96],['F',-55,-66],['J',-45,-96],['A',22,-96],['E',35,-66],['B',46,-96],['D',61,-66],['C',70,-96]].forEach(([n,x,z])=>amphi(n,x,z));
[['X',-122,143],['W',-92,158],['V',-88,128],['U',-66,158],['T',-60,128],['S',-42,158],['R',-34,128],['Z',30,158],['P',57,158],['O',76,128],['N',82,158],['M',110,143]].forEach(([n,x,z])=>amphi(n,x,z));
building('musalla','Salle de priÃ¨re â€” Ø§Ù„Ù…ØµÙ„Ù‰','service',-184,82,20,18,6,0,'Ù…ØµÙ„Ù‰ Ø§Ù„Ø¬Ø§Ù…Ø¹Ø© (Salle de priÃ¨re USTHB) â€” ØºØ±Ø¨ Bloc de classes B.',0x2f8f6a);
building('chaufferie','Chaufferie centrale des blocs','service',-178,25,10,10,5,0,'Ø§Ù„Ù…Ø?Ø·Ø© Ø§Ù„Ø?Ø±Ø§Ø±ÙŠØ© Ù„Ù„Ù…Ø¯Ø±Ø¬Ø§Øª ÙˆØ§Ù„Ù‚Ø§Ø¹Ø§Øª.',0x666b70);
building('buv-c','Buvette','service',-165,129,8,6,3,0,'Buvette.',0xe0a534);
building('buv-c2','Buvette 1','service',-173,-88,8,6,3,0,'Buvette 1.',0xe0a534);
lot('parking','Parking USTHB',215,125,100,110,.45,'Ù…ÙˆÙ‚Ù? Ø§Ù„Ø³ÙŠØ§Ø±Ø§Øª Ø§Ù„ÙƒØ¨ÙŠØ± Ø´Ø±Ù‚ Ù…Ø¬Ù…Ø¹ Ø§Ù„Ù…Ø¯Ø±Ø¬Ø§ØªØŒ Ù…Ø¹ Ù…Ø?Ø·Ø© Ø§Ù„Ø?Ø§Ù?Ù„Ø§Øª.');
building('bus','Station de bus','service',151,169,12,6,4,0,'Ù…Ø?Ø·Ø© Ø§Ù„Ø?Ø§Ù?Ù„Ø§Øª.',0x2a6fb0);
building('wc-n','WC','service',13,-81,8,6,3,0,'WC Ø¨ÙŠÙ† Ù…Ø¬Ù…ÙˆØ¹ØªÙŠ Ø§Ù„Ù…Ø¯Ø±Ø¬Ø§Øª Ø§Ù„Ø´Ù…Ø§Ù„ÙŠØ©.',0x9aa5ad);building('wc-s','WC','service',42,143,8,6,3,0,'WC Ø¨ÙŠÙ† Ù…Ø¬Ù…ÙˆØ¹ØªÙŠ Ø§Ù„Ù…Ø¯Ø±Ø¬Ø§Øª Ø§Ù„Ø¬Ù†ÙˆØ¨ÙŠØ©.',0x9aa5ad);
building('h1b','Hall TP NÂ°1 Â· Bloc B â€” R1â€“R8 / E1â€“E8','tp',-76,305,100,18,8,0,'Ø§Ù„Ù‚Ø§Ø¹Ø§Øª R1â€“R8 (Ø§Ù„Ø£Ø±Ø¶ÙŠ) ÙˆE1â€“E8 (Ø§Ù„Ø·Ø§Ø¨Ù‚) â€” Ù…Ø¹ WC.',0x9c8f7a);
building('h2b','Hall TP NÂ°2 Â· Bloc Bâ€™ â€” C1â€“C8 / D1â€“D8','tp',50,305,100,18,8,0,'Ø§Ù„Ù‚Ø§Ø¹Ø§Øª C1â€“C8 (Ø§Ù„Ø£Ø±Ø¶ÙŠ) ÙˆD1â€“D8 (Ø§Ù„Ø·Ø§Ø¨Ù‚) â€” Ù…Ø¹ WC.',0x9c8f7a);
building('ceil','Centre d\'enseignement intensif des langues (CEIL)','service',200,255,30,16,8,0,'Ù…Ø±ÙƒØ² Ø§Ù„ØªØ¹Ù„ÙŠÙ… Ø§Ù„Ù…ÙƒØ«Ù? Ù„Ù„ØºØ§Øª (CEIL) â€” Ù‚Ø±Ø¨ Ù…Ø±ÙƒØ² Ø§Ù„Ø£Ø±Ø´ÙŠÙ?.');
building('infirmerie','Infirmerie','service',200,285,16,12,5,0,'Ø§Ù„Ù…Ø³ØªÙˆØµÙ? (Infirmerie) â€” Ù‚Ø±Ø¨ Ù…Ø±ÙƒØ² Ø§Ù„Ø£Ø±Ø´ÙŠÙ?.',0xc0503a);
building('archives','Centre des archives de l\'USTHB','service',158,213,20,16,6,0,'Ù…Ø±ÙƒØ² Ø§Ù„Ø£Ø±Ø´ÙŠÙ?.');
lot('pk-s1','Parking',126,245,18,14,0,'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª.');lot('pk-s2','Parking',166,237,18,14,0,'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª.');lot('pk-s3','Parking',150,290,18,14,0,'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª.');
// residences south of the amphis
[['h1c','Hall TP NÂ°1 Â· Bloc C â€” TP Physique L1',-117,'TP de Physique L1 â€” Ø§Ù„Ø·Ø§Ø¨Ù‚: STU ÙˆSNV = TP INFO L1 Â· Ø§Ù„Ø£Ø±Ø¶ÙŠ: SM ÙˆST.'],['h1a','Hall TP NÂ°1 Â· Bloc A â€” TP Chim/Biol L1',-34,'TP Chimie/Biologie L1 â€” Ø§Ù„Ø£Ø±Ø¶ÙŠ: SNV Â· Ø§Ù„Ø·Ø§Ø¨Ù‚: SM ÙˆST.'],['h2c','Hall TP NÂ°2 Â· Bloc Câ€™ â€” TP L2 et L3',8,'TP de L2 ÙˆL3 â€” ÙƒÙ„ Ø§Ù„ØªØ®ØµØµØ§Øª (Biologie, Ã‰lectronique, Chimie, STU).'],['h2a','Hall TP NÂ°2 Â· Bloc Aâ€™ â€” TP L2, L3, Master',92,'TP de L2 (VOM: GP, GC ÙˆINFO) ÙˆL3 ÙˆMaster â€” ÙƒÙ„ Ø§Ù„ØªØ®ØµØµØ§Øª.']].forEach(([id,n,x,d])=>building(id,n,'tp',x,250,28,90,15,0,d,0x9c8f7a));

function masterU(id,name,x,z,info=''){return add({id,name,category:'service',x,z,desc:name+' â€” '+info,group:null})}
masterU('master1','Bloc de master 1',-321,270,'Ø¨Ù„ÙˆÙƒ Ø§Ù„Ù…Ø§Ø³ØªØ± 1.');
building('civil','FacultÃ© de GÃ©nie Civil','faculty',425,-234,217,26,14,0,'ÙƒÙ„ÙŠØ© Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…Ø¯Ù†ÙŠØ© â€” Ù?ÙŠ Ù†Ù‡Ø§ÙŠØ© Ø·Ø±ÙŠÙ‚ Ø§Ù„Ø£Ù?Ø¹Ù‰ Ø¨Ø¹Ø¯ Bloc de liaison.');
[['fgmgp','FacultÃ© de GÃ©nie MÃ©canique et GÃ©nie des ProcÃ©dÃ©s',324,-503],['earth','FacultÃ© des Sciences de la Terre (FSTGAT)',365,-444],['elec','FacultÃ© de GÃ©nie Ã‰lectrique',404,-385]].forEach(([id,n,x,z])=>building(id,n,'faculty',x,z,228,28,14,.55,n));
[['phys','FacultÃ© de Physique',419,-97],['chem','FacultÃ© de Chimie',381,-33],['bio','FacultÃ© des Sciences Biologiques',341,37]].forEach(([id,n,x,z])=>building(id,n,'faculty',x,z,226,28,14,-.56,n));
add({id:'cri',name:'Centre de calcul (CRI)',category:'service',x:471,z:-331,desc:'Ù…Ø±ÙƒØ² Ø§Ù„Ø?Ø³Ø§Ø¨ â€” Ù…Ø¨Ù†Ù‰ Ø¯Ø§Ø¦Ø±ÙŠ Ø´Ø±Ù‚ ÙƒÙ„ÙŠØ© Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„ÙƒÙ‡Ø±Ø¨Ø§Ø¦ÙŠØ©.',group:null});
building('plateau','Plateau technique des analyses physico-chimiques','service',382,-598,40,30,8,0,'Plateau technique des analyses physico-chimiques.');
building('docmeca','Service de gestion du fond documentaire (gÃ©nie mÃ©canique)','service',200,-440,16,14,6,0,'Ù…ØµÙ„Ø?Ø© Ø§Ù„ØªÙˆØ«ÙŠÙ‚ â€” Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠØ©.');
add({id:'passage-fac',name:'Passage couvert des facultÃ©s (Bloc de liaison) â€” Ù…Ù…Ø± Ù…ØºØ·Ù‰',category:'service',x:307,z:-200,desc:'Ù…Ù…Ø± Ù…ØºØ·Ù‰ Ù…Ø«Ù„ Ø·Ø±ÙŠÙ‚ Ø§Ù„Ø£Ù?Ø¹Ù‰ Ø£Ù…Ø§Ù… Ø§Ù„ÙƒÙ„ÙŠØ§Øª: Ù…Ù† ÙƒÙ„ÙŠØ© Ø§Ù„Ù‡Ù†Ø¯Ø³Ø© Ø§Ù„Ù…ÙŠÙƒØ§Ù†ÙŠÙƒÙŠØ© ÙˆÙ‡Ù†Ø¯Ø³Ø© Ø§Ù„Ø·Ø±Ø§Ø¦Ù‚ Ø¥Ù„Ù‰ ÙƒÙ„ÙŠØ© Ø§Ù„Ø¹Ù„ÙˆÙ… Ø§Ù„Ø¨ÙŠÙˆÙ„ÙˆØ¬ÙŠØ©.',group:null});
building('maths','FacultÃ© de MathÃ©matiques','faculty',617,-418,60,36,14,0,'ÙƒÙ„ÙŠØ© Ø§Ù„Ø±ÙŠØ§Ø¶ÙŠØ§Øª (Ù…Ø¹ Ø¥Ø¯Ø§Ø±Ø© Ø§Ù„ÙƒÙ„ÙŠØ©) â€” Ù‚Ø±Ø¨ Bd Kada Rezig.');
building('blocB','Bloc pÃ©dagogique B','faculty',574,-441,30,20,10,0,'Bloc pÃ©dagogique B.');
building('info','FacultÃ© d\'Informatique','faculty',635,-240,40,100,14,0,'ÙƒÙ„ÙŠØ© Ø§Ù„Ø¥Ø¹Ù„Ø§Ù… Ø§Ù„Ø¢Ù„ÙŠ â€” Ø¬Ù†ÙˆØ¨ ÙƒÙ„ÙŠØ© Ø§Ù„Ø±ÙŠØ§Ø¶ÙŠØ§Øª.');
building('conf','Salle de confÃ©rence','service',617,-159,22,16,8,0,'Ù‚Ø§Ø¹Ø© Ø§Ù„Ù…Ø?Ø§Ø¶Ø±Ø§Øª Ø¨Ø¬Ø§Ù†Ø¨ ÙƒÙ„ÙŠØ© Ø§Ù„Ø¥Ø¹Ù„Ø§Ù… Ø§Ù„Ø¢Ù„ÙŠ.');
building('buv-e','Buvette','service',587,-106,8,6,3,0,'Buvette.');
building('halltech','Hall Technologique','tp',700,20,45,90,12,0,'Hall technologie â€” Ù‚Ø±Ø¨ Bd Kada Rezig.');
building('cryo','Annexes + CryogÃ©nie (les ateliers)','service',613,92,24,30,8,0,'Annexes + CryogÃ©nie (les ateliers).');
building('magbio','Magasin de biologie','service',620,134,16,14,5,0,'Magasin de biologie.');
building('chalets','Chalets GÃ©nie Civil + salles de dessin','service',580,161,30,24,5,0,'Chalets gÃ©nie civil + salles de dessin.');
gate('entree-bd2','مدخل الكليات الشرقي — شارع كادا رزيق',752,-192,-1.1,'مدخل الكليات الشرقية من جهة شارع كادا رزيق.');
gate('entree-bd','مدخل شارع كادا رزيق — الجهة الشرقية',850,216,Math.PI/2,'مدخل الحرم الشرقي من شارع كادا رزيق باتجاه القاعة التكنولوجية والكليات.');
lot('pk-e1','Parking',730,-190,12,120,.3,'موقف سيارات على شارع كادا رزيق.');lot('pk-e2','Parking',730,60,12,60,.3,'موقف سيارات على شارع كادا رزيق.');
function distSeg(px,pz,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L=dx*dx+dz*dz||1;const t=Math.max(0,Math.min(1,((px-a[0])*dx+(pz-a[1])*dz)/L));return Math.hypot(a[0]+t*dx-px,a[1]+t*dz-pz)}

if(!window.USTHB_MAP_DATA)throw new Error('تعذر تحميل بيانات خريطة OpenStreetMap المحلية.');
const mapData=window.USTHB_MAP_DATA;
const actualMeshes=[];
function cleanRing(points){const ring=[];points.forEach(p=>{const prev=ring[ring.length-1];if(!prev||Math.hypot(p[0]-prev[0],p[1]-prev[1])>1e-3)ring.push(p)});if(ring.length>1&&Math.hypot(ring[0][0]-ring[ring.length-1][0],ring[0][1]-ring[ring.length-1][1])<=1e-3)ring.pop();if(ring.length<3)throw new Error('Invalid map polygon: fewer than three unique vertices.');return ring}
function shapeFrom(points,holes=[]){const outer=cleanRing(points),s=new THREE.Shape();outer.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));s.closePath();holes.forEach(r=>{const ring=cleanRing(r),h=new THREE.Path();ring.forEach((p,i)=>i?h.lineTo(p[0],-p[1]):h.moveTo(p[0],-p[1]));h.closePath();s.holes.push(h)});return s}
function polygonCenter(points){let area=0,x=0,z=0;for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length],c=a[0]*b[1]-b[0]*a[1];area+=c;x+=(a[0]+b[0])*c;z+=(a[1]+b[1])*c}return Math.abs(area)<1e-6?[points[0][0],points[0][1]]:[x/(3*area),z/(3*area)]}
function polygonContains(point,points){let inside=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a[1]>point[1])!==(b[1]>point[1])&&point[0]<(b[0]-a[0])*(point[1]-a[1])/((b[1]-a[1])||1e-9)+a[0])inside=!inside}return inside}
function flatArea(points,material,y){const g=new THREE.ShapeGeometry(shapeFrom(points));g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,material);m.position.y=y;m.receiveShadow=true;scene.add(m);return m}
const facadeFrames=[],facadeGlazing=[],arcadeFrames=[],arcadeGlazing=[],classroomArches=[],classroomCradles=[],classroomMullions=[],masterBlueGlass=[],masterMullions=[],masterBelly=[],masterCreamBands=[],liaisonPiers=[],facultyPiers=[],serpentSupports=[],facadeTransform=new THREE.Object3D();
const masterBellyGeometry=(()=>{
 const s=new THREE.Shape();
 s.moveTo(0,-.5);s.quadraticCurveTo(.95,-.38,1,0);s.quadraticCurveTo(.95,.38,0,.5);s.closePath();
 const g=new THREE.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:8});
 g.translate(0,0,-.5);g.rotateY(-Math.PI/2);return g;
})();
const masterSolidParts=mapData.buildings.filter(b=>{const n=Number(b.id);return n>=1442634336&&n<=1442634377&&b.b===0&&b.h>=8});
function addFacadeInstance(target,x,y,z,rotation,width,height,depth){
 facadeTransform.position.set(x,y,z);facadeTransform.rotation.set(0,rotation,0);facadeTransform.scale.set(width,height,depth);facadeTransform.updateMatrix();target.push(facadeTransform.matrix.clone())
}
function archShape(width,rise){
 const radius=Math.min(width/2,rise*.48),springline=rise-radius,s=new THREE.Shape();s.moveTo(-width/2,0);s.lineTo(width/2,0);s.lineTo(width/2,springline);s.absarc(0,springline,radius,0,Math.PI,false);s.closePath();return s
}
const archFrameGeometry=(()=>{
 const s=archShape(1,1),h=new THREE.Path();h.moveTo(-.41,0);h.lineTo(.41,0);h.lineTo(.41,.55);h.absarc(0,.55,.41,0,Math.PI,false);h.closePath();s.holes.push(h);
 const g=new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false,curveSegments:8});g.translate(0,0,-.06);return g
})();
const niemeyerArchGeometry=(()=>{
 const s=new THREE.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(.5,1);s.lineTo(-.5,1);s.closePath();
 const h=new THREE.Path();h.moveTo(-.39,0);h.lineTo(.39,0);h.lineTo(.39,.72);h.quadraticCurveTo(.39,.90,.15,.90);h.lineTo(-.15,.90);h.quadraticCurveTo(-.39,.90,-.39,.72);h.closePath();
 s.holes.push(h);
 const g=new THREE.ExtrudeGeometry(s,{depth:.86,bevelEnabled:false,curveSegments:5});g.translate(0,0,-.43);return g
})();
const classroomCradleGeometry=(()=>{
 const s=new THREE.Shape(),segs=10,rx=.40,ry=.22,th=.048;
 for(let i=0;i<=segs;i++){const a=Math.PI+Math.PI*i/segs,x=Math.cos(a)*rx,y=Math.sin(a)*ry;i?s.lineTo(x,y):s.moveTo(x,y)}
 for(let i=segs;i>=0;i--){const a=Math.PI+Math.PI*i/segs,x=Math.cos(a)*(rx-th),y=Math.sin(a)*(ry-th);s.lineTo(x,y)}
 s.closePath();
 return new THREE.ExtrudeGeometry(s,{depth:1.15,bevelEnabled:false,curveSegments:1})
})();
function addClassroomStair(x,z,nx,nz,material){
 const g=new THREE.Group();
 const profile=new THREE.Shape();
 profile.moveTo(-6.2,0);profile.lineTo(-4.1,0);profile.lineTo(2.4,3.4);profile.lineTo(6.8,3.4);profile.lineTo(6.8,4.9);profile.lineTo(2.0,4.9);profile.lineTo(-6.2,.95);profile.closePath();
 const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(profile,{depth:2.3,bevelEnabled:false}),material);
 shell.position.z=-1.15;shell.castShadow=true;shell.receiveShadow=true;g.add(shell);
 const bridge=new THREE.Mesh(new THREE.BoxGeometry(4.4,.55,2.4),material);
 bridge.position.set(4.5,3.85,-2.1);bridge.castShadow=true;bridge.receiveShadow=true;g.add(bridge);
 g.position.set(x+nx*2.15,0,z+nz*2.15);g.rotation.y=Math.atan2(nx,nz);scene.add(g);
}
const archGlassGeometry=new THREE.ShapeGeometry(archShape(.82,.88));
function addArchInstance(target,x,y,z,rotation,width,height){
 addFacadeInstance(target,x,y,z,rotation,width,height,1)
}
function beamBetween(start,end,width,depth,material){
 const a=new THREE.Vector3(start[0],start[1],start[2]),b=new THREE.Vector3(end[0],end[1],end[2]),direction=b.clone().sub(a);
 const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,direction.length(),depth),material);mesh.position.copy(a.add(b).multiplyScalar(.5));mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());mesh.castShadow=true;scene.add(mesh)
}
const sharedMats=new Map();
function sharedMat(color,rough=.86,textured=false){const k=color+'|'+rough+'|'+(textured?1:0);if(!sharedMats.has(k))sharedMats.set(k,textured?new THREE.MeshStandardMaterial({color,roughness:rough,map:concreteTex}):mat(color,rough));return sharedMats.get(k)}
flatArea(mapData.campus,new THREE.MeshStandardMaterial({color:0x89936c,roughness:1}),.04);
mapData.water.forEach(w=>{
 if(w.n){
  const cx=w.p.reduce((s,p)=>s+p[0],0)/w.p.length,cz=w.p.reduce((s,p)=>s+p[1],0)/w.p.length;
  const rimPts=w.p.map(p=>{const dx=p[0]-cx,dz=p[1]-cz,l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*1.8,p[1]+dz/l*1.8]});
  flatArea(rimPts,sharedMat(0xd6cfc0,.94),.07);
 }
 flatArea(w.p,waterMat,.11);
});
const gateNames={
 entree:{name:'مدخل باب الزوار الرئيسي',desc:'المدخل الرئيسي لجامعة USTHB من جهة باب الزوار.'},
 'entree-nw':{name:'مدخل الجهة الغربية — قرب الرئاسة',desc:'مدخل جهة الرئاسة والغرب داخل الحرم الجامعي.'},
 'entree-n':{name:'مدخل الجامعة الشمالي — طريق باب الزوار',desc:'مدخل الحرم الشمالي من جهة طريق باب الزوار.'},
 'entree-ne':{name:'مدخل الكليات الشمالي — شارع كادا رزيق',desc:'مدخل الكليات الشمالية من جهة شارع كادا رزيق.'},
 'entree-bd':{name:'مدخل شارع كادا رزيق — الجهة الشرقية',desc:'مدخل الجامعة من جهة شارع كادا رزيق، باتجاه القاعة التكنولوجية والكليات.'},
 'entree-bd2':{name:'مدخل الكليات الشرقي — شارع كادا رزيق',desc:'مدخل الكليات الشرقية من جهة شارع كادا رزيق.'},
 'entree-se':{name:'مدخل الجنوب الشرقي — محطة القطار وCEIL',desc:'مدخل الجنوب الشرقي باتجاه محطة القطار ومركز CEIL والأرشيف.'}
};
[
 {id:'entree-nw',n:'مدخل الجهة الغربية — قرب الرئاسة',p:[-230.0,-376.0]},
 {id:'entree-n',n:'مدخل الجامعة الشمالي — طريق باب الزوار',p:[216.3,-749.8]},
 {id:'entree-ne',n:'مدخل الكليات الشمالي — شارع كادا رزيق',p:[581.5,-477.4]},
 {id:'entree-se',n:'مدخل الجنوب الشرقي — محطة القطار وCEIL',p:[467.6,251.4]}
].forEach(extra=>{if(!mapData.gates.some(g=>g.id===extra.id))mapData.gates.push(extra)});
mapData.gates.forEach((g,gi)=>{
 g.x=g.p[0];g.z=g.p[1];const info=gateNames[g.id]||{name:'Ù…Ø¯Ø®Ù„ â€” '+g.n,desc:'Ù…Ø¯Ø®Ù„ Ù…Ø³Ø¬Ù„ Ø¹Ù„Ù‰ Ø®Ø±ÙŠØ·Ø© OpenStreetMap.'};g.name=info.name;g.desc=info.desc+' ('+g.n+')';
 const marker=new THREE.Group(),pinMat=new THREE.MeshBasicMaterial({color:0x28664d}),ring=new THREE.Mesh(new THREE.RingGeometry(4.5,6.5,28),new THREE.MeshBasicMaterial({color:0xe6b85c,side:THREE.DoubleSide}));
 ring.rotation.x=-Math.PI/2;ring.position.y=.2;marker.add(ring);
 const stem=new THREE.Mesh(new THREE.CylinderGeometry(.8,1,8.5,10),pinMat);stem.position.y=4.2;marker.add(stem);
 const head=new THREE.Mesh(new THREE.SphereGeometry(3.2,14,10),pinMat);head.position.y=10.4;marker.add(head);
 marker.position.set(g.x,0,g.z);scene.add(marker);g.marker=marker;g.markerParts=marker.children;
 // 3D concrete & USTHB-green entrance arch portal aligned with nearest perimeter edge.
 let bestEdgeAngle=0,bestEdgeDist=Infinity;
 for(let i=1;i<mapData.campus.length;i++){
  const a=mapData.campus[i-1],b=mapData.campus[i],mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,d=Math.hypot(g.x-mx,g.z-mz);
  if(d<bestEdgeDist){bestEdgeDist=d;bestEdgeAngle=-Math.atan2(b[1]-a[1],b[0]-a[0])}
 }
 const portal=new THREE.Group(),pStone=sharedMat(0xd6cfc0,.9,true),pGreen=sharedMat(0x215c43,.65);
 [-5.5,5.5].forEach(ox=>{const col=new THREE.Mesh(new THREE.BoxGeometry(1.1,5.2,1.3),pStone);col.position.set(ox,2.6,0);col.castShadow=true;portal.add(col)});
 const lintel=new THREE.Mesh(new THREE.BoxGeometry(13.2,1.25,1.6),pGreen);lintel.position.y=5.4;lintel.castShadow=true;portal.add(lintel);
 portal.position.set(g.x,0,g.z);portal.rotation.y=bestEdgeAngle;scene.add(portal);
 g.markerLabel=label(g.name,g.x-(g.id==='entree-bd'?38:0),g.z,16,1.55);g.markerLabel.userData.alwaysVisible=true;g.markerLabel.visible=true;
 g.markerParts.forEach(part=>actualMeshes.push(part))
});
{
 // Subtle concrete perimeter wall curb along the campus boundary.
 const pos=[],idx=[],wallH=1.35,wallT=.45;
 for(let i=1;i<mapData.campus.length;i++){
  const a=mapData.campus[i-1],b=mapData.campus[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
  if(L<.5)continue;
  if(mapData.gates.some(g=>Math.hypot((a[0]+b[0])/2-g.x,(a[1]+b[1])/2-g.z)<14))continue;
  const nx=-dz/L*wallT,nz=dx/L*wallT,base=pos.length/3;
  pos.push(a[0]+nx,0,a[1]+nz, b[0]+nx,0,b[1]+nz, b[0]+nx,wallH,b[1]+nz, a[0]+nx,wallH,a[1]+nz,
           a[0]-nx,0,a[1]-nz, b[0]-nx,0,b[1]-nz, b[0]-nx,wallH,b[1]-nz, a[0]-nx,wallH,a[1]-nz);
  idx.push(base,base+1,base+2, base,base+2,base+3, base+5,base+4,base+7, base+5,base+7,base+6, base+3,base+2,base+6, base+3,base+6,base+7);
 }
 if(pos.length){const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));wg.setIndex(idx);wg.computeVertexNormals();const wallMesh=new THREE.Mesh(wg,sharedMat(0xcac3b5,.95,true));wallMesh.receiveShadow=true;scene.add(wallMesh)}
}
mapData.buildings.forEach(f=>{
 if(/^14420080(5[5-9]|6\d|7[1-4])$/.test(f.id))return;
 const masterIdNum=Number(f.id);
 if(masterIdNum>=1442634336&&masterIdNum<=1442634356)return;
 const isMaster=masterIdNum>=1442634357&&masterIdNum<=1442634377,isMasterPlinth=f.id==='1442634372',isMasterSkybox=isMaster&&f.b>=14,isMasterTower=f.id==='1442634366';
 const n=String(f.n||'').toLowerCase(),normalizedName=n.normalize('NFD').replace(/[\u0300-\u036f]/g,''),isAmphi=normalizedName.startsWith('amphitheatre')||/^amphi(?:\s|$)/.test(normalizedName),isLinkage=n==='bloc de liaison',isSerpent=/passage couvert.*serpent/.test(normalizedName),isFaculty=/facult/.test(normalizedName),isAuditorium=n==='auditorium',isRectorat=normalizedName==='rectorat',isLibrary=f.id==='42789757',isCri=f.id==='r17019279',isVillage=f.id==='r19723342',isMusalla=f.id==='226879786'||/priere/.test(normalizedName),isClassroom=/bloc de classes|salles (impaires|paires)/.test(n);
 const height=isSerpent?Math.max(.3,f.h-f.b):isMasterPlinth?.14:isAuditorium?18:isClassroom?8.2:Math.max(2,f.h-f.b),classroomGap=isClassroom?1.1:0;
 const wallHex=isMasterPlinth?0xd2cabd:(isMasterSkybox||isMasterTower)?0x2f5b7a:isMaster?0xebe6dc:isAuditorium?0xd3cbb9:isRectorat?0xd8d2c5:isLibrary?0xcfc9bc:isCri?0xd4ccc0:isAmphi?0xc8c0b1:isVillage?0xf0ebe0:0xffffff;
 const roofHex=isMasterPlinth?0xd7d0c2:(isMasterSkybox||isMasterTower)?0x2c3238:isMaster?0xe2ddd2:isAuditorium?0xded7c8:isRectorat?0xe3ddd0:isLibrary?0xdad4c7:isCri?0xe0d9cc:isAmphi?0xd7d0c2:isVillage?0xc87d4b:0xffffff;
 const useConcrete=isMasterPlinth||(isMaster&&!isMasterSkybox&&!isMasterTower)||isAuditorium||isRectorat||isLibrary||isCri||isAmphi||isSerpent||isLinkage||isFaculty;
 const wall=(isMasterSkybox||isMasterTower)?new THREE.MeshStandardMaterial({color:wallHex,roughness:.18,metalness:.36}):sharedMat(wallHex,.92,useConcrete),roof=sharedMat(roofHex,(isMasterSkybox||isMasterTower)?.78:.88,useConcrete);
 let mesh;
 if(isClassroom){
  // Two storeys behind Niemeyer concrete arches: dark curtain-wall glazing, thin mid-slab, concrete roof fascia.
  const storey=(height-classroomGap)/2,parts=[];
  const stack=(depth,y,material,ring,band)=>{
   const geo=new THREE.ExtrudeGeometry(shapeFrom(ring||f.p,f.holes),{depth,bevelEnabled:false});geo.rotateX(-Math.PI/2);
   const part=new THREE.Mesh(geo,[material,material]);part.position.y=y;part.castShadow=true;part.receiveShadow=true;part.userData.osmFeature=f;
   if(band)part.userData.floorBand=true;
   scene.add(part);parts.push(part);return part
  };
  const cx=f.p.reduce((s,p)=>s+p[0],0)/f.p.length,cz=f.p.reduce((s,p)=>s+p[1],0)/f.p.length;
  const bandRing=f.p.map(p=>{const dx=p[0]-cx,dz=p[1]-cz,l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*.22,p[1]+dz/l*.22]});
  const glassWall=()=>new THREE.MeshStandardMaterial({color:0x1f2b35,roughness:.26,metalness:.18});
  stack(storey,f.b+.06,glassWall());
  stack(classroomGap,f.b+.06+storey,mat(0x7c7972,.95),bandRing,true);
  stack(storey,f.b+.06+storey+classroomGap,glassWall());
  const capRing=f.p.map(p=>{const dx=p[0]-cx,dz=p[1]-cz,l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*.55,p[1]+dz/l*.55]});
  stack(.55,f.b+.06+height,sharedMat(0x9b978e,.92,true),capRing,true);
  // The two occupied storeys, tagged so a room search can tint exactly one floor.
  parts[0].userData.floorLevel='ground';
  parts[2].userData.floorLevel='first';
  mesh=parts[0];f.parts=parts;f.meshes=parts;f.storey=(height-classroomGap)/2;
  f.floorMeshes={ground:parts[0],first:parts[2]}
 }else{
  const g=new THREE.ExtrudeGeometry(shapeFrom(f.p,f.holes),{depth:height,bevelEnabled:false});
  g.rotateX(-Math.PI/2);
  if(isAuditorium){
   const xs=f.p.map(p=>p[0]),minX=Math.min(...xs),span=Math.max(...xs)-minX||1,pos=g.attributes.position;
   for(let i=0;i<pos.count;i++)if(pos.getY(i)>.5)pos.setY(i,6+12*(pos.getX(i)-minX)/span);
   g.computeVertexNormals();
   const acx=f.p.reduce((s,p)=>s+p[0],0)/f.p.length,acz=f.p.reduce((s,p)=>s+p[1],0)/f.p.length;
   const roofRing=f.p.map(p=>{const dx=p[0]-acx,dz=p[1]-acz,l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*1.5,p[1]+dz/l*1.5]});
   const rg=new THREE.ExtrudeGeometry(shapeFrom(roofRing,f.holes),{depth:.9,bevelEnabled:false});rg.rotateX(-Math.PI/2);
   const rPos=rg.attributes.position;
   for(let i=0;i<rPos.count;i++){const ySlope=6+12*(rPos.getX(i)-minX)/span;rPos.setY(i,rPos.getY(i)>.4?ySlope+.85:ySlope-.15)}
   rg.computeVertexNormals();
   const roofSlab=new THREE.Mesh(rg,roof);roofSlab.position.y=f.b+.06;roofSlab.castShadow=true;roofSlab.receiveShadow=true;scene.add(roofSlab);
  }else if(isAmphi){
   const ac=polygonCenter(f.p),hub=ac[1]<55?[42,0]:[141,123];
   const ax=ac[0]-hub[0],az=ac[1]-hub[1],al=Math.hypot(ax,az)||1,ux=ax/al,uz=az/al;
   let minProj=Infinity,maxProj=-Infinity;
   f.p.forEach(p=>{const pr=(p[0]-ac[0])*ux+(p[1]-ac[1])*uz;if(pr<minProj)minProj=pr;if(pr>maxProj)maxProj=pr});
   const span=maxProj-minProj||1,pos=g.attributes.position;
   for(let i=0;i<pos.count;i++)if(pos.getY(i)>.5){const pr=(pos.getX(i)-ac[0])*ux+(pos.getZ(i)-ac[1])*uz;pos.setY(i,height*(.62+.38*(pr-minProj)/span))}
   g.computeVertexNormals();
  }
  mesh=new THREE.Mesh(g,[wall,roof]);mesh.position.y=f.b+.06;mesh.castShadow=height>=4;mesh.receiveShadow=true;mesh.userData.osmFeature=f;scene.add(mesh);
  if(isLibrary||isRectorat||isFaculty||isCri||isSerpent||isMasterSkybox||isMasterTower||(isMaster&&!isMasterPlinth&&height>=10)){
   const lcx=f.p.reduce((s,p)=>s+p[0],0)/f.p.length,lcz=f.p.reduce((s,p)=>s+p[1],0)/f.p.length;
   const out=isLibrary?2.2:isCri?1.6:isSerpent?1.1:isMasterSkybox?.85:isMaster?.58:.85;
   const eaveRing=f.p.map(p=>{const dx=p[0]-lcx,dz=p[1]-lcz,l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*out,p[1]+dz/l*out]});
   const eaveGeo=new THREE.ExtrudeGeometry(shapeFrom(eaveRing,f.holes),{depth:isLibrary?.85:isMasterSkybox?.75:.55,bevelEnabled:false});eaveGeo.rotateX(-Math.PI/2);
   const eave=new THREE.Mesh(eaveGeo,roof);eave.position.y=f.b+height+.06;eave.castShadow=true;eave.receiveShadow=true;scene.add(eave);
   if(isMasterSkybox){
    const soffitRing=f.p.map(p=>{const dx=p[0]-lcx,dz=p[1]-lcz,l=Math.hypot(dx,dz)||1;return[p[0]+dx/l*.42,p[1]+dz/l*.42]});
    const soffitGeo=new THREE.ExtrudeGeometry(shapeFrom(soffitRing,f.holes),{depth:.6,bevelEnabled:false});soffitGeo.rotateX(-Math.PI/2);
    const soffit=new THREE.Mesh(soffitGeo,roof);soffit.position.y=f.b+.04;soffit.castShadow=true;soffit.receiveShadow=true;scene.add(soffit);
   }
  }
 }
 const area=f.p.reduce((sum,p,i)=>{const q=f.p[(i+1)%f.p.length];return sum+p[0]*q[1]-q[0]*p[1]},0);
 const points=f.p.length>2&&f.p[0][0]===f.p[f.p.length-1][0]&&f.p[0][1]===f.p[f.p.length-1][1]?f.p.slice(0,-1):f.p;
 const floors=isClassroom?2:Math.max(1,Math.min(7,Math.floor(height/3.4))),floorHeight=height/floors;
 let longestEdge=null;
 for(let i=0;i<points.length;i++){
  const a=points[i],b=points[(i+1)%points.length],dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
  if(!longestEdge||length>longestEdge.length)longestEdge={a,b,dx,dz,length};
  const isMasterBellyWing=f.id==='1442634350'||f.id==='1442634371';
  if(length<(isMasterBellyWing?2.2:4.5))continue;
  const nx=(area>0?dz:-dz)/length,nz=(area>0?-dx:dx)/length,rotation=Math.atan2(-dz,dx)+(area>0?Math.PI:0);
  if(isSerpent){
   const count=Math.floor(length/7);
   for(let index=1;index<=count;index++){
    const offset=length*index/(count+1),x=a[0]+dx/length*offset-nx*.45,z=a[1]+dz/length*offset-nz*.45;
    addFacadeInstance(serpentSupports,x,(f.b+.04)/2,z,0,.42,f.b+.04,.42)
   }
  }else if(isClassroom){
   // Skip internal seam edges where wing polygons meet the central connector.
   const isSeam=Math.abs(length-22.5)<.7||(/^(1241366129|1241366130|1241366131)$/.test(f.id)&&Math.abs(length-11.25)<.4);
   if(!isSeam&&length>=12){
    const count=Math.max(2,Math.round(length/5.4)),spacing=length/count,bayWidth=spacing*.98;
    const tx=dx/length,tz=dz/length;
    for(let index=0;index<count;index++){
     const offset=spacing*(index+.5),x=a[0]+tx*offset,z=a[1]+tz*offset;
     addFacadeInstance(classroomArches,x+nx*.42,f.b+.06,z+nz*.42,rotation,bayWidth,height,1);
     addFacadeInstance(classroomCradles,x+nx*.14,f.b+4.32,z+nz*.14,rotation,bayWidth,height*.45,1);
     [-.13,.13].forEach(mOff=>addFacadeInstance(classroomMullions,x+tx*(bayWidth*mOff)+nx*.06,f.b+height*.48,z+tz*(bayWidth*mOff)+nz*.06,rotation,.09,height*.88,.12));
     addFacadeInstance(classroomMullions,x+nx*.06,f.b+height*.46,z+nz*.06,rotation,bayWidth*.78,.1,.12);
    }
   }
  }else if(isMaster){
   if(isMasterPlinth||height<=5)continue;
   const tx=dx/length,tz=dz/length,mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2;
   if(isMasterSkybox){
    [f.b+.35,f.b+height*.26,f.b+height*.52,f.b+height*.77,f.b+height-.25].forEach((ry,ri)=>{
     addFacadeInstance(masterMullions,mx+nx*.07,ry,mz+nz*.07,rotation,length+.16,ri===0||ri===4?.44:.1,.12);
    });
    const mCount=Math.max(3,Math.round(length/2.8));
    for(let mi=0;mi<=mCount;mi++){
     const ox=a[0]+tx*(length*mi/mCount)+nx*.07,oz=a[1]+tz*(length*mi/mCount)+nz*.07;
     addFacadeInstance(masterMullions,ox,f.b+height/2+.06,oz,rotation,.1,height,.11);
    }
    if(length>40){
     [0.24,0.52,0.78].forEach(frac=>{
      const vx=a[0]+tx*(length*frac)+nx*.22,vz=a[1]+tz*(length*frac)+nz*.22;
      addFacadeInstance(masterMullions,vx,f.b+height*.64,vz,rotation,2.4,1.3,.32);
     });
     const pCols=Math.max(6,Math.round(length/11.4)),pStep=length/pCols;
     let prevPt=null;
     for(let pi=0;pi<=pCols;pi++){
      const px=a[0]+tx*(pi*pStep)+nx*.45,pz=a[1]+tz*(pi*pStep)+nz*.45;
      const blocked=masterSolidParts.some(sp=>polygonContains([px,pz],sp.p)||polygonContains([px-nx*1.2,pz-nz*1.2],sp.p));
      if(!blocked){
       addFacadeInstance(facultyPiers,px,f.b/2,pz,rotation,.92,f.b,1.08);
       if(prevPt){
        const bx=(prevPt[0]+px)/2,bz=(prevPt[1]+pz)/2;
        [5.2,10.2,f.b-.35].forEach(by=>addFacadeInstance(facultyPiers,bx,by,bz,rotation,pStep+.2,.68,.84));
       }
       prevPt=[px,pz];
      }else prevPt=null;
     }
    }
   }else if(isMasterTower){
    [3.1,6.0,9.0,12.0,14.6].forEach(ry=>addFacadeInstance(masterMullions,mx+nx*.07,ry,mz+nz*.07,rotation,length+.14,.14,.12));
    const tCols=Math.max(2,Math.round(length/2.1));
    for(let ti=0;ti<=tCols;ti++){
     const ox=a[0]+tx*(length*ti/tCols)+nx*.07,oz=a[1]+tz*(length*ti/tCols)+nz*.07;
     addFacadeInstance(masterMullions,ox,height/2+.06,oz,rotation,.12,height,.12);
    }
    addFacadeInstance(masterMullions,mx+nx*.1,1.6,mz+nz*.1,rotation,Math.min(2.6,length*.45),3.05,.18);
   }else if(isMasterBellyWing){
    addFacadeInstance(masterBlueGlass,mx+nx*.06,1.45,mz+nz*.06,rotation,length+.16,1.45,.1);
    addFacadeInstance(masterBlueGlass,mx+nx*.06,8.45,mz+nz*.06,rotation,length+.16,1.55,.1);
    [0.72,2.18,7.68,9.22].forEach(ry=>addFacadeInstance(masterMullions,mx+nx*.1,ry,mz+nz*.1,rotation,length+.18,.09,.12));
    const ribM=Math.max(1,Math.round(length/2.3));
    for(let ri=0;ri<=ribM;ri++){
     const rx=a[0]+tx*(length*ri/ribM)+nx*.1,rz=a[1]+tz*(length*ri/ribM)+nz*.1;
     addFacadeInstance(masterMullions,rx,1.45,rz,rotation,.08,1.5,.12);
     addFacadeInstance(masterMullions,rx,8.45,rz,rotation,.08,1.6,.12);
    }
    addFacadeInstance(masterBelly,mx+nx*.02,4.9,mz+nz*.02,rotation,length+.2,4.6,1.25);
    const slits=Math.max(1,Math.round(length/2.55)),sStep=length/slits;
    for(let si=0;si<slits;si++){
     const sx=a[0]+tx*(sStep*(si+.5)),sz=a[1]+tz*(sStep*(si+.5));
     addFacadeInstance(masterMullions,sx+nx*1.15,4.9,sz+nz*1.15,rotation,.98,3.05,.26);
     addFacadeInstance(masterBlueGlass,sx+nx*1.18,4.9,sz+nz*1.18,rotation,.80,2.86,.28);
    }
   }else if(height>=13&&length>40){
    const slits=Math.floor(length/2.55),sStep=length/slits;
    for(let si=0;si<slits;si++){
     const sx=a[0]+tx*(sStep*(si+.5)),sz=a[1]+tz*(sStep*(si+.5));
     [2.4,11.4].forEach(sy=>{
      addFacadeInstance(masterMullions,sx+nx*.08,sy,sz+nz*.08,rotation,1.08,3.28,.12);
      addFacadeInstance(masterBlueGlass,sx+nx*.12,sy,sz+nz*.12,rotation,.88,3.08,.12);
     });
     const px=a[0]+tx*(sStep*si)+nx*.12,pz=a[1]+tz*(sStep*si)+nz*.12;
     addFacadeInstance(masterCreamBands,px,2.4,pz,rotation,.44,3.9,.32);
     addFacadeInstance(masterCreamBands,px,11.4,pz,rotation,.44,4.0,.32);
    }
    [4.65,8.2,14.35].forEach(cy=>addFacadeInstance(masterCreamBands,mx+nx*.2,cy,mz+nz*.2,rotation,length+.25,.42,.52));
    addFacadeInstance(masterBlueGlass,mx+nx*.06,6.45,mz+nz*.06,rotation,length+.1,2.25,.12);
    const rCols=Math.floor(length/2.6);
    for(let ri=0;ri<=rCols;ri++){
     const rx=a[0]+tx*(length*ri/rCols)+nx*.12,rz=a[1]+tz*(length*ri/rCols)+nz*.12;
     addFacadeInstance(masterMullions,rx,6.45,rz,rotation,.09,2.3,.12);
    }
   }else if(height>=13){
    [4.6,9.55,14.35].forEach(cy=>addFacadeInstance(masterCreamBands,mx+nx*.2,cy,mz+nz*.2,rotation,length+.22,.42,.5));
    if(length>=14){
     addFacadeInstance(masterMullions,mx+nx*.1,1.65,mz+nz*.1,rotation,2.8,3.1,.2);
     [-.64,.64].forEach(dOff=>addFacadeInstance(masterBlueGlass,mx+tx*dOff+nx*.15,1.6,mz+tz*dOff+nz*.15,rotation,1.05,2.65,.14));
     const wingW=Math.max(2.4,(length-5.2)/2);
     [-1,1].forEach(sd=>{
      const wx=mx+tx*(sd*(2.0+wingW/2))+nx*.07,wz=mz+tz*(sd*(2.0+wingW/2))+nz*.07;
      addFacadeInstance(masterBlueGlass,wx,1.8,wz,rotation,wingW,1.45,.12);
     });
    }else addFacadeInstance(masterBlueGlass,mx+nx*.07,1.85,mz+nz*.07,rotation,length*.82,1.5,.12);
    [6.6,11.6].forEach(ry=>{
     addFacadeInstance(masterBlueGlass,mx+nx*.07,ry,mz+nz*.07,rotation,length*.94,2.2,.12);
     const rCols=Math.max(2,Math.round(length/2.6));
     for(let ri=0;ri<=rCols;ri++){
      const rx=a[0]+tx*(length*ri/rCols)+nx*.12,rz=a[1]+tz*(length*ri/rCols)+nz*.12;
      addFacadeInstance(masterMullions,rx,ry,rz,rotation,.08,2.24,.12);
     }
    });
   }else{
    addFacadeInstance(masterCreamBands,mx+nx*.18,4.0,mz+nz*.18,rotation,length+.16,.38,.44);
    [2.05,5.6].forEach(ry=>{
     addFacadeInstance(masterBlueGlass,mx+nx*.07,ry,mz+nz*.07,rotation,length*.9,1.65,.12);
     const rCols=Math.max(2,Math.round(length/2.8));
     for(let ri=0;ri<=rCols;ri++){
      const rx=a[0]+tx*(length*ri/rCols)+nx*.12,rz=a[1]+tz*(length*ri/rCols)+nz*.12;
      addFacadeInstance(masterMullions,rx,ry,rz,rotation,.08,1.7,.12);
     }
    });
   }
  }else if(isLinkage){
   const step=5.8,count=Math.floor(length/step),spacing=length/(count+1),bayWidth=Math.min(4.2,spacing*.82);
   const archHeight=Math.min(3.5,floorHeight*.88);
   for(let index=1;index<=count;index++){
    const offset=spacing*index,x=a[0]+dx/length*offset+nx*.08,z=a[1]+dz/length*offset+nz*.08,base=f.b+.12;
    addArchInstance(arcadeFrames,x,base,z,rotation,bayWidth,archHeight);
    addArchInstance(arcadeGlazing,x+nx*.12,base+.06,z+nz*.12,rotation,bayWidth,archHeight*.94)
   }
   if(f.b>0){
    for(let offset=3.2;offset<length;offset+=6.2){
     const x=a[0]+dx/length*offset+nx*.22,z=a[1]+dz/length*offset+nz*.22;
     addFacadeInstance(liaisonPiers,x,f.b/2,z,rotation,.62,f.b,.62)
    }
   }
  }else if((isFaculty||isRectorat||isLibrary||isCri)&&length>10){
   const bays=Math.max(2,Math.floor(length/5.8)),spacing=length/bays,windowWidth=Math.min(1.35,spacing*.34),windowHeight=Math.min(3.6,floorHeight*.82);
   for(let level=0;level<floors;level++)for(let bay=0;bay<bays;bay++){
    const offset=spacing*(bay+.5),x=a[0]+dx/length*offset+nx*.04,z=a[1]+dz/length*offset+nz*.04,y=f.b+.06+floorHeight*(level+.52);
    addFacadeInstance(facadeFrames,x,y,z,rotation,windowWidth,windowHeight,.16);
    addFacadeInstance(facadeGlazing,x+nx*.1,y,z+nz*.1,rotation,windowWidth*.78,windowHeight*.88,.06)
   }
   for(let joint=0;joint<=bays;joint++){
    const offset=spacing*joint,x=a[0]+dx/length*offset+nx*.17,z=a[1]+dz/length*offset+nz*.17;
    addFacadeInstance(facultyPiers,x,f.b+height/2,z,rotation,.48,height,.34)
   }
  }else if(!isAuditorium&&!isAmphi){
   const count=Math.min(16,Math.floor(length/3.8)),spacing=length/(count+1),windowWidth=Math.min(1.8,spacing*.58),windowHeight=Math.min(1.25,floorHeight*.46);
   if(windowHeight<.45)continue;
   for(let level=0;level<floors;level++)for(let index=1;index<=count;index++){
    const offset=spacing*index,x=a[0]+dx/length*offset+nx*.04,z=a[1]+dz/length*offset+nz*.04,y=f.b+.06+floorHeight*(level+.52);
    addFacadeInstance(facadeFrames,x,y,z,rotation,windowWidth,windowHeight,.14);
    addFacadeInstance(facadeGlazing,x+nx*.09,y,z+nz*.09,rotation,windowWidth*.76,windowHeight*.72,.05);
   }
  }
 }
 if(isAuditorium&&longestEdge){
  const {a,b,dx,dz,length}=longestEdge,nx=(area>0?dz:-dz)/length,nz=(area>0?-dx:dx)/length,tx=dx/length,tz=dz/length,span=Math.max(...f.p.map(p=>p[0]))-Math.min(...f.p.map(p=>p[0]))||1,minX=Math.min(...f.p.map(p=>p[0]));
  const lowEnd=a[0]<b[0]?a:b,highEnd=a[0]<b[0]?b:a,ldx=highEnd[0]-lowEnd[0],ldz=highEnd[1]-lowEnd[1],ltx=ldx/length,ltz=ldz/length;
  const bays=8,pleatMat=new THREE.MeshStandardMaterial({color:0xccc3b1,roughness:.93,side:THREE.DoubleSide}),apronMat=mat(0xd8d2c5,.95);
  const pos=[],idx=[];
  for(let i=0;i<bays;i++){
   const t0=i/bays,tm=(i+.5)/bays,t1=(i+1)/bays;
   const x0=lowEnd[0]+ldx*t0,z0=lowEnd[1]+ldz*t0,xm=lowEnd[0]+ldx*tm,zm=lowEnd[1]+ldz*tm,x1=lowEnd[0]+ldx*t1,z1=lowEnd[1]+ldz*t1;
   const h0=6+12*(x0-minX)/span,hm=6+12*(xm-minX)/span,h1=6+12*(x1-minX)/span;
   const flare=3.8,topOut=1.25;
   const base=pos.length/3;
   pos.push(
    x0,0,z0,
    xm+nx*flare,0,zm+nz*flare,
    x1,0,z1,
    x0+nx*topOut,h0-.2,z0+nz*topOut,
    xm+nx*topOut,hm-.2,zm+nz*topOut,
    x1+nx*topOut,h1-.2,z1+nz*topOut
   );
   idx.push(base,base+1,base+3, base+1,base+4,base+3, base+1,base+2,base+4, base+2,base+5,base+4);
  }
  const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));pg.setIndex(idx);pg.computeVertexNormals();
  const pleats=new THREE.Mesh(pg,pleatMat);pleats.castShadow=true;pleats.receiveShadow=true;scene.add(pleats);
  // Sloped west concrete ramp buttress + lakeside terrace apron.
  const ramp=new THREE.Mesh(new THREE.BoxGeometry(10.5,1.2,14),roof);
  ramp.position.set(lowEnd[0]-ltx*3.8-nx*4.5,3.2,lowEnd[1]-ltz*3.8-nz*4.5);
  ramp.rotation.y=Math.atan2(-ltz,ltx);ramp.rotation.z=.68;ramp.castShadow=true;ramp.receiveShadow=true;scene.add(ramp);
  const apron=new THREE.Mesh(new THREE.BoxGeometry(length+12,.32,8),apronMat);
  apron.position.set((lowEnd[0]+highEnd[0])/2+nx*4.4,.18,(lowEnd[1]+highEnd[1])/2+nz*4.4);apron.rotation.y=Math.atan2(-ltz,ltx);apron.receiveShadow=true;scene.add(apron);
 }
 if(isLinkage&&longestEdge&&f.b>0){
  const {a,b,dx,dz,length}=longestEdge,nx=(area>0?dz:-dz)/length,nz=(area>0?-dx:dx)/length,tx=dx/length,tz=dz/length,rotation=Math.atan2(-dz,dx)+(area>0?Math.PI:0),run=17,steps=10,stairMaterial=mat(0xffffff,.94);
  for(let i=0;i<steps;i++){
   const offset=run-(i+.5)*run/steps,stair=new THREE.Mesh(new THREE.BoxGeometry(5,.36,run/steps+0.14),stairMaterial);
   stair.position.set((a[0]+b[0])/2+nx*offset,(i+.5)*f.b/steps,(a[1]+b[1])/2+nz*offset);stair.rotation.y=rotation;stair.castShadow=true;stair.receiveShadow=true;scene.add(stair)
  }
  [-1,1].forEach(side=>beamBetween([(a[0]+b[0])/2+nx*run+tx*side*2.35,.35,(a[1]+b[1])/2+nz*run+tz*side*2.35],[(a[0]+b[0])/2+tx*side*2.35,f.b,(a[1]+b[1])/2+tz*side*2.35],.45,.45,stairMaterial))
 }
 const center=polygonCenter(f.p);
 f.x=center[0];f.z=center[1];f.mesh=mesh;actualMeshes.push(mesh);
 if(isMusalla){
  const dome=new THREE.Mesh(new THREE.SphereGeometry(5.2,14,10,0,Math.PI*2,0,Math.PI/2),mat(0x2f8f6a,.6));
  dome.position.set(center[0],f.b+height+.06,center[1]);dome.castShadow=true;scene.add(dome);
  const minaret=new THREE.Mesh(new THREE.CylinderGeometry(.8,1.1,9,8),mat(0xf5f2eb,.88));
  minaret.position.set(center[0]+10,f.b+4.5,center[1]-8);minaret.castShadow=true;scene.add(minaret);
 }
 if(f.meshes)f.meshes.forEach(part=>actualMeshes.push(part));
 if(f.n&&isClassroom&&/^bloc de classes/i.test(f.n)){
  // One always-visible plaque per storey so both floors read at a glance.
  const codes=(f.n.match(/\d{3}/g)||[]).map(Number).sort((a,b)=>a-b);
  const storey=f.storey||((height-classroomGap)/2),band=f.b+.06+storey+classroomGap;
  const floorTag=(text,x,y)=>{const sprite=label(text,x,f.z,y,1.25);sprite.userData.alwaysVisible=true;sprite.userData.floorTag=true;sprite.visible=true;return sprite};
  const notch=Math.max(26,Math.min(52,(f.p.reduce((m,p)=>Math.max(m,Math.abs(p[0]-f.x)),0)||40)*.55));
  f.floorLabels=[floorTag(codes[0]+' Â· RDC',f.x-notch,f.b+.06+storey*.5),floorTag(codes[1]+' Â· 1er Ã©tage',f.x+notch,band+storey*.5)]
 }
 if(f.n)label(f.n,f.x,f.z,isClassroom?height+3.4:height+1,.75);
});
if(facadeFrames.length){
 const frames=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0xffffff,.94),facadeFrames.length);
 const glazing=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0x435364,roughness:.28,metalness:.16}),facadeGlazing.length);
 facadeFrames.forEach((matrix,i)=>frames.setMatrixAt(i,matrix));
 facadeGlazing.forEach((matrix,i)=>glazing.setMatrixAt(i,matrix));
 frames.instanceMatrix.needsUpdate=true;glazing.instanceMatrix.needsUpdate=true;
 frames.receiveShadow=true;glazing.receiveShadow=true;scene.add(frames,glazing);lodMicro.push(frames,glazing);
}
if(facultyPiers.length){
 const piers=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0xeae5dc,.92),facultyPiers.length);
 facultyPiers.forEach((matrix,i)=>piers.setMatrixAt(i,matrix));piers.instanceMatrix.needsUpdate=true;piers.castShadow=true;piers.receiveShadow=true;scene.add(piers);lodMid.push(piers)
}
if(serpentSupports.length){
 const supports=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0xb9b4a8,.95),serpentSupports.length);
 serpentSupports.forEach((matrix,i)=>supports.setMatrixAt(i,matrix));supports.instanceMatrix.needsUpdate=true;supports.castShadow=true;supports.receiveShadow=true;scene.add(supports);lodMid.push(supports)
}
if(classroomArches.length){
 const concreteMat=sharedMat(0x9b978e,.92,true);
 const arches=new THREE.InstancedMesh(niemeyerArchGeometry,concreteMat,classroomArches.length);
 classroomArches.forEach((matrix,i)=>arches.setMatrixAt(i,matrix));
 arches.instanceMatrix.needsUpdate=true;arches.castShadow=true;arches.receiveShadow=true;scene.add(arches);lodMid.push(arches);
 if(classroomCradles.length){
  const cradles=new THREE.InstancedMesh(classroomCradleGeometry,sharedMat(0x8e8a80,.92,true),classroomCradles.length);
  classroomCradles.forEach((matrix,i)=>cradles.setMatrixAt(i,matrix));
  cradles.instanceMatrix.needsUpdate=true;cradles.castShadow=true;cradles.receiveShadow=true;scene.add(cradles);lodMid.push(cradles);
 }
 if(classroomMullions.length){
  const mullions=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0x4b4e50,.65),classroomMullions.length);
  classroomMullions.forEach((matrix,i)=>mullions.setMatrixAt(i,matrix));
  mullions.instanceMatrix.needsUpdate=true;scene.add(mullions);lodMicro.push(mullions);
 }
 [[40.5,68.5,.55,.83],[149.3,-3.8,.55,.83],[53.9,114.0,-.55,-.83],[182.3,28.7,-.55,-.83]].forEach(([sx,sz,nx,nz])=>addClassroomStair(sx,sz,nx,nz,concreteMat));
}
if(arcadeFrames.length){
 const frames=new THREE.InstancedMesh(archFrameGeometry,mat(0xffffff,.94),arcadeFrames.length);
 const glazing=new THREE.InstancedMesh(archGlassGeometry,new THREE.MeshStandardMaterial({color:0x324456,roughness:.24,metalness:.2,side:THREE.DoubleSide}),arcadeGlazing.length);
 arcadeFrames.forEach((matrix,i)=>frames.setMatrixAt(i,matrix));arcadeGlazing.forEach((matrix,i)=>glazing.setMatrixAt(i,matrix));
 frames.instanceMatrix.needsUpdate=true;glazing.instanceMatrix.needsUpdate=true;frames.receiveShadow=true;glazing.receiveShadow=true;scene.add(frames,glazing);lodMicro.push(frames);lodMid.push(glazing)
}
if(liaisonPiers.length){
 const piers=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0xffffff,.94),liaisonPiers.length);
 liaisonPiers.forEach((matrix,i)=>piers.setMatrixAt(i,matrix));piers.instanceMatrix.needsUpdate=true;piers.castShadow=true;scene.add(piers);lodMid.push(piers)
}
if(masterBlueGlass.length){
 const glass=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshStandardMaterial({color:0x326486,roughness:.16,metalness:.36}),masterBlueGlass.length);
 masterBlueGlass.forEach((matrix,i)=>glass.setMatrixAt(i,matrix));glass.instanceMatrix.needsUpdate=true;glass.receiveShadow=true;scene.add(glass);lodMid.push(glass)
}
if(masterMullions.length){
 const mullions=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),mat(0x2b3137,.58),masterMullions.length);
 mullions.castShadow=false;masterMullions.forEach((matrix,i)=>mullions.setMatrixAt(i,matrix));mullions.instanceMatrix.needsUpdate=true;scene.add(mullions);lodMicro.push(mullions)
}
if(masterBelly.length){
 const belly=new THREE.InstancedMesh(masterBellyGeometry,sharedMat(0xebe6dc,.9,true),masterBelly.length);
 masterBelly.forEach((matrix,i)=>belly.setMatrixAt(i,matrix));belly.instanceMatrix.needsUpdate=true;belly.castShadow=true;belly.receiveShadow=true;scene.add(belly);lodMid.push(belly)
}
if(masterCreamBands.length){
 const bands=new THREE.InstancedMesh(new THREE.BoxGeometry(1,1,1),sharedMat(0xf2ede4,.88,true),masterCreamBands.length);
 masterCreamBands.forEach((matrix,i)=>bands.setMatrixAt(i,matrix));bands.instanceMatrix.needsUpdate=true;bands.castShadow=true;bands.receiveShadow=true;scene.add(bands);lodMid.push(bands)
}
{
 const masterPlinthPolys=mapData.buildings.filter(b=>b.id==='1442634351'||b.id==='1442634372');
 const masterGroundObstacles=mapData.buildings.filter(b=>{const n=Number(b.id);return n>=1442634336&&n<=1442634377&&b.b===0&&b.id!=='1442634351'&&b.id!=='1442634372'});
 const ux=0.846,uz=-0.533,vx=0.533,vz=0.846,rotY=-Math.atan2(uz,ux);
 const planterCurbMat=sharedMat(0xc8c0b2,.9,true),planterTerraMat=mat(0xc99765,.92),shrubMat=mat(0x4a7538,.94),benchMat=mat(0x222629,.7),poleMat=mat(0x1d2124,.5);
 const plazaGroup=new THREE.Group();
 const islands=[];
 for(let su=-42;su<=156;su+=18)for(let sv=-36;sv<=42;sv+=13){
  const cx=-52.7+ux*su+vx*sv,cz=418.5+uz*su+vz*sv;
  const probes=[[cx,cz],[cx+ux*4.8,cz+uz*4.8],[cx-ux*4.8,cz-uz*4.8],[cx+vx*2.2,cz+vz*2.2],[cx-vx*2.2,cz-vz*2.2]];
  if(!masterPlinthPolys.some(p=>polygonContains([cx,cz],p.p)))continue;
  if(probes.some(pt=>masterGroundObstacles.some(o=>polygonContains(pt,o.p))))continue;
  if(islands.some(o=>Math.hypot(o[0]-cx,o[1]-cz)<11))continue;
  islands.push([cx,cz]);
  const ig=new THREE.Group();ig.position.set(cx,.22,cz);ig.rotation.y=rotY;
  const curb=new THREE.Mesh(new THREE.BoxGeometry(8.6,.18,2.6),planterCurbMat);curb.receiveShadow=true;ig.add(curb);
  const soil=new THREE.Mesh(new THREE.BoxGeometry(8.1,.21,2.1),planterTerraMat);soil.receiveShadow=true;ig.add(soil);
  [-3.8,3.8].forEach(lx=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.38,.42,2.1),shrubMat);h.position.set(lx,.24,0);ig.add(h)});
  [-1.9,1.9].forEach((tx,ti)=>{
   const ring=new THREE.Mesh(new THREE.CylinderGeometry(.48,.52,.1,10),planterCurbMat);ring.position.set(tx,.12,0);ig.add(ring);
   const tr=new THREE.Mesh(new THREE.CylinderGeometry(.11,.15,2.2,6),mat(0x6b533b,.95));tr.position.set(tx,1.15,0);tr.castShadow=true;ig.add(tr);
   const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(1.05+(ti%2)*.15,1),shrubMat);cr.position.set(tx,2.45,0);cr.castShadow=true;ig.add(cr);
  });
  const bench=new THREE.Mesh(new THREE.BoxGeometry(1.9,.45,.62),benchMat);bench.position.set(0,.34,.85);ig.add(bench);
  if(islands.length%2===0){
   const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.11,4.6,6),poleMat);pole.position.set(0,2.3,-.95);ig.add(pole);
   const arm=new THREE.Mesh(new THREE.BoxGeometry(.9,.09,.18),poleMat);arm.position.set(.4,4.55,-.95);ig.add(arm);
  }
  plazaGroup.add(ig);
 }
 if(islands.length){scene.add(plazaGroup);lodMicro.push(plazaGroup)}
}
const normName=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[â€™â€˜â€²]/g,"'").toLowerCase().replace(/[^a-z0-9']+/g,'').replace(/'{2,}/g,"'");
const words=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)||[];
const placeAliases={
 'rect':'Rectorat','annex':'Annexe Rectorat','auditorium':'Auditorium',
 'library':"BibliothÃ¨que de l'USTHB",'civil':'Faculty of Civil Engineering',
 'fgmgp':'Faculty of Process and Mechanical Engineering',
 'earth':'Faculty of Earth Sciences, Geography and Territorial Planning',
 'elec':'Faculty of Electrical Engineering','phys':'Faculty of Physics',
 'chem':'Faculty of Chemistry','bio':'Faculty of Biological Sciences',
 'maths':'Faculty of Mathematics','info':'Faculty of Computer Science',
 'ceil':"CEIL - Centre d'Enseignement Intensif des Langues",
 'infirmerie':"UnitÃ© de MÃ©decine PrÃ©ventive (UMP) - infirmerie de l'USTHB",
 'archives':"Centre des archives de l'USTHB",
 'plateau':'Plateau technique des analyses physico-chimiques',
 'docmeca':'Service de gestion du fond documentaire (gÃ©nie mÃ©canique)',
 'village':'Village Universitaire','cri':'Centre de cacul CRI',
 'maison-sc':'Maison de la science','omni':'Salle omnisport',
 'musalla':"Salle de priÃ¨re de l'USTHB",'serpent':'Passage couvert (le serpent)',
 'halltech':'Hall technologie','passage-fac':'Bloc de liaison',
 'blocB':'Bloc pÃ©dagogique B','blocE':'Bloc pÃ©dagogique E',
 'conf':'Salle de ConfÃ©rence','chalets':'Chalets gÃ©nis civil + salles de dessin',
 'magbio':'Magasin de biologie','bib-fstgat':'BibliothÃ¨que FSTGAT',
 'site-prel':'Site de prÃ©lÃ¨vement','passage-al':'Passage des amphithÃ©Ã¢tres de A Ã  L',
 'passage-mz':'Passage des amphithÃ©Ã¢tres de M Ã  Z',
 'admin-maths':'Administration de la facultÃ© de mathÃ©matique',
 'bib-maths':'BibliothÃ¨que de la facultÃ© de mathÃ©matique',
 'espace-net':'Espace Internet','animalerie':"Animalerie de l'USTHB",
 'bAa':'Bloc de classes A (salles 100-200)','bAb':'Bloc de classes A (salles 100-200)',
 'bBa':'Bloc de classes B (salles 300-400)','bBb':'Bloc de classes B (salles 300-400)',
 'h1a':'Bloc A','h1b':'Bloc B','h2a':"Bloc A'",'h2b':"Bloc B'",
 'h1c':'Bloc C : TP de Physique L1',"h2c":"Bloc C'"
};
[
 ['blocE','Bloc pÃ©dagogique E','faculty',424,-584],
 ['bib-fstgat','BibliothÃ¨que FSTGAT','service',225,-641],
 ['site-prel','Site de prÃ©lÃ¨vement','service',603,-231],
 ['passage-al','Passage des amphithÃ©Ã¢tres de A Ã  L','service',42,0],
 ['passage-mz','Passage des amphithÃ©Ã¢tres de M Ã  Z','service',141,123],
 ['admin-maths','Administration de la facultÃ© de mathÃ©matique','service',382,-570],
 ['bib-maths','BibliothÃ¨que de la facultÃ© de mathÃ©matique','service',342,-597],
 ['espace-net','Espace Internet','service',580,-392],
 ['animalerie',"Animalerie de l'USTHB",'service',632,-191]
].forEach(([id,name,category,x,z])=>{if(!buildings.some(b=>b.id===id))add({id,name,category,x,z})});
const classroomStripConfigs={
 bAa:{features:['sallesimpaires100200','blocdeclassesasalles100200','sallespaires100200'],floorLevel:'ground',searchTerms:['100','Salles 100','Bloc de classes A','Ancien bloc','Salles impaires','Salles paires']},
 bAb:{features:['sallesimpaires100200','blocdeclassesasalles100200','sallespaires100200'],floorLevel:'first',searchTerms:['200','Salles 200','Bloc de classes A','Ancien bloc','Salles impaires','Salles paires']},
 bBa:{features:['sallesimpaires300400','blocdeclassesbsalles300400','sallespaires300400'],floorLevel:'ground',searchTerms:['300','Salles 300','Bloc de classes B','Nouveau bloc','Salles impaires','Salles paires']},
 bBb:{features:['sallesimpaires300400','blocdeclassesbsalles300400','sallespaires300400'],floorLevel:'first',searchTerms:['400','Salles 400','Bloc de classes B','Nouveau bloc','Salles impaires','Salles paires']}
};
const multiFeatureConfigs={
 phys:f=>normName(f.n)==='facultyofphysics'||normName(f.n)==='facultedephysique',
 maths:f=>normName(f.n)==='facultyofmathematics'||normName(f.n)==='facultedemathematiques',
 master1:f=>{const id=Number(f.id);return id>=1442634336&&id<=1442634377},
 'wc-n':f=>f.id==='1239253093',
 'wc-s':f=>f.id==='1239253108',
 bus:f=>/^(123925315[2-5]|144260131[4-6])$/.test(f.id),
 poste:f=>f.id==='1442634378'||f.id==='1442634379',
 'resto-ens':f=>f.id==='1240056838'||f.id==='1442601321',
 chaufferie:f=>f.id==='1239253168',
 docmeca:f=>f.id==='1442601342',
 cryo:f=>f.id==='226879790'
};
[
 ['wc-n','Toilettes â€” Amphis Aâ€“L','service',75,-1],
 ['pk-nw','Parking Rectorat','service',-190,-335],
 ['pk-ne','Parking FacultÃ©s (Maths / Info)','service',625,-425],
 ['pk-se','Parking Archives & CEIL','service',335,160]
].forEach(([id,name,category,x,z])=>{if(!buildings.some(b=>b.id===id))add({id,name,category,x,z})});
buildings.forEach(b=>{b.group=null});
buildings.forEach(b=>{
 const stripConfig=classroomStripConfigs[b.id];
 if(stripConfig){
  const stripFeatures=mapData.buildings.filter(f=>f.mesh&&stripConfig.features.includes(normName(f.n)));
  if(stripFeatures.length){
   const bounds=new THREE.Box3();
   stripFeatures.forEach(feature=>feature.p.forEach(p=>bounds.expandByPoint(new THREE.Vector3(p[0],0,p[1]))));
   const center=bounds.getCenter(new THREE.Vector3());
   b.x=center.x;b.z=center.z;b.mapFeatures=stripFeatures;b.floorLevel=stripConfig.floorLevel;b.searchTerms=stripConfig.searchTerms;
   b.group={traverse:fn=>b.mapFeatures.forEach(feature=>featureMeshes(feature).forEach(mesh=>{if(mesh&&mesh.userData.floorLevel===b.floorLevel)fn(mesh)}))};
   stripFeatures.forEach(feature=>{
    feature.floorItems=feature.floorItems||{};
    feature.floorItems[stripConfig.floorLevel]=b;
    if(!feature.item)feature.item=b;
   });
   return;
  }
 }
 if(multiFeatureConfigs[b.id]){
  const matched=mapData.buildings.filter(f=>f.mesh&&multiFeatureConfigs[b.id](f));
  if(matched.length){
   const bounds=new THREE.Box3();
   matched.forEach(feature=>feature.p.forEach(p=>bounds.expandByPoint(new THREE.Vector3(p[0],0,p[1]))));
   const center=bounds.getCenter(new THREE.Vector3());
   b.x=center.x;b.z=center.z;b.mapFeatures=matched;
   b.group={traverse:fn=>b.mapFeatures.forEach(feature=>featureMeshes(feature).forEach(fn))};
   matched.forEach(feature=>{if(!feature.item)feature.item=b});
   return;
  }
 }
 const target=placeAliases[b.id]||(b.id.startsWith('amphi-')?'AmphithÃ©Ã¢tre '+b.id.slice(6):b.name);
 const tn=normName(target),tw=words(target);
 let best=null,bestScore=-Infinity;
 mapData.buildings.forEach(f=>{
  if(f.item)return;
  const d=Math.hypot(f.x-b.x,f.z-b.z),fn=normName(f.n),fw=words(f.n);
  if(!fn)return;
  const shared=tw.filter(w=>w.length>3&&!['usthb','faculty','facult','bloc','hall','centre','service','salle'].includes(w)&&fw.includes(w)).length;
  let nameScore=shared*150;
  if(tn&&fn&&tn===fn)nameScore=1500;
  else if(tn&&fn&&(tn.includes(fn)||fn.includes(tn)))nameScore=700;
  if(nameScore<=0)return;
  const score=nameScore-d*.05;
  if(score>bestScore){bestScore=score;best=f}
 });
 if(best&&bestScore>0){
  b.x=best.x;b.z=best.z;b.mapFeatures=[best];b.group={traverse:fn=>b.mapFeatures.forEach(feature=>featureMeshes(feature).forEach(fn))};best.item=b;
 }
});
mapData.buildings.forEach(f=>{
 if(f.item||!f.mesh)return;
 if(!f.n){
  const center=polygonCenter(f.p);
  let owner=null,distance=Infinity;
  buildings.forEach(b=>{
   if(!b.mapFeatures)return;
   b.mapFeatures.forEach(parent=>{
    if(!polygonContains(center,parent.p))return;
    const d=Math.hypot(center[0]-parent.x,center[1]-parent.z);
    if(d<distance){owner=b;distance=d}
   })
  });
  if(owner){owner.mapFeatures.push(f);f.item=owner;return}
 }else if(f.mesh){
  const item=add({
   id:'osm-'+f.id,name:f.n,category:'service',x:f.x,z:f.z,desc:f.n,
   mapFeatures:[f],group:{traverse:fn=>featureMeshes(f).forEach(fn)}
  });
  f.item=item;
 }
});
mapData.gates.forEach(g=>{
 const item=buildings.find(b=>b.id===g.id)||add({id:g.id,name:g.name,category:'service',x:g.x,z:g.z,desc:g.desc});
 Object.assign(item,{name:g.name,category:'service',x:g.x,z:g.z,desc:g.desc,group:{traverse:fn=>g.marker.traverse(fn)},label:g.markerLabel,isEntrance:true});
 g.item=item;g.markerParts.forEach(part=>{part.userData.mapItem=item})
});
const addedGroundBoxes=[];
function addOsmParking(id,x,z,w,d,rot,desc){
 const g=new THREE.Group(),p=new THREE.Mesh(new THREE.BoxGeometry(w,.14,d),mat(0x636b70,.95));
 p.position.y=.12;p.receiveShadow=true;p.userData.osmFeature={mesh:p,meshes:[p],p:[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]]};g.add(p);
 for(let k=-w/2+3;k<=w/2-3;k+=4.2)[-1,1].forEach(sd=>{const ln=new THREE.Mesh(new THREE.BoxGeometry(.22,.05,d*.26),mat(0xf2f0ea,.9));ln.position.set(k,.21,sd*d*.3);g.add(ln)});
 g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
 addedGroundBoxes.push({x,z,r:Math.max(w,d)/2+2});
 const item=buildings.find(b=>b.id===id)||add({id,name:id,category:'service',x,z,desc});
 Object.assign(item,{x,z,desc:desc||item.desc,mapFeatures:[p.userData.osmFeature],group:{traverse:fn=>fn(p)},label:label(item.name,x,z,4,1.15)});
 p.userData.mapItem=item;actualMeshes.push(p);
}
addOsmParking('parking',338,30,94,72,-.56,'Ù…ÙˆÙ‚Ù? Ø?Ø§Ù?Ù„Ø§Øª Ø§Ù„Ø·Ù„Ø¨Ø© (COUS) Ù‚Ø±Ø¨ Ù…Ø?Ø·Ø© Ø§Ù„Ø?Ø§Ù?Ù„Ø§Øª ÙˆØ§Ù„Ù…Ø¯Ø±Ø¬Ø§Øª.');
addOsmParking('pk-nw',-190,-335,44,24,-.6,'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª Ø±Ø¦Ø§Ø³Ø© Ø§Ù„Ø¬Ø§Ù…Ø¹Ø© Ø¹Ù†Ø¯ Ø§Ù„Ù…Ø¯Ø®Ù„ Ø§Ù„Ø´Ù…Ø§Ù„ÙŠ Ø§Ù„ØºØ±Ø¨ÙŠ.');
addOsmParking('pk-ne',625,-425,52,26,.65,'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª Ø§Ù„ÙƒÙ„ÙŠØ§Øª Ø§Ù„Ø´Ù…Ø§Ù„ÙŠ (Ø§Ù„Ø±ÙŠØ§Ø¶ÙŠØ§Øª ÙˆØ§Ù„Ø¥Ø¹Ù„Ø§Ù… Ø§Ù„Ø¢Ù„ÙŠ).');
addOsmParking('pk-se',335,160,42,24,-.55,'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª Ø§Ù„Ø£Ø±Ø´ÙŠÙ? ÙˆCEIL ÙˆØ§Ù„Ø¹ÙŠØ§Ø¯Ø©.');
{
 const sx=-315,sz=235,sw=82,sd=116,g=new THREE.Group();
 const rr=(s,w,d,r)=>{const a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b)};
 const base=new THREE.Mesh(new THREE.BoxGeometry(sw,.26,sd),mat(0x76944e,.95));base.position.y=.15;base.receiveShadow=true;g.add(base);
 const sh=new THREE.Shape();rr(sh,78,110,34);const hole=new THREE.Path();rr(hole,64,96,24);sh.holes.push(hole);
 const tg=new THREE.ExtrudeGeometry(sh,{depth:.12,bevelEnabled:false});tg.rotateX(-Math.PI/2);
 const tr=new THREE.Mesh(tg,mat(0xb5654a,.95));tr.position.y=.3;tr.receiveShadow=true;g.add(tr);
 const pitch=new THREE.Mesh(new THREE.BoxGeometry(62,.14,82),mat(0x4b943a,.95));pitch.position.y=.3;pitch.receiveShadow=true;g.add(pitch);
 const lineMat=mat(0xfaf8f2,.9),mid=new THREE.Mesh(new THREE.BoxGeometry(58,.04,.45),lineMat);mid.position.y=.39;g.add(mid);
 g.position.set(sx,0,sz);g.rotation.y=-.58;scene.add(g);
 addedGroundBoxes.push({x:sx,z:sz,r:65});
 const footItem=buildings.find(b=>b.id==='terrain-foot');
 if(footItem){
  Object.assign(footItem,{x:sx,z:sz,desc:'Ù…Ù„Ø¹Ø¨ ÙƒØ±Ø© Ø§Ù„Ù‚Ø¯Ù… (Ù…Ù„Ø¹Ø¨ ØµÙ„Ø§Ø? Ø¬Ø¨Ø§Ø¦ÙŠÙ„ÙŠ) Ø¨Ù…Ø¶Ù…Ø§Ø± Ø£Ù„Ø¹Ø§Ø¨ Ø§Ù„Ù‚ÙˆÙ‰.',mapFeatures:[{mesh:pitch,meshes:[pitch],p:[[sx-40,sz-55],[sx+40,sz-55],[sx+40,sz+55],[sx-40,sz+55]]}],group:{traverse:fn=>fn(pitch)},label:label(footItem.name,sx,sz,4,1.25)});
  pitch.userData.mapItem=footItem;base.userData.mapItem=footItem;actualMeshes.push(pitch,base);
 }
}
const searchablePlaces=buildings.filter(place=>place.name&&place.group&&(place.mapFeatures||place.isEntrance));
const duplicateBuckets=new Map();
searchablePlaces.forEach(place=>{
 const key=normalizeSearchText(place.name).replace(/\s+\d+$/,'');
 if(!duplicateBuckets.has(key))duplicateBuckets.set(key,[]);
 duplicateBuckets.get(key).push(place)
});
const duplicatePlaceNames=new Map();
duplicateBuckets.forEach((places,key)=>{
 if(places.length<2)return;
 const bases={
  buvette:{ar:'Ù…Ù‚Ù‡Ù‰',fr:'Buvette',en:'Cafeteria'},
  parking:{ar:'Ù…ÙˆÙ‚Ù? Ø³ÙŠØ§Ø±Ø§Øª',fr:'Parking',en:'Parking'}
 };
 const base=bases[key];
 if(!base)return;
 places.sort((a,b)=>a.id.localeCompare(b.id)).forEach((place,index)=>{
  duplicatePlaceNames.set(place.id,{
   ar:base.ar+' '+(index+1),fr:base.fr+' '+(index+1),en:base.en+' '+(index+1)
  })
 })
});
const BUILDING_HIGHLIGHT_COLOR=0xff8c00;
function featureMeshes(feature){return feature.meshes||[feature.mesh]}
// The inter-floor band stays dark so the two storeys remain readable when a block is highlighted.
function tintedMaterials(mesh,color,emissiveIntensity,roughness){
 const original=mesh.material,materials=Array.isArray(original)?original:[original];
 return materials.map(material=>{
  const clone=material.clone();
  if(mesh.userData.floorBand){
   if(clone.emissive)clone.emissive.setHex(0x141414);
   if(typeof clone.emissiveIntensity==='number')clone.emissiveIntensity=.04;
   return clone
  }
  clone.color.setHex(color);
  if(clone.emissive)clone.emissive.setHex(0x7a3a00);
  if(typeof clone.emissiveIntensity==='number')clone.emissiveIntensity=emissiveIntensity;
  if(clone.roughness!==undefined)clone.roughness=roughness;
  if(clone.metalness!==undefined)clone.metalness=.08;
  return clone
 })
}
let categoryBuildingHighlights=[];
function restoreCategoryBuildingColors(){
 categoryBuildingHighlights.forEach(entry=>{
  entry.mesh.material=entry.original;
  entry.highlighted.forEach(material=>material.dispose());
 });
 categoryBuildingHighlights=[];
}
function categoryOfFeature(feature){
 const name=String(feature.n||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 if(/auditorium/.test(name))return 'auditorium';
 if(/rectorat/.test(name))return 'rectorat';
 if(/300-400|classes b/.test(name))return 'rooms300';
 if(/100-200|classes a/.test(name))return 'rooms100';
 if(/tp|technolog|technologique/.test(name))return 'tp';
 if(/faculty|facult|mathematique|physique|chimie|biologique|informatique|g.nie|ingenier/.test(name))return 'faculty';
 if(feature.item&&feature.item.category==='faculty')return 'faculty';
 if(feature.item&&feature.item.category==='tp')return 'tp';
 return 'other';
}
function applyCategoryBuildingColors(mode){
 restoreCategoryBuildingColors();
 let coloredBuildings=0;
 mapData.buildings.forEach(feature=>{
  if(!feature.mesh)return;
  const category=categoryOfFeature(feature);
  if(mode!=='all'&&mode!==category)return;
  featureMeshes(feature).forEach(mesh=>{
   const original=mesh.material;
   const highlighted=tintedMaterials(mesh,BUILDING_HIGHLIGHT_COLOR,.12,.68);
   mesh.material=Array.isArray(original)?highlighted:highlighted[0];
   categoryBuildingHighlights.push({mesh,original,highlighted});
  });
  coloredBuildings++;
 });
 const names={
  all:'ØªÙ… ØªÙ„ÙˆÙŠÙ† ÙƒÙ„ Ø§Ù„Ù…Ø¨Ø§Ù†ÙŠ Ø¨Ø§Ù„Ø£ØµÙ?Ø± Ø§Ù„Ø°Ù‡Ø¨ÙŠ Ø§Ù„Ù…Ø§Ø¦Ù„ Ù„Ù„Ø¨Ø±ØªÙ‚Ø§Ù„ÙŠ',
  faculty:'ØªÙ… ØªÙ„ÙˆÙŠÙ† '+coloredBuildings+' Ø¬Ø²Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø¨Ø§Ù†ÙŠ Ø§Ù„ÙƒÙ„ÙŠØ§Øª',
  rooms100:'ØªÙ… ØªÙ„ÙˆÙŠÙ† '+coloredBuildings+' Ø¬Ø²Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø¨Ø§Ù†ÙŠ Ù‚Ø§Ø¹Ø§Øª 100 / 200',
  rooms300:'ØªÙ… ØªÙ„ÙˆÙŠÙ† '+coloredBuildings+' Ø¬Ø²Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø¨Ø§Ù†ÙŠ Ù‚Ø§Ø¹Ø§Øª 300 / 400',
  tp:'ØªÙ… ØªÙ„ÙˆÙŠÙ† '+coloredBuildings+' Ø¬Ø²Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø¨Ø§Ù†ÙŠ TP',
  rectorat:'ØªÙ… ØªÙ„ÙˆÙŠÙ† '+coloredBuildings+' Ø¬Ø²Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø¨Ù†Ù‰ Ø§Ù„Ø±ÙŠÙƒØªÙˆØ±Ø§Ù‡',
  auditorium:'ØªÙ… ØªÙ„ÙˆÙŠÙ† '+coloredBuildings+' Ø¬Ø²Ø¡Ø§Ù‹ Ù…Ù† Ù…Ø¨Ù†Ù‰ Ø§Ù„Ù…Ø³Ù…Ø¹'
 };
 toast(names[mode]||'ØªÙ…Øª Ø¥Ø¹Ø§Ø¯Ø© Ø§Ù„Ø£Ù„ÙˆØ§Ù† Ø§Ù„Ø£ØµÙ„ÙŠØ©');
}
function focusCategoryBuildings(mode){
 const features=mapData.buildings.filter(feature=>feature.mesh&&categoryOfFeature(feature)===mode);
 if(!features.length){toast('Ù„Ù… Ø£Ø¬Ø¯ Ù…Ø¨Ø§Ù†ÙŠ Ù…Ø·Ø§Ø¨Ù‚Ø© Ù?ÙŠ Ø¨ÙŠØ§Ù†Ø§Øª OpenStreetMap');return}
 const bounds=new THREE.Box3();
 features.forEach(feature=>feature.p.forEach(point=>bounds.expandByPoint(new THREE.Vector3(point[0],0,point[1]))));
 const center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3());
 const halfVertical=THREE.MathUtils.degToRad(camera.fov/2);
 const panelWidth=document.body.classList.contains('mobile')?0:document.querySelector('.side').getBoundingClientRect().width+32;
 const visibleAspect=Math.max(.45,(innerWidth-panelWidth)/innerHeight);
 const halfHorizontal=Math.atan(Math.tan(halfVertical)*visibleAspect);
 const distance=Math.max(size.x/(2*Math.tan(halfHorizontal)),size.z/(2*Math.tan(halfVertical)))*1.3;
 const target=new THREE.Vector3(center.x,0,center.z),direction=camera.position.clone().sub(controls.target).normalize();
 fly={t0:performance.now(),fromT:controls.target.clone(),toT:target,fromP:camera.position.clone(),toP:target.clone().add(direction.multiplyScalar(distance))};
}
const tpBlockIds=new Set(['h1a','h1b','h1c','h2a','h2b','h2c']);
mapData.buildings.forEach(f=>{if(f.item&&tpBlockIds.has(f.item.id)){f.mesh.material=[sharedMat(0x55585a,.94),sharedMat(0x55585a,.88)]}});
const roadTypes=new Set(['primary','primary_link','secondary','secondary_link','tertiary','tertiary_link','residential','unclassified','service','busway','track','living_street']);
const roadBuffers={walk:{positions:[],indices:[],uvs:[]},drive:{positions:[],indices:[],uvs:[]}};
mapData.roads.forEach(r=>{
 if(/futur/i.test(r.n||''))return;
 const walk=!roadTypes.has(r.t),buffer=roadBuffers[walk?'walk':'drive'];
 for(let i=1;i<r.p.length;i++){
  const a=r.p[i-1],b=r.p[i],length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  if(length<.1)continue;
  const nx=-(b[1]-a[1])/length*r.w/2,nz=(b[0]-a[0])/length*r.w/2,y=walk?.16:.22,base=buffer.positions.length/3;
  buffer.positions.push(a[0]+nx,y,a[1]+nz,a[0]-nx,y,a[1]-nz,b[0]-nx,y,b[1]-nz,b[0]+nx,y,b[1]+nz);
  const tile=walk?7:12;buffer.uvs.push(0,0,0,r.w/tile,length/tile,r.w/tile,length/tile,0);
  buffer.indices.push(base,base+2,base+1,base,base+3,base+2);
 }
});
Object.keys(roadBuffers).forEach(k=>{
 const b=roadBuffers[k],g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.uvs,2));g.setIndex(b.indices);g.computeVertexNormals();
 const m=new THREE.Mesh(g,k==='walk'?slabMat:asphaltMat);m.receiveShadow=true;m.userData.road=1;scene.add(m);
});
// OSM natural=tree nodes inside the campus boundary, projected into the local map.
const mappedTreePoints=[
 [304.3,-39.5],[633.8,-230.3],[196.3,280.8],[237.9,253.8],
 [294.9,215.7],[457.5,228.6],[-41,583.1],[171,-537.9]
];
function pointInRing(x,z,ring){
 let inside=false;
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const a=ring[i],b=ring[j];
  if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/((b[1]-a[1])||1e-9)+a[0])inside=!inside
 }
 return inside
}
const buildingBounds=mapData.buildings.map(f=>({p:f.p,holes:f.holes||[],minX:Math.min(...f.p.map(p=>p[0])),maxX:Math.max(...f.p.map(p=>p[0])),minZ:Math.min(...f.p.map(p=>p[1])),maxZ:Math.max(...f.p.map(p=>p[1]))}));
const treeRoadSegments=[];
mapData.roads.forEach(r=>{for(let i=1;i<r.p.length;i++)treeRoadSegments.push({a:r.p[i-1],b:r.p[i],clearance:r.w/2+(roadTypes.has(r.t)?4:2)})});
const treeLocations=mappedTreePoints.map((p,i)=>[p[0],p[1],.85+(i%4)*.1]);
function clearTreeSpot(x,z){
 if(!pointInRing(x,z,mapData.campus))return false;
 if(buildingBounds.some(f=>x>=f.minX&&x<=f.maxX&&z>=f.minZ&&z<=f.maxZ&&pointInRing(x,z,f.p)&&!f.holes.some(h=>pointInRing(x,z,h))))return false;
 if(mapData.water.some(w=>pointInRing(x,z,w.p)))return false;
 if(addedGroundBoxes.some(b=>Math.hypot(x-b.x,z-b.z)<b.r))return false;
 if(treeRoadSegments.some(s=>distSeg(x,z,s.a,s.b)<s.clearance))return false;
 return true
}
function treeHash(x,z){const n=Math.sin(x*12.9898+z*78.233)*43758.5453;return n-Math.floor(n)}
for(let z=-780;z<=680;z+=46)for(let x=-700;x<=850;x+=46){
 const seed=treeHash(x+13,z-9);if(seed>.38)continue;
 const tx=x+(treeHash(x,z+19)-.5)*22,tz=z+(treeHash(x-7,z)-.5)*22;
 if(!clearTreeSpot(tx,tz)||treeLocations.some(t=>Math.hypot(tx-t[0],tz-t[1])<18))continue;
 treeLocations.push([tx,tz,.8+treeHash(x+7,z+3)*.65])
}
{
 const count=treeLocations.length,d=new THREE.Object3D(),trunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.16,.25,1,6),new THREE.MeshStandardMaterial({color:0x725a40,roughness:1}),count);
 const foliageMaterial=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.96}),foliageGeometry=new THREE.SphereGeometry(1,6,5);
 const crowns=[0,1,2].map(()=>new THREE.InstancedMesh(foliageGeometry,foliageMaterial,count)),foliage=[0x476f3b,0x537a42,0x3f6736,0x63894a].map(c=>new THREE.Color(c));
 crowns[0].castShadow=!MOB;
 treeLocations.forEach(([x,z,k],i)=>{
  const broad=i%5!==0,scaleX=k*(broad?2.0:.82),scaleY=k*(broad?1.8:2.05),scaleZ=k*(broad?1.85:.82),crownY=k*(broad?4.2:4.55),color=foliage[i%foliage.length];
  d.position.set(x,k*1.55,z);d.rotation.set(0,0,0);d.scale.set(k*.48,k*3.1,k*.48);d.updateMatrix();trunks.setMatrixAt(i,d.matrix);
  [[x,crownY,z,scaleX,scaleY,scaleZ],[x-scaleX*.52,crownY-scaleY*.12,z+scaleZ*.08,scaleX*.72,scaleY*.76,scaleZ*.72],[x+scaleX*.48,crownY-scaleY*.1,z-scaleZ*.12,scaleX*.68,scaleY*.72,scaleZ*.7]].forEach((v,j)=>{
   d.position.set(v[0],v[1],v[2]);d.rotation.set(0,(i*2.399+j*.8)%6.28,0);d.scale.set(v[3],v[4],v[5]);d.updateMatrix();crowns[j].setMatrixAt(i,d.matrix);crowns[j].setColorAt(i,color)
  })
 });
 trunks.instanceMatrix.needsUpdate=true;crowns.forEach(c=>{c.instanceMatrix.needsUpdate=true;if(c.instanceColor)c.instanceColor.needsUpdate=true});
 scene.add(trunks,...crowns)
}
{
 // Palm trees around Grand Lac, Petit Lac, Rectorat, BibliothÃ¨que, and entrances.
 const palmSpots=[];
 mapData.water.filter(w=>w.n).forEach(w=>{
  const cx=w.p.reduce((s,p)=>s+p[0],0)/w.p.length,cz=w.p.reduce((s,p)=>s+p[1],0)/w.p.length;
  for(let i=0;i<w.p.length;i+=4){
   const p=w.p[i],dx=p[0]-cx,dz=p[1]-cz,l=Math.hypot(dx,dz)||1,px=p[0]+dx/l*5.5,pz=p[1]+dz/l*5.5;
   if(clearTreeSpot(px,pz))palmSpots.push([px,pz,1.05+treeHash(px,pz)*.35]);
  }
 });
 mapData.gates.forEach(g=>{
  [-12,12].forEach(ox=>{const px=g.x+ox,pz=g.z+10;if(clearTreeSpot(px,pz))palmSpots.push([px,pz,1.15])});
 });
 [[-145,-250],[-135,-215],[105,-210],[120,-175],[165,-245]].forEach(([px,pz])=>{if(clearTreeSpot(px,pz))palmSpots.push([px,pz,1.1])});
 if(palmSpots.length){
  const pd=new THREE.Object3D(),pTrunks=new THREE.InstancedMesh(new THREE.CylinderGeometry(.18,.34,1,6),sharedMat(0x7b6754,.95),palmSpots.length);
  const frondGeo=new THREE.ConeGeometry(2.6,1.5,7),pCrowns=new THREE.InstancedMesh(frondGeo,sharedMat(0x4a7b3d,.88),palmSpots.length*2);
  pCrowns.castShadow=!MOB;
  palmSpots.forEach(([x,z,k],i)=>{
   const h=7.5*k;
   pd.position.set(x,h/2,z);pd.rotation.set(0,0,0);pd.scale.set(k,h,k);pd.updateMatrix();pTrunks.setMatrixAt(i,pd.matrix);
   pd.position.set(x,h+.3,z);pd.rotation.set(0,i*.7,0);pd.scale.set(k,k,k);pd.updateMatrix();pCrowns.setMatrixAt(i*2,pd.matrix);
   pd.position.set(x,h+.6,z);pd.rotation.set(Math.PI,i*.7+.5,0);pd.scale.set(k*.8,k*.7,k*.8);pd.updateMatrix();pCrowns.setMatrixAt(i*2+1,pd.matrix);
  });
  pTrunks.instanceMatrix.needsUpdate=true;pCrowns.instanceMatrix.needsUpdate=true;scene.add(pTrunks,pCrowns);
 }
}
{
 // Campus streetlights along main walkways and drive avenues.
 const lampSpots=[];
 mapData.roads.forEach(r=>{
  if(/futur/i.test(r.n||''))return;
  for(let i=1;i<r.p.length;i++){
   const a=r.p[i-1],b=r.p[i],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
   if(L<28||!pointInRing((a[0]+b[0])/2,(a[1]+b[1])/2,mapData.campus))continue;
   const nx=-dz/L,nz=dx/L,off=r.w/2+1.2;
   for(let t=14;t<L-10;t+=34){
    if(lampSpots.length>=160)break;
    const lx=a[0]+dx*t/L+nx*off,lz=a[1]+dz*t/L+nz*off;
    lampSpots.push([lx,lz,Math.atan2(nx,nz)]);
   }
  }
 });
 if(lampSpots.length){
  const ld=new THREE.Object3D(),poles=new THREE.InstancedMesh(new THREE.CylinderGeometry(.11,.15,5.6,5),sharedMat(0xc8ced3,.5),lampSpots.length);
  const heads=new THREE.InstancedMesh(new THREE.BoxGeometry(.45,.22,1.25),new THREE.MeshStandardMaterial({color:0xf3f1e8,emissive:0xffe4a8,emissiveIntensity:.25,roughness:.4}),lampSpots.length);
  lampSpots.forEach(([x,z,ry],i)=>{
   ld.position.set(x,2.8,z);ld.rotation.set(0,ry,0);ld.scale.set(1,1,1);ld.updateMatrix();poles.setMatrixAt(i,ld.matrix);
   ld.position.set(x-Math.sin(ry)*.45,5.65,z-Math.cos(ry)*.45);ld.updateMatrix();heads.setMatrixAt(i,ld.matrix);
  });
  poles.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true;scene.add(poles,heads);lodMicro.push(poles,heads);
 }
}
{
 // Lightweight instanced parked cars in campus parking lots + 2 buses at bus station.
 const carSpots=[];
 [[-190,-335,44,24,-.6,6],[625,-425,52,26,.65,7],[335,160,42,24,-.55,6]].forEach(([cx,cz,w,d,rot,n])=>{
  const cos=Math.cos(rot),sin=Math.sin(rot);
  for(let i=0;i<n;i++){
   const lx=-w/2+6+((i*9.5)%(w-12)),lz=(i%2?1:-1)*(d*.28);
   carSpots.push([cx+lx*cos+lz*sin,cz-lx*sin+lz*cos,rot+(i%2?Math.PI:0),i]);
  }
 });
 const cd=new THREE.Object3D(),carCols=[0xe8e6df,0x374c60,0x7d322c,0x4c5856,0xb89a64,0x2c3238].map(c=>new THREE.Color(c));
 const carBodies=new THREE.InstancedMesh(new THREE.BoxGeometry(1.9,1.0,4.1),new THREE.MeshStandardMaterial({color:0xffffff,roughness:.45,metalness:.25}),carSpots.length);
 const carRoofs=new THREE.InstancedMesh(new THREE.BoxGeometry(1.55,.65,2.2),sharedMat(0x283642,.3),carSpots.length);
 carSpots.forEach(([x,z,ry,i],idx)=>{
  cd.position.set(x,.65,z);cd.rotation.set(0,ry,0);cd.scale.set(1,1,1);cd.updateMatrix();carBodies.setMatrixAt(idx,cd.matrix);carBodies.setColorAt(idx,carCols[i%carCols.length]);
  cd.position.set(x,1.45,z);cd.updateMatrix();carRoofs.setMatrixAt(idx,cd.matrix);
 });
 carBodies.instanceMatrix.needsUpdate=true;if(carBodies.instanceColor)carBodies.instanceColor.needsUpdate=true;carRoofs.instanceMatrix.needsUpdate=true;
 scene.add(carBodies,carRoofs);lodMicro.push(carBodies,carRoofs);
 const busMat=sharedMat(0x1f5f9e,.45),busTopMat=sharedMat(0xf0eee8,.5);
 const cousBuses=[[280,82,-.55],[294,95,-.55]];
 {const cx=338,cz=30,w=94,d=72,rot=-.56,cos=Math.cos(rot),sin=Math.sin(rot);
  for(let i=0;i<10;i++){const lx=-w/2+10+(i%5)*17,lz=(i<5?-1:1)*(d*.24);cousBuses.push([cx+lx*cos+lz*sin,cz-lx*sin+lz*cos,rot+(i<5?0:Math.PI)])}}
 cousBuses.forEach(([bx,bz,ry])=>{
  const bus=new THREE.Mesh(new THREE.BoxGeometry(2.6,2.8,10.5),busMat);bus.position.set(bx,1.5,bz);bus.rotation.y=ry;bus.castShadow=true;scene.add(bus);
  const top=new THREE.Mesh(new THREE.BoxGeometry(2.4,.35,10.2),busTopMat);top.position.set(bx,3.05,bz);top.rotation.y=ry;scene.add(top);
 });
}
renderer.shadowMap.needsUpdate=true;

// ---------- navigation graph ----------
const G=(()=>{
 const nodes=[],adj=[],nodeByKey=Object.create(null),edges=new Set();
 const id=p=>{const k=p[0].toFixed(1)+','+p[1].toFixed(1);if(nodeByKey[k]===undefined){nodeByKey[k]=nodes.length;nodes.push(p);adj.push([])}return nodeByKey[k]};
 mapData.roads.forEach(r=>{if(/futur/i.test(r.n||''))return;for(let i=1;i<r.p.length;i++){
  const u=id(r.p[i-1]),v=id(r.p[i]);if(u===v)continue;
  const key=u<v?u+','+v:v+','+u;if(edges.has(key))continue;edges.add(key);
  const w=Math.hypot(nodes[u][0]-nodes[v][0],nodes[u][1]-nodes[v][1]);adj[u].push([v,w]);adj[v].push([u,w]);
 }});
 return{nodes,adj};
})();
function nearestNode(x,z){let bi=0,bd=1e9;G.nodes.forEach((p,i)=>{const d=Math.hypot(p[0]-x,p[1]-z);if(d<bd){bd=d;bi=i}});return bi}
function shortest(s,t){const n=G.nodes.length,dist=new Array(n).fill(Infinity),prev=new Array(n).fill(-1),heap=[];dist[s]=0;
 const push=(v,d)=>{let i=heap.length;heap.push([v,d]);while(i){const p=(i-1)>>1;if(heap[p][1]<=d)break;heap[i]=heap[p];i=p}heap[i]=[v,d]};
 const pop=()=>{const first=heap[0],last=heap.pop();if(heap.length){let i=0;heap[0]=last;for(;;){const l=i*2+1,r=l+1;let c=i;if(l<heap.length&&heap[l][1]<heap[c][1])c=l;if(r<heap.length&&heap[r][1]<heap[c][1])c=r;if(c===i)break;[heap[i],heap[c]]=[heap[c],heap[i]];i=c}}return first};
 push(s,0);while(heap.length){const[u,d]=pop();if(d!==dist[u])continue;if(u===t)break;G.adj[u].forEach(([v,w])=>{const nd=d+w;if(nd<dist[v]){dist[v]=nd;prev[v]=u;push(v,nd)}})}
 if(!Number.isFinite(dist[t]))return null;const path=[];for(let v=t;v!==-1;v=prev[v])path.unshift(G.nodes[v]);return path}
let routeMarker=null,routeAnim=null,followCam=true,userTouch=0;
function drawRoute(path){const g=new THREE.Group();const e=path[path.length-1];
 const pin=new THREE.Mesh(new THREE.ConeGeometry(6,16,20),new THREE.MeshBasicMaterial({color:0xd61f45}));pin.rotation.x=Math.PI;pin.position.set(e[0],20,e[1]);g.add(pin);
 const routeGeo=new THREE.BufferGeometry().setFromPoints(path.map(p=>new THREE.Vector3(p[0],1.6,p[1])));
 const routePath=new THREE.Line(routeGeo,new THREE.LineDashedMaterial({color:0xe8902c,dashSize:7,gapSize:3}));routePath.computeLineDistances();g.add(routePath);
 scene.add(g);
 const ar=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(0,-4.5);sh.lineTo(3.6,3.5);sh.lineTo(0,1.6);sh.lineTo(-3.6,3.5);sh.lineTo(0,-4.5);
 const geo=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false});geo.rotateX(Math.PI/2);const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x0a84ff}));m.position.y=1.6;ar.add(m);
 const ring=new THREE.Mesh(new THREE.RingGeometry(5,6.2,32),new THREE.MeshBasicMaterial({color:0x0a84ff,transparent:true,opacity:.35}));ring.rotation.x=-Math.PI/2;ring.position.y=.5;ar.add(ring);
 ar.scale.setScalar(2.4);scene.add(ar);routeMarker=ar;
 const cum=[0];for(let i=1;i<path.length;i++)cum.push(cum[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
 const turns=[];for(let i=1;i<path.length-1;i++){const d1=[path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]],d2=[path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]];const l1=Math.hypot(...d1),l2=Math.hypot(...d2);if(l1<1||l2<1)continue;
  const cr=(d1[0]*d2[1]-d1[1]*d2[0])/(l1*l2),dt=(d1[0]*d2[0]+d1[1]*d2[1])/(l1*l2);if(dt<.85)turns.push({at:cum[i],dir:cr>0?'ÙŠÙ…ÙŠÙ†Ø§Ù‹':'ÙŠØ³Ø§Ø±Ø§Ù‹'})}
 routeAnim={path,cum,turns,d:0,last:performance.now(),paused:false,heading:0,done:false};followCam=true;g.userData.len=cum[cum.length-1];return g}
function stepRoute(){if(!routeAnim||!routeMarker)return;const now=performance.now(),A=routeAnim,{path,cum}=A,T=cum[cum.length-1];const dt=Math.min(.1,(now-A.last)/1000);A.last=now;
 if(!A.paused&&!A.done){A.d+=dt*45;if(A.d>=T){A.d=T;A.done=true;document.getElementById('routeText').textContent='âœ… ÙˆØµÙ„Øª Ø¥Ù„Ù‰ '+destination.name;toast('ÙˆØµÙ„Øª Ø¥Ù„Ù‰ ÙˆØ¬Ù‡ØªÙƒ')}}
 let i=1;while(i<cum.length-1&&cum[i]<A.d)i++;const k=(A.d-cum[i-1])/((cum[i]-cum[i-1])||1);const x=path[i-1][0]+(path[i][0]-path[i-1][0])*k,z=path[i-1][1]+(path[i][1]-path[i-1][1])*k;
 const h=Math.atan2(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);let dh=h-A.heading;dh=Math.atan2(Math.sin(dh),Math.cos(dh));A.heading+=dh*Math.min(1,dt*6);
 routeMarker.position.set(x,0,z);routeMarker.rotation.y=A.heading+Math.PI;
 if(!A.done){const nt=A.turns.find(t=>t.at>A.d);const left=Math.round((T-A.d));document.getElementById('routeText').textContent=(nt?('Ø¨Ø¹Ø¯ '+Math.max(0,Math.round((nt.at-A.d)))+' Ù… Ø§Ù†Ø¹Ø·Ù? '+nt.dir):'ØªØ§Ø¨Ø¹ Ù…Ø¨Ø§Ø´Ø±Ø© Ø?ØªÙ‰ '+destination.name)+' â€” Ø¨Ø§Ù‚ÙŠ '+left+' Ù…'+(A.paused?' (Ù…ØªÙˆÙ‚Ù?)':'')}
 if(followCam&&now-userTouch>2500){fly=null;const tgt=new THREE.Vector3(x,0,z);controls.target.lerp(tgt,Math.min(1,dt*4));const back=new THREE.Vector3(-Math.sin(A.heading)*110,90,-Math.cos(A.heading)*110);camera.position.lerp(tgt.clone().add(back),Math.min(1,dt*2.5))}}
renderer.domElement.addEventListener('pointerdown',()=>{userTouch=performance.now()});
function createPathLine(a,b){let pts=[new THREE.Vector3(a.x,1.2,a.z),new THREE.Vector3((a.x+b.x)/2,1.2,(a.z+b.z)/2),new THREE.Vector3(b.x,1.2,b.z)];const geo=new THREE.BufferGeometry().setFromPoints(pts);const line=new THREE.Line(geo,new THREE.LineDashedMaterial({color:0x087eaa,dashSize:1.8,gapSize:.8,linewidth:3}));line.computeLineDistances();scene.add(line);return line}
let selected=null,destination=null,routeLine=null,category='all',labelsVisible=false,hybrid=false;
function toast(s){const el=document.getElementById('toast');el.textContent=s;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2100)}
let fly=null;function flyTo(tx,tz,dist){const t=new THREE.Vector3(tx,0,tz);const dir=camera.position.clone().sub(controls.target).normalize();fly={t0:performance.now(),fromT:controls.target.clone(),toT:t,fromP:camera.position.clone(),toP:t.clone().add(dir.multiplyScalar(dist))}}
function zoomBy(f){const off=camera.position.clone().sub(controls.target);const L=THREE.MathUtils.clamp(off.length()*f,controls.minDistance,controls.maxDistance);flyTo(controls.target.x,controls.target.z,L)}
let highlightedRoomMeshes=[];
function clearRoomBuildingHighlight(){
 highlightedRoomMeshes.forEach(entry=>{entry.mesh.material=entry.original;entry.highlighted.forEach(material=>material.dispose())});
 highlightedRoomMeshes=[]
}
let highlightedSelectionMeshes=[];
function clearSelectionHighlight(){
 highlightedSelectionMeshes.forEach(entry=>{
  entry.mesh.material=entry.original;
  entry.highlighted.forEach(material=>material.dispose());
 });
 highlightedSelectionMeshes=[];
 if(selected&&selected.label&&selected.label.userData)selected.label.visible=labelsVisible;
}
function highlightSelection(item){
 clearSelectionHighlight();
 selected=item;
 if(item.label&&item.label.userData){
  item.label.userData.alwaysVisible=true;
  item.label.visible=true;
 }
 if(!item.group)return;
 item.group.traverse(mesh=>{
  if(!mesh.isMesh)return;
  const original=mesh.material;
  const highlighted=tintedMaterials(mesh,BUILDING_HIGHLIGHT_COLOR,.28,.38);
  mesh.material=Array.isArray(original)?highlighted:highlighted[0];
  highlightedSelectionMeshes.push({mesh,original,highlighted});
 });
}
function highlightFeatureMeshes(feature,store,color,floorLevel=null){
 featureMeshes(feature).forEach(mesh=>{
  if(!mesh)return;
  if(floorLevel&&mesh.userData.floorLevel!==floorLevel)return;
  const original=mesh.material,highlighted=tintedMaterials(mesh,color,.28,.38);
  mesh.material=Array.isArray(original)?highlighted:highlighted[0];
  store.push({mesh,original,highlighted})
 })
}
function focusClassroomFeatures(features){
 const bounds=new THREE.Box3();
 features.forEach(feature=>feature.p.forEach(p=>bounds.expandByPoint(new THREE.Vector3(p[0],0,p[1]))));
 bounds.expandByScalar(6);
 const center=bounds.getCenter(new THREE.Vector3()),width=bounds.max.x-bounds.min.x,depth=bounds.max.z-bounds.min.z;
 const halfVertical=THREE.MathUtils.degToRad(camera.fov/2),halfHorizontal=Math.atan(Math.tan(halfVertical)*camera.aspect);
 const distance=Math.max(width/(2*Math.tan(halfHorizontal)),depth/(2*Math.tan(halfVertical)))*1.15;
 const target=new THREE.Vector3(center.x,3,center.z);
 // Oblique SSE vantage point so both ground and upper storeys of the full strip remain visible.
 const offset=new THREE.Vector3(.38,.52,.76).normalize().multiplyScalar(distance);
 fly={t0:performance.now(),fromT:controls.target.clone(),toT:target,fromP:camera.position.clone(),toP:target.clone().add(offset)}
}
function focusRoomBuilding(item){
 if(item.label&&item.label.userData){
  item.label.userData.alwaysVisible=true;
  item.label.visible=true;
 }
 const blockPrefix=String(item.interiorFloorId||'').slice(0,2);
 const floorLevel=(item.floorKey==='floorFirst'||item.interiorFloorId==='bAb'||item.interiorFloorId==='bBb')?'first':'ground';
 const featureNames={
  bA:new Set(['sallesimpaires100200','sallespaires100200','blocdeclassesasalles100200']),
  bB:new Set(['sallesimpaires300400','sallespaires300400','blocdeclassesbsalles300400'])
 }[blockPrefix];
 const features=featureNames?mapData.buildings.filter(f=>f.mesh&&featureNames.has(normName(f.n))):[];
 if(!features.length){toast('ØªØ¹Ø°Ø± ØªØ?Ø¯ÙŠØ¯ Ù…Ø¨Ù†Ù‰ Ù‡Ø°Ù‡ Ø§Ù„Ù‚Ø§Ø¹Ø© Ø¹Ù„Ù‰ Ø§Ù„Ø®Ø±ÙŠØ·Ø©');flyTo(item.x,item.z,190);return}
 features.forEach(feature=>highlightFeatureMeshes(feature,highlightedRoomMeshes,BUILDING_HIGHLIGHT_COLOR,floorLevel));
 focusClassroomFeatures(features)
}
const classroomFloorIds=new Set(['bAa','bAb','bBa','bBb']);
function openInteriorView(floorId,roomCode='',confirmed=false){
 const params=new URLSearchParams({floor:floorId,lang:currentLanguage});
 if(roomCode){params.set('room',roomCode);params.set('confirmed',confirmed?'1':'0')}
 window.location.href='usthb-interior-corridor.html?'+params.toString()
}
function addInteriorEntryButton(floorId,roomCode='',confirmed=false){
 const button=document.createElement('a');button.className='pill active';
 button.textContent=roomCode?(currentLanguage==='ar'?'Ø¯Ø®ÙˆÙ„ Ø¥Ù„Ù‰ Ù…Ù…Ø± Ø§Ù„Ù‚Ø§Ø¹Ø© ':currentLanguage==='fr'?'AccÃ©der au couloir de la salle ':'Open room corridor ')+roomCode:(currentLanguage==='ar'?'Ø¯Ø®ÙˆÙ„ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ù…Ø±':currentLanguage==='fr'?'AccÃ©der au couloir':'Open corridor');
 const params=new URLSearchParams({floor:floorId,lang:currentLanguage});
 if(roomCode){params.set('room',roomCode);params.set('confirmed',confirmed?'1':'0')}
 button.href='usthb-interior-corridor.html?'+params.toString();
 const description=document.getElementById('selectedDesc');
 description.append(document.createElement('br'),button)
}
var select=function(item){
 if(item.roomCode){openInteriorView(item.floorId||'bAa',item.roomCode,!!item.roomConfirmed);return}
 clearRoomBuildingHighlight();clearSelectionHighlight();restoreCategoryBuildingColors();if(!item.roomCode)hideRoomMarker();selected=item;document.getElementById('selectedName').textContent=placeDisplayName(item);document.getElementById('selectedDesc').textContent=selectedDescription(item);if(item.roomPreview)focusRoomBuilding(item);else{highlightSelection(item);if(item.floorLevel&&item.mapFeatures&&item.mapFeatures.length)focusClassroomFeatures(item.mapFeatures);else flyTo(item.x,item.z,190)}document.getElementById('routeText').textContent=tr('selected')+': '+placeDisplayName(item);destination=item;closeSearchSuggestions();requestRender(4);
 const floorId=item.interiorFloorId||(classroomFloorIds.has(item.id)?item.id:'');
 if(floorId)addInteriorEntryButton(floorId,item.interiorRoomCode||'',!!item.interiorConfirmed);requestRender(4)
}
function roomTargetFromQuery(value){
 const query=String(value||'').trim().replace(/[Ù -Ù©]/g,d=>String(d.charCodeAt(0)-1632)).replace(/[Û°-Û¹]/g,d=>String(d.charCodeAt(0)-1776));
 const tpMatch=query.match(/^(?:(?:salle|room|classroom|Ù‚Ø§Ø¹Ø©)(?:\s*(?:n(?:Â°|o)?|number|Ø±Ù‚Ù…))?\s*)?(?:tp\s*)?([RECD])\s*([1-8])$/i);
 if(tpMatch){
  const letter=tpMatch[1].toUpperCase(),roomNumber=Number(tpMatch[2]),secondHall=letter==='C'||letter==='D',upperFloor=letter==='E'||letter==='D';
  const id=secondHall?'h2b':'h1b',block=buildings.find(b=>b.id===id);
  if(!block||!block.group)return null;
  const zone={id,block:secondHall?'Hall TP NÂ°2 Â· Bloc Bâ€™':'Hall TP NÂ°1 Â· Bloc B',section:`Salles ${letter}1â€“${letter}8`,floor:upperFloor?'Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£ÙˆÙ„ (Ã©tage)':'Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£Ø±Ø¶ÙŠ (RDC)',levelY:upperFloor?4.1:.25};
  return{code:letter+roomNumber,zone,x:block.x,z:block.z,y:zone.levelY,guide:`ÙˆÙ?Ù‚ Ù…Ø®Ø·Ø· USTHBØŒ Ø§Ù„Ù‚Ø§Ø¹Ø© ${letter}${roomNumber} Ø¶Ù…Ù† ${zone.section} Ù?ÙŠ ${zone.block}. Ø§Ù„Ù…Ø®Ø·Ø· ÙŠØ?Ø¯Ø¯ Ø§Ù„Ù…Ø¨Ù†Ù‰ ÙˆØ§Ù„Ø·Ø§Ø¨Ù‚ ÙˆÙ„Ø§ ÙŠØ?Ø¯Ø¯ Ø¥Ø?Ø¯Ø§Ø«ÙŠØ§Øª Ø§Ù„ØºØ±Ù?Ø© Ø¯Ø§Ø®Ù„ Ø§Ù„Ø·Ø§Ø¨Ù‚.`,order:roomNumber,total:8};
 }
 const match=query.match(/^(?:(?:salle|room|classroom|Ù‚Ø§Ø¹Ø©)(?:\s*(?:n(?:Â°|o)?|number|Ø±Ù‚Ù…))?\s*)?([1-4]\d{2})$/i);
 if(!match)return null;
 const code=match[1],prefix=code[0];
 if(code.slice(1)==='00')return null;
 const number=Number(code);
 if(prefix==='1'&&!((number>=102&&number<=128&&number%2===0)||(number>=132&&number<=170&&number%2===0)))return null;
 const zones={
  '1':{id:'bAa',block:'Bloc de classes A',section:'Salles 100',floor:'Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£Ø±Ø¶ÙŠ (RDC)',levelY:.25},
  '2':{id:'bAb',block:'Bloc de classes A',section:'Salles 200',floor:'Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£ÙˆÙ„ (1er Ã©tage)',levelY:4.1},
  '3':{id:'bBa',block:'Bloc de classes B',section:'Salles 300',floor:'Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£Ø±Ø¶ÙŠ (RDC)',levelY:.25},
  '4':{id:'bBb',block:'Bloc de classes B',section:'Salles 400',floor:'Ø§Ù„Ø·Ø§Ø¨Ù‚ Ø§Ù„Ø£ÙˆÙ„ (1er Ã©tage)',levelY:4.1}
 };
 const zone=zones[prefix],base=buildings.find(b=>b.id===zone.id);
 if(!base)return null;
 if(prefix!=='1')return{code,zone,confirmed:false,guide:'Ø£Ø±Ù‚Ø§Ù… Ù‡Ø°Ø§ Ø§Ù„Ø·Ø§Ø¨Ù‚ Ù„Ù… ØªÙ?Ø?Ø¯Ù‘ÙŽØ¯ Ø¨Ø¹Ø¯Ø› Ø³ÙŠØ¸Ù‡Ø± Ø§Ù„Ù…Ù…Ø± Ø¯ÙˆÙ† ØªØ±Ù‚ÙŠÙ… Ø¥Ù„Ù‰ Ø£Ù† ØªØ²ÙˆØ¯Ù†ÙŠ Ø¨Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©.'};
 const feature=mapData.buildings.find(f=>normName(f.n).includes(normName(zone.section))),rectorat=buildings.find(b=>b.id==='rect');
 if(!base||!feature||!rectorat)return null;
 const dx=rectorat.x-feature.x,dz=rectorat.z-feature.z,len=Math.hypot(dx,dz)||1,ux=dx/len,uz=dz/len;
 let edgeDistance=Infinity;
 for(let i=1;i<feature.p.length;i++){
  const a=feature.p[i-1],b=feature.p[i],ex=b[0]-a[0],ez=b[1]-a[1],den=ux*ez-uz*ex;
  if(Math.abs(den)<1e-8)continue;
  const t=((a[0]-feature.x)*ez-(a[1]-feature.z)*ex)/den,u=((a[0]-feature.x)*uz-(a[1]-feature.z)*ux)/den;
  if(t>0&&u>=0&&u<=1&&t<edgeDistance)edgeDistance=t
 }
 if(!Number.isFinite(edgeDistance))return null;
 const entry={x:feature.x+ux*(edgeDistance+2),z:feature.z+uz*(edgeDistance+2)};
 const rightSide=number>=102&&number<=128,side=rightSide?'ÙŠÙ…ÙŠÙ† Ø§Ù„Ù…Ù…Ø±':'ÙŠØ³Ø§Ø± Ø§Ù„Ù…Ù…Ø±',order=rightSide?(number-102)/2+1:(170-number)/2+1,total=rightSide?14:20;
 const guide=number===102
  ?'Ù…Ù† Ø¬Ù‡Ø© Ø§Ù„Ø±ÙŠÙƒØªÙˆØ±Ø§Ù‡: Ø§Ø¯Ø®Ù„ Ù…Ø¨Ù†Ù‰ 100ØŒ ÙˆØ¨Ø¹Ø¯ Ù…Ø³Ø§Ø?Ø© Ø§Ù„Ø¯Ø®ÙˆÙ„ Ø§ØªØ¬Ù‡ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ù…Ø± Ø§Ù„Ø£ÙŠØ³Ø±Ø› Ø§Ù„Ù‚Ø§Ø¹Ø© 102 Ø£ÙˆÙ„ Ù‚Ø§Ø¹Ø© Ø¹Ù„Ù‰ ÙŠÙ…ÙŠÙ†Ùƒ.'
  :rightSide
   ?'Ù…Ù† Ø¬Ù‡Ø© Ø§Ù„Ø±ÙŠÙƒØªÙˆØ±Ø§Ù‡: Ø§Ø¯Ø®Ù„ Ø¥Ù„Ù‰ Ù…Ø³Ø§Ø?Ø© Ø§Ù„Ù…Ø¨Ù†Ù‰ Ø«Ù… Ø§ØªØ¬Ù‡ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ù…Ø± Ø§Ù„Ø£ÙŠØ³Ø±Ø› Ø§Ù„Ù‚Ø§Ø¹Ø§Øª 102â€“128 Ø¹Ù„Ù‰ ÙŠÙ…ÙŠÙ† Ø§Ù„Ù…Ù…Ø± Ø?Ø³Ø¨ ÙˆØµÙ?Ùƒ.'
   :'Ù…Ù† Ø¬Ù‡Ø© Ø§Ù„Ø±ÙŠÙƒØªÙˆØ±Ø§Ù‡: Ø§Ø¯Ø®Ù„ Ø¥Ù„Ù‰ Ù…Ø³Ø§Ø?Ø© Ø§Ù„Ù…Ø¨Ù†Ù‰ Ø«Ù… Ø§ØªØ¬Ù‡ Ø¥Ù„Ù‰ Ø§Ù„Ù…Ù…Ø± Ø§Ù„Ø£ÙŠØ³Ø±Ø› Ø§Ù„Ù‚Ø§Ø¹Ø§Øª 170â€“132 Ø¹Ù„Ù‰ ÙŠØ³Ø§Ø± Ø§Ù„Ù…Ù…Ø± Ø?Ø³Ø¨ ÙˆØµÙ?Ùƒ.';
 return{code,zone,x:entry.x,z:entry.z,y:zone.levelY,guide,side,order,total,confirmed:true};
}
let roomPin=null,roomTag=null;
function hideRoomMarker(){if(roomPin)roomPin.visible=false;if(roomTag)roomTag.visible=false}
function showRoomMarker(room){
 if(!roomPin){
  roomPin=new THREE.Group();
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.38,.48,5,10),new THREE.MeshBasicMaterial({color:0xd64b36}));
  pole.position.y=2.5;roomPin.add(pole);
  const head=new THREE.Mesh(new THREE.SphereGeometry(1.7,14,10),new THREE.MeshBasicMaterial({color:0xffcb45}));
  head.position.y=5.8;roomPin.add(head);scene.add(roomPin)
 }
 roomPin.position.set(room.x,room.y,room.z);roomPin.visible=true;
 if(roomTag){scene.remove(roomTag);const i=LABELS.indexOf(roomTag);if(i>=0)LABELS.splice(i,1);if(roomTag.material.map)roomTag.material.map.dispose();roomTag.material.dispose()}
 roomTag=makeLabel('Salle '+room.code,1.15);roomTag.position.set(room.x,room.y+9,room.z);roomTag.visible=true;scene.add(roomTag)
}
function selectRoom(room){
 const building=buildings.find(b=>b.id===room.zone.id);
 if(!building){toast(tr('wrongBuilding'));return}
 select({
  id:'room-preview-'+room.code,name:building.name+' â€” Ù‚Ø§Ø¹Ø© '+room.code,category:building.category,
  x:building.x,z:building.z,
  desc:'Ø§Ù„Ù…Ø¨Ù†Ù‰ Ø§Ù„Ø®Ø§Ø±Ø¬ÙŠ: '+building.name+' Â· '+room.zone.floor+' Â· '+room.guide,
   roomPreview:true,baseBuilding:building,floorKey:room.zone.levelY>1?'floorFirst':'floorGround',interiorFloorId:room.zone.id,interiorRoomCode:room.code,interiorConfirmed:room.confirmed
 })
}
const SEARCH_SYNONYMS={
 'wc-n':['Ø?Ù…Ø§Ù…','Ø§Ù„Ø?Ù…Ø§Ù…','Ø?Ù…Ø§Ù…Ø§Øª','Ù…Ø±Ø?Ø§Ø¶','Ù…Ø±Ø§Ø?ÙŠØ¶','wc','toilettes','restroom'],
 'wc-s':['Ø?Ù…Ø§Ù…','Ø§Ù„Ø?Ù…Ø§Ù…','Ø?Ù…Ø§Ù…Ø§Øª','Ù…Ø±Ø?Ø§Ø¶','Ù…Ø±Ø§Ø?ÙŠØ¶','wc','toilettes','restroom'],
 musalla:['Ù…Ø³Ø¬Ø¯','ØµÙ„Ø§Ø©','Ø¬Ø§Ù…Ø¹','mosquee','mosque'],
 'terrain-foot':['Ø³ØªØ§Ø¯','Ù…Ù„Ø¹Ø¨','ÙƒØ±Ø© Ø§Ù„Ù‚Ø¯Ù…','ØµÙ„Ø§Ø? Ø¬Ø¨Ø§Ø¦ÙŠÙ„ÙŠ','stade','football'],
 poste:['Ø¨Ø±ÙŠØ¯','Ø§Ù„Ø¨Ø±ÙŠØ¯','Ø§Ù„Ø¬Ø²Ø§Ø¦Ø±','Ù„Ø§ Ø¨ÙˆØ³Øª','la poste','poste'],
 infirmerie:['Ù…Ø³ØªÙˆØµÙ?','Ø¹ÙŠØ§Ø¯Ø©','Ø·Ø¨ÙŠØ¨','ump','infirmerie'],
 bus:['Ø?Ø§Ù?Ù„Ø§Øª','Ø¨Ø§Øµ','bus'],
 parking:['Ø¨Ø§Ø±ÙƒÙŠÙ†Øº','Ø±ÙƒÙ†','Ù…ÙˆÙ‚Ù?','parking'],
 'pk-nw':['Ø¨Ø§Ø±ÙƒÙŠÙ†Øº','Ø±ÙƒÙ†','Ù…ÙˆÙ‚Ù?','parking'],
 'pk-ne':['Ø¨Ø§Ø±ÙƒÙŠÙ†Øº','Ø±ÙƒÙ†','Ù…ÙˆÙ‚Ù?','parking'],
 'pk-se':['Ø¨Ø§Ø±ÙƒÙŠÙ†Øº','Ø±ÙƒÙ†','Ù…ÙˆÙ‚Ù?','parking'],
 entree:['بوابة','مدخل','باب الزوار','باب زوار','gate','entree','main','principal'],
 'entree-nw':['بوابة','مدخل','غرب','رئاسة','الجدار الغربي','gate','entree','principal','rectorat'],
 'entree-n':['Ø¨ÙˆØ§Ø¨Ø©','Ù…Ø¯Ø®Ù„','Ø´Ù…Ø§Ù„ÙŠ','gate'],
 'entree-ne':['Ø¨ÙˆØ§Ø¨Ø©','Ù…Ø¯Ø®Ù„','ÙƒØ§Ø¯Ø§ Ø±Ø²ÙŠÙ‚','ÙƒÙ„ÙŠØ§Øª','gate'],
 'entree-bd':['Ø¨ÙˆØ§Ø¨Ø©','Ù…Ø¯Ø®Ù„','ÙƒØ§Ø¯Ø§ Ø±Ø²ÙŠÙ‚','gate'],
 'entree-se':['بوابة','مدخل','قطار','محطة القطار','CEIL','أرشيف','sntf','gare','gate']
};
function renderList(query=''){
 const list=document.getElementById('results');list.innerHTML='';
 const q=normalizeSearchText(query),room=roomTargetFromQuery(query);
 list.classList.toggle('open',!!q);
 if(!q)return;
 if(room){
  const btn=document.createElement('button');btn.className='place room-result';btn.dataset.searchResult='true';
  const title=document.createElement('span');title.textContent=tr('room')+' '+room.code+' â€” '+tr(room.zone.levelY>1?'floorFirst':'floorGround');
  const detail=document.createElement('small');detail.textContent=room.order?room.order+'/'+room.total:tr(room.confirmed?'selected':'notConfirmed');
  btn.append(title,detail);btn.onclick=()=>selectRoom(room);list.appendChild(btn)
 }
 const matches=searchablePlaces.filter(b=>{
  const featureTerms=b.searchTerms?b.searchTerms:[placeAliases[b.id],...(b.mapFeatures||[]).map(feature=>feature.n)];
  const terms=[b.name,placeDisplayName(b),...featureTerms,...(SEARCH_SYNONYMS[b.id]||[]),...Object.keys(PLACE_NAMES).map(language=>PLACE_NAMES[language][b.id])];
  return terms.some(value=>normalizeSearchText(value).includes(q))
 }).sort((a,b)=>placeDisplayName(a).localeCompare(placeDisplayName(b),currentLanguage));
 matches.slice(0,12).forEach(b=>{const btn=document.createElement('button');btn.className='place';btn.dataset.searchResult='true';btn.setAttribute('role','option');const name=document.createElement('span'),type=document.createElement('small');name.textContent=placeDisplayName(b);type.textContent=categoryDisplayName(b);btn.append(name,type);btn.onclick=()=>select(b);list.appendChild(btn)});
 if(!room&&!matches.length){const empty=document.createElement('div');empty.className='sub';empty.textContent=tr('empty');list.appendChild(empty)}
 else if(matches.length>12){const more=document.createElement('div');more.className='sub';more.textContent=tr('more');list.appendChild(more)}
}
function closeSearchSuggestions(){document.getElementById('results').classList.remove('open')}
function applyLanguage(language){
 if(!UI_TEXT[language])return;
 currentLanguage=language;
 document.documentElement.lang=language;document.documentElement.dir=language==='ar'?'rtl':'ltr';
 try{localStorage.setItem('usthbLanguage',language)}catch(e){}
 const pageUrl=new URL(location.href);pageUrl.searchParams.set('lang',language);history.replaceState(null,'',pageUrl);
 document.title=tr('title');
 document.getElementById('brandTitle').textContent=tr('title');
 document.getElementById('brandSubtitle').textContent=tr('subtitle');
 const search=document.getElementById('search');search.placeholder=tr('search');
 const languageSelector=document.getElementById('languageSelector');languageSelector.value=language;languageSelector.setAttribute('aria-label',tr('language'));
 document.getElementById('selectedName').textContent=selected?placeDisplayName(selected):tr('campus');
 document.getElementById('selectedDesc').textContent=selected?selectedDescription(selected):tr('hint');
 if(selected){const floorId=selected.interiorFloorId||(classroomFloorIds.has(selected.id)?selected.id:'');if(floorId)addInteriorEntryButton(floorId,selected.interiorRoomCode||'',!!selected.interiorConfirmed)}
 document.getElementById('attributionLabel').textContent=tr('mapData');
 document.getElementById('osmCopyright').textContent='© '+tr('contributors');
 document.getElementById('reset').title=tr('reset');
 document.getElementById('zoomIn').title=tr('zoomIn');
 document.getElementById('zoomOut').title=tr('zoomOut');
 const controlTitles=language==='fr'
  ?{sat:'Images satellite',perf:'Mode performance / qualité',sun:'Changer l’éclairage',view:'Basculer entre la vue 3D et 2D'}
  :language==='en'
   ?{sat:'Satellite imagery',perf:'Performance / quality mode',sun:'Change lighting',view:'Switch 3D / 2D view',reset:'Reset view',zoomIn:'Zoom in',zoomOut:'Zoom out'}
   :{sat:'صور الأقمار الاصطناعية',perf:'وضع الأداء / الجودة',sun:'تغيير الإضاءة',view:'تبديل بين عرض 3D وعرض 2D',reset:'إعادة العرض',zoomIn:'تكبير',zoomOut:'تصغير'};
 document.getElementById('satBtn').title=controlTitles.sat;
 document.getElementById('satBtn').setAttribute('aria-label',controlTitles.sat);
 document.getElementById('perfBtn').title=controlTitles.perf;
 document.getElementById('perfBtn').setAttribute('aria-label',controlTitles.perf);
 document.getElementById('sunBtn').title=controlTitles.sun;
 document.getElementById('sunBtn').setAttribute('aria-label',controlTitles.sun);
 document.getElementById('viewBtn').title=controlTitles.view;
 document.getElementById('viewBtn').setAttribute('aria-label',controlTitles.view);
 document.getElementById('reset').setAttribute('aria-label',tr('reset'));
 document.getElementById('zoomIn').setAttribute('aria-label',tr('zoomIn'));
 document.getElementById('zoomOut').setAttribute('aria-label',tr('zoomOut'));
 LABELS.forEach(sprite=>{
  const raw=sprite.userData.sourceText;
  const floorMatch=sprite.userData.floorTag&&String(raw).match(/^(\d+)\s*(?:·|Â·)\s*(.+)$/);
  const source=floorMatch?floorMatch[1]+' · '+UI_TEXT[language][/RDC|rez|ground/i.test(floorMatch[2])?'floorGround':'floorFirst']:translatedMapLabel(raw,language);
  const{texture,width}=labelTexture(source);
  const oldTexture=sprite.material.map;sprite.material.map=texture;sprite.material.needsUpdate=true;
  sprite.userData.w=width;sprite.scale.set(width*sprite.userData.sc,sprite.userData.sc,1);
  if(oldTexture)oldTexture.dispose()
 });
 requestRender(3);
 renderList(search.value)
}
document.getElementById('languageSelector').onchange=event=>applyLanguage(event.target.value);
document.getElementById('search').addEventListener('input',event=>renderList(event.target.value));
document.getElementById('search').addEventListener('focus',event=>{if(event.target.value.trim())renderList(event.target.value)});
document.getElementById('search').addEventListener('keydown',event=>{
 if(event.key==='Escape'){closeSearchSuggestions();return}
 if(event.key!=='Enter')return;
 const room=roomTargetFromQuery(event.currentTarget.value);
 if(room){selectRoom(room);return}
 const first=document.querySelector('#results [data-search-result]');if(first)first.click()
});
document.addEventListener('pointerdown',event=>{if(!event.target.closest('.search'))closeSearchSuggestions()});
applyLanguage(currentLanguage);
addEventListener('pageshow',()=>setTimeout(()=>{
 try{const savedLanguage=localStorage.getItem('usthbLanguage');if(UI_TEXT[savedLanguage]&&(savedLanguage!==currentLanguage||document.getElementById('languageSelector').value!==savedLanguage))applyLanguage(savedLanguage)}catch(e){}
},0));

const fromSel=document.createElement('select');fromSel.id='fromSel';fromSel.style.cssText='width:100%;margin:8px 0;padding:9px;border-radius:12px;border:1px solid #cfd8d3;font:inherit;background:#fff';
fromSel.innerHTML='<option value="entree">من: مدخل باب الزوار الرئيسي</option><option value="entree-nw">من: مدخل الجهة الغربية — قرب الرئاسة</option><option value="entree-bd">من: مدخل شارع كادا رزيق</option><option value="entree-bd2">من: مدخل الكليات الشرقي</option><option value="village">من: القرية الجامعية</option><option value="cur">من: المكان المحدد سابقاً</option>';
document.getElementById('routeBtn').parentNode.before(fromSel);let prevSel=null;
const _s2=select;select=function(it){if(destination&&destination!==it)prevSel=destination;_s2(it);if(typeof gpsWatch!=='undefined'&&gpsWatch!==null)setTimeout(gpsUpdate,950)};
function clearRoute(){routeBtn.textContent='Ø§Ø¨Ø¯Ø£ Ø§Ù„Ù…Ø³Ø§Ø±';if(routeLine)scene.remove(routeLine);if(routeMarker)scene.remove(routeMarker);routeLine=routeMarker=routeAnim=null}
const routeBtn=document.getElementById('routeBtn');routeBtn.onclick=()=>{if(routeAnim&&!routeAnim.done){routeAnim.paused=!routeAnim.paused;routeBtn.textContent=routeAnim.paused?'Ù…ØªØ§Ø¨Ø¹Ø©':'Ø¥ÙŠÙ‚Ø§Ù? Ù…Ø¤Ù‚Øª';return}if(!destination){toast('Ø§Ø®ØªØ± Ø§Ù„ÙˆØ¬Ù‡Ø© Ø£ÙˆÙ„Ø§Ù‹');return}
 let from=fromSel.value==='cur'?prevSel:fromSel.value==='village'?buildings.find(b=>b.id==='village'):mapData.gates.find(g=>g.id===fromSel.value);if(!from){toast('Ø?Ø¯Ø¯ Ù…ÙƒØ§Ù† Ø§Ù„Ø¨Ø¯Ø§ÙŠØ© Ø£ÙˆÙ„Ø§Ù‹');return}
 if(from===destination){toast('Ø§Ù„Ø¨Ø¯Ø§ÙŠØ© ÙˆØ§Ù„ÙˆØ¬Ù‡Ø© Ù†Ù?Ø³ Ø§Ù„Ù…ÙƒØ§Ù†');return}
 const path=shortest(nearestNode(from.x,from.z),nearestNode(destination.x,destination.z));if(!path){toast('Ù„Ø§ ÙŠÙˆØ¬Ø¯ Ø·Ø±ÙŠÙ‚ Ù…ØªØµÙ„');return}
 path.unshift([from.x,from.z]);path.push([destination.x,destination.z]);clearRoute();routeLine=drawRoute(path);
 const m=Math.round(routeLine.userData.len/10)*10,min=Math.max(1,Math.round(m/75));
 document.getElementById('routeText').textContent='Ù…Ù† '+from.name+' Ø¥Ù„Ù‰ '+destination.name+' â€” Ø?ÙˆØ§Ù„ÙŠ '+m+' Ù… ('+min+' Ø¯ Ù…Ø´ÙŠØ§Ù‹). Ø§ØªØ¨Ø¹ Ø§Ù„Ø®Ø· Ø§Ù„Ø¨Ø±ØªÙ‚Ø§Ù„ÙŠ Ø¹Ù„Ù‰ Ø§Ù„Ø·Ø±Ù‚.';
 let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;path.forEach(p=>{x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0]);z0=Math.min(z0,p[1]);z1=Math.max(z1,p[1])});
 toast('Ø§Ø¨Ø¯Ø£ Ø§Ù„Ù…Ø´ÙŠ â€” Ø§ØªØ¨Ø¹ Ø§Ù„Ø³Ù‡Ù… Ø§Ù„Ø£Ø²Ø±Ù‚');routeBtn.textContent='Ø¥ÙŠÙ‚Ø§Ù? Ù…Ø¤Ù‚Øª'};

// ---------- GPS follow ----------
const gpsWrap=document.createElement('div');gpsWrap.style.cssText='display:flex;gap:6px;flex-wrap:wrap;margin-top:8px';
gpsWrap.innerHTML='<button class="pill" id="gpsBtn">📍 تتبع GPS</button><button class="pill" id="calBtn">🎯 أنا هنا (معايرة)</button><button class="pill" id="calClr">مسح المعايرة</button>';
routeBtn.parentNode.after(gpsWrap);
const LAT0=36.7117,LON0=3.1797,U=1;let cal=[];try{cal=JSON.parse(localStorage.getItem('usthbCal_v2')||'[]')}catch(e){}
const toM=(lat,lon)=>[(lon-LON0)*111320*Math.cos(LAT0*Math.PI/180),-(lat-LAT0)*110574];
function fit(){if(cal.length===0)return{a:[U,0],b:[0,0]};const P=cal.map(c=>toM(c.lat,c.lon)),Q=cal.map(c=>[c.x,c.z]);
 if(cal.length===1)return{a:[U,0],b:[Q[0][0]-U*P[0][0],Q[0][1]-U*P[0][1]]};
 const n=P.length,pm=[0,0],qm=[0,0];P.forEach(p=>{pm[0]+=p[0]/n;pm[1]+=p[1]/n});Q.forEach(q=>{qm[0]+=q[0]/n;qm[1]+=q[1]/n});
 let nr=0,ni=0,dd=0;P.forEach((p,i)=>{const px=p[0]-pm[0],py=p[1]-pm[1],qx=Q[i][0]-qm[0],qy=Q[i][1]-qm[1];nr+=qx*px+qy*py;ni+=qy*px-qx*py;dd+=px*px+py*py});
 const a=dd>1?[nr/dd,ni/dd]:[U,0];return{a,b:[qm[0]-(a[0]*pm[0]-a[1]*pm[1]),qm[1]-(a[0]*pm[1]+a[1]*pm[0])]}}
let T=fit();const geo2scene=(lat,lon)=>{const p=toM(lat,lon);return[T.a[0]*p[0]-T.a[1]*p[1]+T.b[0],T.a[0]*p[1]+T.a[1]*p[0]+T.b[1]]};
let gpsWatch=null,gpsArrow=null,lastFix=null,gpsPos=null,gpsHead=0;
function makeArrow(){const ar=new THREE.Group();const sh=new THREE.Shape();sh.moveTo(0,-4.5);sh.lineTo(3.6,3.5);sh.lineTo(0,1.6);sh.lineTo(-3.6,3.5);sh.lineTo(0,-4.5);
 const g=new THREE.ExtrudeGeometry(sh,{depth:1,bevelEnabled:false});g.rotateX(Math.PI/2);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x0a84ff}));m.position.y=1.6;ar.add(m);
 const ring=new THREE.Mesh(new THREE.RingGeometry(5,6.2,32),new THREE.MeshBasicMaterial({color:0x0a84ff,transparent:true,opacity:.35}));ring.rotation.x=-Math.PI/2;ring.position.y=.5;ar.add(ring);ar.scale.setScalar(2.4);scene.add(ar);return ar}
let gpsPin=null;
function gpsUpdate(){if(!gpsPos)return;const[x,z]=gpsPos;if(!gpsArrow)gpsArrow=makeArrow();gpsArrow.position.set(x,0,z);gpsArrow.rotation.y=gpsHead+Math.PI;
 let txt='Ù…ÙˆÙ‚Ø¹Ùƒ Ø¹Ù„Ù‰ Ø§Ù„Ø®Ø±ÙŠØ·Ø©'+(lastFix?' (Ø¯Ù‚Ø© Â±'+Math.round(lastFix.coords.accuracy)+' Ù…)':'');
 if(destination){const path=shortest(nearestNode(x,z),nearestNode(destination.x,destination.z));
  if(path){path.unshift([x,z]);path.push([destination.x,destination.z]);let L=0;for(let i=1;i<path.length;i++)L+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
   const toDest=Math.hypot(destination.x-x,destination.z-z);
   if(toDest<12){txt='âœ… ÙˆØµÙ„Øª Ø¥Ù„Ù‰ '+destination.name}else{let acc=0,turn=null;for(let i=1;i<path.length-1;i++){acc+=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
     const d1=[path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]],d2=[path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]],l1=Math.hypot(...d1),l2=Math.hypot(...d2);if(l1<3||l2<3)continue;
     if((d1[0]*d2[0]+d1[1]*d2[1])/(l1*l2)<.85){turn={at:acc,dir:(d1[0]*d2[1]-d1[1]*d2[0])>0?'ÙŠÙ…ÙŠÙ†Ø§Ù‹':'ÙŠØ³Ø§Ø±Ø§Ù‹'};break}}
    const k=1/Math.hypot(T.a[0],T.a[1]);txt=(turn?'Ø¨Ø¹Ø¯ '+Math.round(turn.at*k)+' Ù… Ø§Ù†Ø¹Ø·Ù? '+turn.dir:'ØªØ§Ø¨Ø¹ Ù…Ø¨Ø§Ø´Ø±Ø©')+' â€” Ø¨Ø§Ù‚ÙŠ '+Math.round(L*k)+' Ù… Ø¥Ù„Ù‰ '+destination.name;
    if(path.length>1){const h=Math.atan2(path[1][0]-x,path[1][1]-z);if(!lastFix||lastFix.coords.heading==null)gpsHead=gpsHead}
   }
   if(gpsPin)scene.remove(gpsPin);gpsPin=new THREE.Mesh(new THREE.ConeGeometry(6,16,20),new THREE.MeshBasicMaterial({color:0xd61f45}));gpsPin.rotation.x=Math.PI;gpsPin.position.set(destination.x,20,destination.z);scene.add(gpsPin)}}
 document.getElementById('routeText').textContent=txt;
 if(performance.now()-userTouch>2500){fly=null;const tgt=new THREE.Vector3(x,0,z);controls.target.copy(tgt);camera.position.copy(tgt.clone().add(new THREE.Vector3(-Math.sin(gpsHead)*110,90,-Math.cos(gpsHead)*110)))}}
const gpsBtn=document.getElementById('gpsBtn');
gpsBtn.onclick=()=>{if(gpsWatch!==null){navigator.geolocation.clearWatch(gpsWatch);gpsWatch=null;gpsBtn.textContent='ðŸ“? ØªØªØ¨Ø¹ GPS';gpsBtn.classList.remove('active');if(gpsArrow){scene.remove(gpsArrow);gpsArrow=null}if(gpsPin){scene.remove(gpsPin);gpsPin=null}return}
 if(!navigator.geolocation){toast('Ø§Ù„Ù…ØªØµÙ?Ø? Ù„Ø§ ÙŠØ¯Ø¹Ù… GPS');return}clearRoute();
 gpsWatch=navigator.geolocation.watchPosition(f=>{const np=geo2scene(f.coords.latitude,f.coords.longitude);
   if(f.coords.heading!=null&&!isNaN(f.coords.heading)&&f.coords.speed>.4)gpsHead=f.coords.heading*Math.PI/180;else if(gpsPos&&Math.hypot(np[0]-gpsPos[0],np[1]-gpsPos[1])>2)gpsHead=Math.atan2(np[0]-gpsPos[0],np[1]-gpsPos[1]);
   gpsHead=gpsHead;lastFix=f;gpsPos=np;
   const out=np[0]<-1000||np[0]>1150||np[1]<-800||np[1]>700;if(out)toast('Ø£Ù†Øª Ø®Ø§Ø±Ø¬ Ø§Ù„Ø¬Ø§Ù…Ø¹Ø© Ø?Ø³Ø¨ GPS â€” Ø¥Ù† ÙƒÙ†Øª Ø¯Ø§Ø®Ù„Ù‡Ø§ Ø§Ø³ØªØ¹Ù…Ù„ Â«Ø£Ù†Ø§ Ù‡Ù†Ø§Â» Ù„Ù„Ù…Ø¹Ø§ÙŠØ±Ø©');gpsUpdate()},
  e=>{toast(e.code===1?'Ù„Ù… ÙŠÙ?Ø³Ù…Ø? Ø¨Ø§Ù„ÙˆØµÙˆÙ„ Ø¥Ù„Ù‰ Ø§Ù„Ù…ÙˆÙ‚Ø¹ â€” Ø§Ù?ØªØ? Ø§Ù„ØµÙ?Ø?Ø© Ù?ÙŠ Ø§Ù„Ù…ØªØµÙ?Ø? ÙˆØ§Ø³Ù…Ø? Ø¨Ø§Ù„Ù…ÙˆÙ‚Ø¹':'ØªØ¹Ø°Ø± ØªØ?Ø¯ÙŠØ¯ Ø§Ù„Ù…ÙˆÙ‚Ø¹');if(gpsWatch!==null){navigator.geolocation.clearWatch(gpsWatch);gpsWatch=null;gpsBtn.textContent='ðŸ“? ØªØªØ¨Ø¹ GPS';gpsBtn.classList.remove('active')}},
  {enableHighAccuracy:true,maximumAge:1000,timeout:20000});
 gpsBtn.textContent='â?¹ Ø¥ÙŠÙ‚Ø§Ù? GPS';gpsBtn.classList.add('active');toast('Ø¬Ø§Ø±ÙŠ ØªØ?Ø¯ÙŠØ¯ Ù…ÙˆÙ‚Ø¹Ùƒ...')};
document.getElementById('calBtn').onclick=()=>{if(!selected){toast('Ø§Ø¶ØºØ· Ø£ÙˆÙ„Ø§Ù‹ Ø¹Ù„Ù‰ Ø§Ù„Ù…Ø¨Ù†Ù‰ Ø§Ù„Ø°ÙŠ ØªÙ‚Ù? Ø¨Ø¬Ø§Ù†Ø¨Ù‡');return}
 navigator.geolocation.getCurrentPosition(f=>{cal.push({lat:f.coords.latitude,lon:f.coords.longitude,x:selected.x,z:selected.z});if(cal.length>6)cal.shift();try{localStorage.setItem('usthbCal_v2',JSON.stringify(cal))}catch(e){}
  T=fit();if(lastFix)gpsPos=geo2scene(lastFix.coords.latitude,lastFix.coords.longitude);gpsUpdate();toast('ØªÙ…Øª Ø§Ù„Ù…Ø¹Ø§ÙŠØ±Ø© Ø¹Ù†Ø¯ '+selected.name+' ('+cal.length+' Ù†Ù‚Ø§Ø·)'+(cal.length<2?' â€” Ø£Ø¶Ù? Ù†Ù‚Ø·Ø© Ø«Ø§Ù†ÙŠØ© Ø¨Ø¹ÙŠØ¯Ø© Ù„Ø¯Ù‚Ø© Ø£Ù?Ø¶Ù„':''))},
  ()=>toast('ØªØ¹Ø°Ø± ØªØ?Ø¯ÙŠØ¯ Ø§Ù„Ù…ÙˆÙ‚Ø¹'),{enableHighAccuracy:true,timeout:20000})};
document.getElementById('calClr').onclick=()=>{cal=[];try{localStorage.removeItem('usthbCal_v2')}catch(e){}T=fit();toast('ØªÙ… Ù…Ø³Ø? Ø§Ù„Ù…Ø¹Ø§ÙŠØ±Ø©')};
document.getElementById('clearBtn').onclick=()=>{clearRoute();destination=null;document.getElementById('routeText').textContent='Ø§Ø®ØªØ± ÙˆØ¬Ù‡Ø© Ù…Ù† Ø§Ù„Ù‚Ø§Ø¦Ù…Ø©ØŒ Ø«Ù… Ø§Ø¶ØºØ· Â«Ø§Ø¨Ø¯Ø£ Ø§Ù„Ù…Ø³Ø§Ø±Â».'};
const lightPresets=[
 {pos:[-300,700,300],sunCol:0xffe6c6,sunInt:1.25,hemiTop:0xf1eadb,hemiBot:0x77776b,hemiInt:.9,sky:['#9fb8c7','#d8e1de','#efe9dc'],fog:0xe2e4dc,water:0x4b7d8a,label:{ar:'الظهيرة',fr:'Midi',en:'Midday'}},
 {pos:[550,340,420],sunCol:0xffd8aa,sunInt:1.15,hemiTop:0xf6e6d4,hemiBot:0x6e7368,hemiInt:.82,sky:['#9cb9cf','#eadfd1','#f5e6d0'],fog:0xe8ded1,water:0x548391,label:{ar:'الصباح',fr:'Matin',en:'Morning'}},
 {pos:[-620,240,-380],sunCol:0xffa96b,sunInt:1.18,hemiTop:0xf2c8a8,hemiBot:0x525558,hemiInt:.72,sky:['#6f87a6','#d8a98d','#f0ccb0'],fog:0xdec2aa,water:0x4b6a7a,label:{ar:'الغروب',fr:'Soir',en:'Sunset'}},
 {night:true,pos:[350,480,-420],sunCol:0x8fb2ff,sunInt:.55,hemiTop:0x273954,hemiBot:0x101824,hemiInt:.42,sky:['#0a1220','#122036','#1d2f4a'],fog:0x142033,water:0x1f3a4d,label:{ar:'الوضع الليلي',fr:'Nuit',en:'Night'}}
];
let lightIdx=0;
let nightLightsGroup=null;
document.getElementById('sunBtn').onclick=()=>{
 lightIdx=(lightIdx+1)%lightPresets.length;
 const p=lightPresets[lightIdx];
 sun.position.set(...p.pos);sun.color.setHex(p.sunCol);sun.intensity=p.sunInt;
 hemiLight.color.setHex(p.hemiTop);hemiLight.groundColor.setHex(p.hemiBot);hemiLight.intensity=p.hemiInt;
 const oldBg=scene.background;scene.background=makeSkyTexture(...p.sky);if(oldBg)oldBg.dispose();
 scene.fog.color.setHex(p.fog);waterMat.color.setHex(p.water);
 scene.traverse(o=>{
  if(!o.material||!o.material.emissive)return;
  if(o.material.roughness<=.42&&o.material.metalness>=.15){
   o.material.emissive.setHex(p.night?0xffd98a:0x000000);
   o.material.emissiveIntensity=p.night?.45:0;
  }else if(o.material.color&&o.material.color.getHex()===0xf3f1e8){
   o.material.emissive.setHex(0xffe4a8);
   o.material.emissiveIntensity=p.night?1.4:.25;
  }
 });
 if(p.night&&!nightLightsGroup){
  nightLightsGroup=new THREE.Group();
  const glowMat=new THREE.MeshBasicMaterial({color:0xffd88a,transparent:true,opacity:.26,depthWrite:false});
  const glowGeo=new THREE.CircleGeometry(14,16);
  [[-12,-580],[63,-401],[-90,-387],[0,1],[0,72],[-52,418],[49,352],[180,-180],[365,-444],[381,-33],[617,-418],[635,-240],[-260,-215],[-170,-234],[-90,-234],[-10,-234],[70,-234],[150,-234],[230,-234],[295,-234]].forEach(([lx,lz])=>{
   const disc=new THREE.Mesh(glowGeo,glowMat);disc.rotation.x=-Math.PI/2;disc.position.set(lx,.26,lz);nightLightsGroup.add(disc);
  });
  [[-12,-540],[63,-401],[0,35],[0,385],[365,-234],[-120,-234],[30,-234],[180,-234],[290,-234]].forEach(([lx,lz])=>{
   const pt=new THREE.PointLight(0xffd280,.9,240,1.6);pt.position.set(lx,18,lz);nightLightsGroup.add(pt);
  });
  scene.add(nightLightsGroup);
 }
 if(nightLightsGroup)nightLightsGroup.visible=!!p.night;
 renderer.shadowMap.needsUpdate=true;
 const heading={ar:'الوقت:',fr:'Période :',en:'Time:'}[currentLanguage]||'الوقت:';
 toast(heading+' '+(p.label[currentLanguage]||p.label.ar));requestRender(4);
};
let satGroup=null,satOn=false;
const satBtn=document.getElementById('satBtn');
satBtn.onclick=()=>{
 satOn=!satOn;
 satBtn.style.background=satOn?'#3d6755':'';satBtn.style.color=satOn?'#fff':'';
 if(satOn&&!satGroup){
  satGroup=new THREE.Group();
  const z=17,n=Math.pow(2,z),latRad=LAT0*Math.PI/180;
  const cxTile=Math.floor((LON0+180)/360*n),cyTile=Math.floor((1-Math.log(Math.tan(latRad)+1/Math.cos(latRad))/Math.PI)/2*n);
  const loader=new THREE.TextureLoader();loader.setCrossOrigin('anonymous');
  const tileToLng=(tx)=>tx/n*360-180,tileToLat=(ty)=>{const k=Math.PI-2*Math.PI*ty/n;return 180/Math.PI*Math.atan(.5*(Math.exp(k)-Math.exp(-k)))};
  const kx=111320*Math.cos(latRad),kz=110574;
  for(let dx=-6;dx<=6;dx++)for(let dy=-5;dy<=5;dy++){
   const tx=cxTile+dx,ty=cyTile+dy;
   const x0=(tileToLng(tx)-LON0)*kx,x1=(tileToLng(tx+1)-LON0)*kx;
   const z0=-(tileToLat(ty)-LAT0)*kz,z1=-(tileToLat(ty+1)-LAT0)*kz;
   const tex=loader.load('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+ty+'/'+tx,()=>requestRender(2));
   tex.encoding=THREE.sRGBEncoding;
   const m=new THREE.Mesh(new THREE.PlaneGeometry(Math.abs(x1-x0),Math.abs(z1-z0)),new THREE.MeshBasicMaterial({map:tex,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
   m.rotation.x=-Math.PI/2;m.position.set((x0+x1)/2,.06,(z0+z1)/2);satGroup.add(m);
  }
  scene.add(satGroup);toast('ØªÙ… ØªÙ?Ø¹ÙŠÙ„ ØµÙˆØ± Ø§Ù„Ø£Ù‚Ù…Ø§Ø± Ø§Ù„Ø§ØµØ·Ù†Ø§Ø¹ÙŠØ©');
 }
 if(satGroup)satGroup.visible=satOn;
 requestRender(4);
};
const cloudGroup=(()=>{
 const g=new THREE.Group(),cMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22,depthWrite:false,side:THREE.DoubleSide});
 [[-420,340,-380,260,110],[-120,360,140,300,130],[260,330,-220,240,100],[480,350,240,280,120],[-580,370,290,220,95]].forEach(([x,y,z,w,d])=>{
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),cMat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);g.add(m);
 });
 scene.add(g);return g;
})();
const perfBtn=document.getElementById('perfBtn');
function applyQualityMode(announce=false){
 renderer.setPixelRatio(Math.min(devicePixelRatio,ecoMode?1:MOB?1.25:1.5));
 renderer.setSize(innerWidth,innerHeight);
 sun.castShadow=!ecoMode;
 renderer.shadowMap.needsUpdate=true;
 perfBtn.title=ecoMode?'الوضع الخفيف مفعّل — اضغط للجودة العالية':'الجودة العالية مفعّلة — اضغط للوضع الخفيف';
 if(announce)toast(ecoMode?'تم تفعيل الوضع الخفيف لحماية الحاسوب':'تم تفعيل وضع الجودة العالية');
 labelsDirty=true;requestRender(4);
}
perfBtn.onclick=()=>{
 ecoMode=!ecoMode;manualQuality=true;
 try{localStorage.setItem('usthbQuality',ecoMode?'eco':'high')}catch(e){}
 applyQualityMode(true);
};
applyQualityMode(false);
let isFlat2d=false;
const viewBtn=document.getElementById('viewBtn');
function setFlatBuildings(flat){
 mapData.buildings.forEach(f=>featureMeshes(f).filter(m=>m&&m.isObject3D).forEach(m=>{
  if(m.userData.origScaleY===undefined){m.userData.origScaleY=m.scale.y;m.userData.origPosY=m.position.y}
  m.scale.y=flat?.015:m.userData.origScaleY;
  m.position.y=flat?.25:m.userData.origPosY;
 }));
 sun.castShadow=flat?false:!ecoMode;
 renderer.shadowMap.needsUpdate=true;
}
viewBtn.onclick=()=>{
 isFlat2d=!isFlat2d;
 viewBtn.textContent=isFlat2d?'3D':'2D';
 viewBtn.classList.toggle('active',isFlat2d);
 controls.minPolarAngle=isFlat2d?0:.1;
 controls.maxPolarAngle=isFlat2d?.01:Math.PI*.42;
 setFlatBuildings(isFlat2d);
 const tgt=controls.target.clone();
 const dist=Math.max(120,camera.position.distanceTo(tgt));
 const toP=isFlat2d?new THREE.Vector3(tgt.x,dist,tgt.z+.01):new THREE.Vector3(tgt.x+dist*.48,dist*.68,tgt.z+dist*.56);
 fly={t0:performance.now(),fromT:tgt,toT:tgt,fromP:camera.position.clone(),toP};
 labelsDirty=true;requestRender(4);
};
document.getElementById('reset').onclick=()=>{if(isFlat2d)setFlatBuildings(false);isFlat2d=false;viewBtn.textContent='2D';viewBtn.classList.remove('active');controls.minPolarAngle=.1;controls.maxPolarAngle=Math.PI*.42;fly={t0:performance.now(),fromT:controls.target.clone(),toT:new THREE.Vector3(80,0,-60),fromP:camera.position.clone(),toP:new THREE.Vector3(1300,1850,1550)};labelsDirty=true;requestRender(4)};
document.getElementById('zoomIn').onclick=()=>{zoomBy(.75);requestRender(4)};
document.getElementById('zoomOut').onclick=()=>{zoomBy(1.33);requestRender(4)};
const raycaster=new THREE.Raycaster(),mouse=new THREE.Vector2();
let down=null;renderer.domElement.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};fly=null;requestRender(3)});renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>6)return;down=null;mouse.x=e.clientX/innerWidth*2-1;mouse.y=-(e.clientY/innerHeight)*2+1;raycaster.setFromCamera(mouse,camera);const hits=raycaster.intersectObjects(actualMeshes,false);if(hits.length){const hit=hits[0].object,feature=hit.userData.osmFeature;if(hit.userData.mapItem)select(hit.userData.mapItem);else if(feature&&feature.floorItems&&hit.userData.floorLevel&&feature.floorItems[hit.userData.floorLevel])select(feature.floorItems[hit.userData.floorLevel]);else if(feature&&feature.item)select(feature.item)}});
let lastLodMicro=true,lastLodMid=true;
function updLabels(){
 const cp=camera.position,H=innerHeight,camDist=cp.distanceTo(controls.target);
 const wantNear=Math.min(16,Math.max(3,camDist*.008));
 if(Math.abs(wantNear-camera.near)>.6){camera.near=wantNear;camera.updateProjectionMatrix()}
 const showMicro=!isFlat2d&&camDist<(ecoMode?480:1150),showMid=!isFlat2d&&camDist<(ecoMode?1050:2200);
 if(showMicro!==lastLodMicro){lodMicro.forEach(o=>o.visible=showMicro);lastLodMicro=showMicro}
 if(showMid!==lastLodMid){lodMid.forEach(o=>o.visible=showMid);lastLodMid=showMid}
 LABELS.forEach(s=>{if(!s.visible)return;const d=cp.distanceTo(s.position),sc=s.userData.sc;const hh=Math.max(sc*.7,d*14*sc/(1.4*H));s.scale.set(s.userData.w*hh,hh,1);s.material.opacity=(!s.userData.floorTag&&sc<1.35&&d>1400)?0:1})
}
let lastFrameT=0,slowFrames=0,lastAmbientT=0,adaptiveFrameCount=0,adaptiveStart=0,adaptiveSlowSamples=0;
function animate(){
 requestAnimationFrame(animate);
 if(document.hidden)return;
 const now=performance.now();
 if(!ecoMode&&!manualQuality){
  if(!adaptiveStart)adaptiveStart=now;
  if(lastFrameT&&now-lastFrameT>35)adaptiveSlowSamples++;
  adaptiveFrameCount++;
  if(adaptiveFrameCount>=45){
   const elapsed=now-adaptiveStart;
   if(adaptiveSlowSamples>=18||elapsed/adaptiveFrameCount>28){
    ecoMode=true;slowFrames=0;adaptiveFrameCount=0;adaptiveStart=0;adaptiveSlowSamples=0;
    applyQualityMode(false);
   }else{
    adaptiveFrameCount=0;adaptiveStart=0;adaptiveSlowSamples=0;
   }
  }
 }
 if(!document.hidden&&!ecoMode&&!isFlat2d&&now-lastAmbientT>150){
  lastAmbientT=now;
  waterRippleTex.offset.x=(waterRippleTex.offset.x+.0008)%1;
  waterRippleTex.offset.y=(waterRippleTex.offset.y+.0004)%1;
  cloudGroup.children.forEach(c=>{c.position.x+=.35;if(c.position.x>950)c.position.x=-950});
  cloudGroup.visible=true;
  renderFrames=Math.max(renderFrames,1);
 }else if(ecoMode||isFlat2d){cloudGroup.visible=false}
 if(renderFrames>0&&lastFrameT&&!manualQuality&&!ecoMode){
  if(now-lastFrameT>48){if(++slowFrames>=12){ecoMode=true;slowFrames=0;applyQualityMode(false);toast('ØªÙ… Ø®Ù?Ø¶ Ø§Ù„Ø¬ÙˆØ¯Ø© ØªÙ„Ù‚Ø§Ø¦ÙŠØ§Ù‹ Ù„ØªÙ†Ø§Ø³Ø¨ Ø¬Ù‡Ø§Ø²Ùƒ')}}
  else slowFrames=Math.max(0,slowFrames-1);
 }
 lastFrameT=renderFrames>0?now:0;
 if(fly){let k=Math.min(1,(now-fly.t0)/(MOB?680:560));k=k*k*(3-2*k);controls.target.lerpVectors(fly.fromT,fly.toT,k);camera.position.lerpVectors(fly.fromP,fly.toP,k);if(k>=1)fly=null;requestRender(3)}if(routeAnim){stepRoute();requestRender(2)}if(controls.update())requestRender(2);if(labelsDirty){updLabels();labelsDirty=false}if(renderFrames>0){renderer.render(scene,camera);renderFrames--}
}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);requestRender(3)});
