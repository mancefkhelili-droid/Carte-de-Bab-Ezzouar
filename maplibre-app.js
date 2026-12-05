const LAT0=36.7117,LON0=3.1797,KX=111320*Math.cos(LAT0*Math.PI/180),KZ=110574;
const toLngLat=([x,z])=>[LON0+x/KX,LAT0-z/KZ];
const d=window.USTHB_MAP_DATA;

const buildingColor=f=>{
 const id=Number(f.id),n=String(f.n||'').toLowerCase();
 if(f.id==='1442634351'||f.id==='1442634372')return'#d7d0c2';
 if(id>=1442634336&&id<=1442634377)return(f.b>=14||f.id==='1442634345'||f.id==='1442634366')?'#2f5b7a':'#ebe6dc';
 if(n==='auditorium')return'#d3cbb9';
 if(/bloc de classes|salles /.test(n))return'#9b978e';
 if(/facult/.test(n))return'#eae5dc';
 if(/rectorat/.test(n))return'#d8d2c5';
 if(f.id==='42789757')return'#cfc9bc';
 return'#e5dfd3';
};

const bFeatures=d.buildings.filter(f=>!/^14420080(5[5-9]|6\d|7[1-4])$/.test(f.id)).map(f=>{
 const isPlinth=f.id==='1442634351'||f.id==='1442634372';
 const ring=f.p.map(toLngLat);
 if(ring.length&&(ring[0][0]!==ring[ring.length-1][0]||ring[0][1]!==ring[ring.length-1][1]))ring.push(ring[0]);
 const holes=(f.holes||[]).map(h=>{const r=h.map(toLngLat);if(r.length&&(r[0][0]!==r[r.length-1][0]||r[0][1]!==r[r.length-1][1]))r.push(r[0]);return r});
 return{type:'Feature',properties:{id:f.id,name:f.n||(Number(f.id)>=1442634336&&Number(f.id)<=1442634377?'مبنى قاعات الماستر':''),b:f.b||0,h:isPlinth?0.2:Math.max(2,f.h||6),col:buildingColor(f)},geometry:{type:'Polygon',coordinates:[ring,...holes]}};
});

const roadFeatures=d.roads.map(r=>({
 type:'Feature',properties:{w:r.w||4,drive:/primary|secondary|tertiary|residential|service|unclassified/.test(r.t)},
 geometry:{type:'LineString',coordinates:r.p.map(toLngLat)}
}));

