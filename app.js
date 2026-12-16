const el=id=>document.getElementById(id);
const styles={
 '災害避難施設':['▲','#00b86b'],'高齢者福祉':['●','#168cff'],'障害者福祉':['◆','#9960ff'],
 '児童福祉':['★','#ff5944'],'社会福祉協議会':['✚','#f59b00'],'福祉総合センター':['■','#f239a1']
};
// 旧版の data.js がキャッシュに残っている場合も分類を統一する。
for(const f of facilities){
 if(f.category==='子育て支援')f.category='児童福祉';
 if(f.category==='地域福祉'||f.category==='社会福祉協議会')f.category=f.name.includes('福祉総合センター')?'福祉総合センター':'社会福祉協議会';
}
let category='すべて',map,locationLayer;
const pins=new Map();
const clean=s=>s.normalize('NFKC').toLowerCase().trim();
function node(tag,text,cls=''){
 const n=document.createElement(tag);
 n.textContent=text;
 n.className=cls;
 return n;
}
function dot(name,count=1){
 const [symbol,color]=styles[name];
 const mark=node('span',count>1?count:symbol,'dot');
 mark.style.background=count>1?'#b5f5dc':color;
 mark.setAttribute('aria-hidden','true');
 return mark;
}
function row(f){
 const button=node('button','','row');
 button.append(dot(f.category),f.category+(f.status?' ／ '+f.status:''),node('strong',f.name),node('small',f.address));
 button.onclick=()=>details(f);
 return button;
}
function link(label,url){
 const a=node('a',label+' ↗');
 a.href=url;
 a.target='_blank';
 a.rel='noopener noreferrer';
 return a;
}
function details(f){
 const box=document.querySelector('article');
 box.replaceChildren(rowHeading(f),node('h2',f.name),node('p',f.address));
 if(f.phone)box.append(link(f.phone,'tel:'+f.phone.replace(/-/g,'')));
 for(const s of [f.hours,f.service,f.description])if(s)box.append(node('p',s));
 const label={15:'入所手続き・料金',19:'社協の窓口案内',22:'仕事内容と利用の流れ',31:'翠荘の事業・所在地',36:'休止の記載（県の一覧）',39:'訪問介護の廃止公告',42:'永平寺教室の連絡先・時間'};
 box.append(node('small','確認日 '+(f.id===39?'2026-12-09':'2026-12-08')),link(label[f.id]||f.name+'の案内',f.url));
 if(f.lat&&!f.status){
  const destination=f.address.replace(/^〒[0-9-]+\s*/,'').replace(/（.*?）/g,'');
  const route=link('経路を調べる','https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(destination));
  route.className='route';
  box.append(route);
 }
 if(pins.has(f.id)){
  const show=node('button','地図で見る');
  show.onclick=()=>{
   el('info').close();
   el('map').scrollIntoView({block:'center'});
   map.setView([f.lat,f.lng],16);
   pins.get(f.id).openPopup();
  };
  box.append(show);
 }
 el('info').showModal();
 el('info').scrollTop=0;
}
function rowHeading(f){
 const tag=node('span',f.category+(f.status?' ／ '+f.status:''));
 tag.prepend(dot(f.category));
 return tag;
}
function fit(){
 if(pins.size)map.fitBounds([...pins.values()].map(m=>m.getLatLng()),{padding:[28,28],maxZoom:15});
}
function render(){
 const words=clean(el('query').value).split(/\s+/);
 const rows=facilities.filter(f=>{
  const text=clean([f.name,f.address,f.service,f.category,f.description].join(' '));
  return (category==='すべて'||f.category===category)&&words.every(w=>text.includes(w));
 });
 for(const b of el('filters').children)b.setAttribute('aria-pressed',b.dataset.name===category);
 el('count').textContent=rows.length+' / '+facilities.length+' 件';
 el('list').replaceChildren(...rows.map(row));
 if(!rows.length){
  const reset=node('button','条件をクリア');
  reset.onclick=()=>{category='すべて';el('query').value='';render()};
  el('list').append(node('p','該当する施設がありません。'),reset);
 }
 if(!map)return;
 for(const m of new Set(pins.values()))m.remove();
 pins.clear();
 const groups=new Map();
 for(const f of rows){
  if(!f.lat)continue;
  const key=[f.lat,f.lng].join(',');
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(f);
 }
 for(const group of groups.values()){
  const f=group[0];
  const icon=L.divIcon({html:dot(f.category,group.length),className:'pin',iconSize:[30,30],iconAnchor:[15,15]});
  const m=L.marker([f.lat,f.lng],{icon,title:group.map(x=>x.name).join('、')}).addTo(map);
  const menu=node('div','');
  menu.append(...group.map(row));
  m.bindPopup(menu,{maxHeight:215});
  group.forEach(item=>pins.set(item.id,m));
 }
 el('fit').disabled=!pins.size;
 fit();
}
for(const name of ['すべて',...Object.keys(styles)]){
 const b=node('button',name);
 if(styles[name])b.prepend(dot(name));
 b.dataset.name=name;
 b.onclick=()=>{category=name;render()};
 el('filters').append(b);
}
el('query').oninput=render;
el('fit').onclick=fit;
render();
function init(){
 map=L.map('map').setView([36.09,136.33],12);
 const notify=text=>el('notice').textContent=text;
 notify('');
 L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',{maxZoom:18,attribution:'<a href="https://maps.gsi.go.jp/">国土地理院</a>'})
 .on('tileerror',()=>notify('背景地図を読み込めない場合は、施設一覧をご利用ください。')).addTo(map);
 locationLayer=L.layerGroup().addTo(map);
 el('locate').disabled=false;
 el('locate').onclick=()=>{
  notify('現在地を取得しています…');
  el('locate').disabled=true;
  map.locate({enableHighAccuracy:true,timeout:15000});
 };
 map.on('locationfound',({latlng,accuracy})=>{
  locationLayer.clearLayers();
  const area=L.circle(latlng,{radius:accuracy,interactive:false}).addTo(locationLayer);
  L.circleMarker(latlng,{radius:8,color:'white',fillColor:'#165ff4',fillOpacity:1}).bindTooltip('現在地').addTo(locationLayer);
  map.fitBounds(area.getBounds(),{maxZoom:16});
  notify('現在地の推定精度は約'+Math.ceil(accuracy)+'mです。');
  el('locate').disabled=false;
 });
 map.on('locationerror',()=>{el('locate').disabled=false;notify('端末の位置情報の利用を許可してから再度お試しください。')});
 render();
}
const css=document.createElement('link');
css.rel='stylesheet';
css.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
document.head.append(css);
const js=document.createElement('script');
js.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
js.onload=init;
js.onerror=()=>{el('map').hidden=true;el('notice').textContent='地図を読み込めません。施設一覧から詳細をご覧ください。'};
document.head.append(js);