const waterFeatures=d.water.map(w=>{const r=w.p.map(toLngLat);r.push(r[0]);return{type:'Feature',properties:{name:w.n||''},geometry:{type:'Polygon',coordinates:[r]}}});
const campusRing=d.campus.map(toLngLat);campusRing.push(campusRing[0]);
const stadiumRing=[
 [-317.8,103.4],[-361.9,36.9],[-366.2,33.5],[-372.6,31.6],[-379.9,31.7],[-386.6,32.9],[-392.7,34.7],[-398.7,37.9],[-405.7,41.9],[-410.7,45.2],[-416.1,49.7],[-420.5,53.8],[-424.9,58.9],[-428.1,63.3],[-430.8,68.7],[-431.7,73.0],[-431.6,77.4],[-431.0,79.9],[-430.2,82.2],[-387.4,146.6],[-384.9,149.5],[-381.8,152.0],[-378.8,153.4],[-375.2,154.6],[-371.6,154.9],[-366.8,154.6],[-361.8,153.6],[-355.7,151.5],[-348.7,148.5],[-342.9,145.3],[-337.7,142.0],[-332.6,137.8],[-328.4,133.8],[-324.6,129.6],[-320.8,124.9],[-318.0,120.6],[-316.5,117.4],[-315.7,113.5],[-315.8,110.2],[-316.6,106.5],[-317.8,103.4]
].map(toLngLat);
const map=new maplibregl.Map({
 container:'map',
 style:{version:8,sources:{
  campus:{type:'geojson',data:{type:'Feature',geometry:{type:'Polygon',coordinates:[campusRing]}}},
  stadium:{type:'geojson',data:{type:'Feature',properties:{name:'Terrain football de l\'USTHB'},geometry:{type:'Polygon',coordinates:[stadiumRing]}}},
  water:{type:'geojson',data:{type:'FeatureCollection',features:waterFeatures}},
  roads:{type:'geojson',data:{type:'FeatureCollection',features:roadFeatures}},
  buildings:{type:'geojson',data:{type:'FeatureCollection',features:bFeatures}}
 },layers:[
  {id:'bg',type:'background',paint:{'background-color':'#e4ded1'}},
  {id:'campus-fill',type:'fill',source:'campus',paint:{'fill-color':'#dbe0cf'}},
  {id:'stadium-fill',type:'fill',source:'stadium',paint:{'fill-color':'#76944e','fill-outline-color':'#b5654a'}},
  {id:'water-fill',type:'fill',source:'water',paint:{'fill-color':'#4b7d8a'}},
  {id:'roads-walk',type:'line',source:'roads',filter:['!',['get','drive']],paint:{'line-color':'#cfc8b8','line-width':2.5}},
  {id:'roads-drive',type:'line',source:'roads',filter:['get','drive'],paint:{'line-color':'#68706d','line-width':5}},
  {id:'buildings-3d',type:'fill-extrusion',source:'buildings',paint:{
   'fill-extrusion-color':['case',['boolean',['feature-state','selected'],false],'#ff8c00',['get','col']],
   'fill-extrusion-base':['get','b'],
   'fill-extrusion-height':['get','h'],
   'fill-extrusion-opacity':0.96
  }}
 ]},
 center:[LON0,LAT0],zoom:15.4,pitch:52,bearing:-18,antialias:true
});

let is3d=true;
document.getElementById('toggle3d').onclick=()=>{is3d=!is3d;map.easeTo({pitch:is3d?52:0,duration:500});document.getElementById('toggle3d').textContent=is3d?'3D':'2D'};
document.getElementById('resetBtn').onclick=()=>map.flyTo({center:[LON0,LAT0],zoom:15.4,pitch:is3d?52:0,bearing:-18});

map.on('click','buildings-3d',e=>{
 const p=e.features[0].properties;
 document.getElementById('selName').textContent=p.name||'مبنى جامعي';
 document.getElementById('selDesc').textContent='الارتفاع: '+(p.h||0)+' م';
 map.flyTo({center:e.lngLat,zoom:17.2,pitch:is3d?58:0});
});
map.on('mouseenter','buildings-3d',()=>map.getCanvas().style.cursor='pointer');
map.on('mouseleave','buildings-3d',()=>map.getCanvas().style.cursor='');

const searchable=bFeatures.filter(f=>f.properties.name);
const resultsEl=document.getElementById('results');
document.getElementById('search').addEventListener('input',e=>{
 const q=e.target.value.trim().toLowerCase();
 resultsEl.innerHTML='';resultsEl.classList.toggle('open',!!q);
 if(!q)return;
 const hits=searchable.filter(f=>f.properties.name.toLowerCase().includes(q)).slice(0,10);
 hits.forEach(f=>{
  const btn=document.createElement('button');btn.className='place';
  const name=document.createElement('span'),height=document.createElement('small');
  name.textContent=f.properties.name;height.textContent=Math.round(f.properties.h)+' م';btn.append(name,height);
  btn.onclick=()=>{
   const ring=f.geometry.coordinates[0];
   const cx=ring.reduce((s,p)=>s+p[0],0)/ring.length,cy=ring.reduce((s,p)=>s+p[1],0)/ring.length;
   document.getElementById('selName').textContent=f.properties.name;
   document.getElementById('selDesc').textContent='الارتفاع: '+f.properties.h+' م';
   resultsEl.classList.remove('open');
   map.flyTo({center:[cx,cy],zoom:17.4,pitch:is3d?58:0});
  };
  resultsEl.appendChild(btn);
 });
});
