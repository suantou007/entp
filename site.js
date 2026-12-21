'use strict';
const $=s=>document.getElementById(s);
const symbols={
 spark:'M12 2Q12 11 3 12Q12 13 12 22Q13 13 21 12Q13 11 12 2ZM20 2v5m-2.5-2.5h5M4 17v4m-2-2h4',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 chat:'M13 15H8l-5 4 1-5a5 5 0 0 1-2-4V8a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5ZM9 16a4 4 0 0 0 4 3h4l4 3-1-4q4-4 0-8',
 heart:'M12 21 4 13C-3 6 7-1 12 6 17-1 27 6 20 13Z',
 plane:'M22 2 3 10l8 3 3 8 8-19ZM11 13 22 2',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
 lock:'M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
 open:'M5 19 19 5M5 5h14v14'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[k]+'"/></svg>';
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function folder(t){
 return '<span class="folder '+t.color+'" aria-hidden="true"><svg viewBox="0 0 56 48"><path fill="var(--tab)" d="M3 39V9q0-4 4-4h14l5 6h21q4 0 4 4v24Z"/><path d="M8 11h32v26H8z" fill="#fffefb" transform="rotate(-7 24 24)"/><path fill="var(--face)" d="M3 16h49q2 0 1 4l-3 20q-.5 3-4 3H8q-3 0-3-3Z"/></svg>'+icon(t.icon)+'</span>';
}
const baseTitle=document.title;
const search=$('search'), access=$('access'), sort=$('sort');
const topicName=new Map(topics.map(t=>[t.id,t.title]));
const originals=new Map(notes.map(d=>[d.id,d]));
const countOpen=notes.filter(d=>d.block).length;
const x=escapeText;
let view='catalog',catalogOrder='catalog',toast;
$('stats').innerHTML='<span><strong>'+topics.length+'</strong> 项课题</span><span><strong>'+countOpen+'</strong> 个飞书章节</span><span><strong>'+(notes.length-countOpen)+'</strong> 份私有文档</span>';
function target(d){
 if(d.block)return wiki+'#'+d.block;
 const heading=(d.section||'').toLowerCase().replace(/[^\p{L}\p{N}_ -]/gu,'').replaceAll(' ','-');
 return repo+encodeURIComponent(d.file)+(heading?'#'+encodeURIComponent(heading):'');
}
function row(d){
 const pub=Boolean(d.block);
 const kind=pub?'飞书':'GitHub';
 const label=pub?'公开可读':'需仓库权限';
 const section=d.section?'<small>'+x(d.section)+'</small>':'';
 const prefix=view==='guide'?d.scene:view==='timeline'?topicName.get(d.topic):'';
 const title='<span class="title">'+(prefix?'<b>'+x(prefix)+'</b>':'')+'<span>'+x(d.title)+'</span>'+section+'</span>';
 return '<a class="source '+(pub?'public':'private')+'" href="'+target(d)+'" target="_blank" rel="noopener noreferrer">'+
  title+'<time datetime="'+d.date+'">'+d.date.replaceAll('-','.')+'</time>'+
  '<span class="where">'+(pub?icon('book'):icon('lock'))+kind+' · '+label+'</span>'+icon('open')+'</a>';
}
function topicRow(t,docs){
 return '<section class="topic" aria-labelledby="label-'+t.id+'"><div class="topicHead">'+folder(t)+
 '<h3 id="label-'+t.id+'">'+x(t.title)+'</h3><span>'+docs.length+' 条</span></div>'+
 '<div class="files">'+docs.map(row).join('')+'</div></section>';
}
function render(){
 const query=search.value.trim().toLowerCase();
 const pool=view==='guide'?scenes.map(s=>({...originals.get(s.doc),...s,scene:s.name})):notes;
 const docs=pool.filter(d=>(!access.value||(d.block?'open':'private')===access.value)&&
  [d.title,d.date,d.section,d.scene,topicName.get(d.topic),d.block?'飞书 About me｜sc叨叨叨':'GitHub']
  .join(' ').toLowerCase().includes(query));
 const byDate=(a,b)=>(sort.value==='asc'?1:-1)*a.date.localeCompare(b.date);
 if(sort.value!=='catalog')docs.sort(byDate);
 const groups=topics.map(t=>({topic:t,items:docs.filter(d=>d.topic===t.id)})).filter(g=>g.items.length);
 if(sort.value!=='catalog')groups.sort((a,b)=>byDate(a.items[0],b.items[0]));
 $('result').innerHTML=query||access.value?'找到 '+docs.length+' 条记录 <button id="reset">清除筛选</button>':'';
 if($('reset'))$('reset').onclick=()=>{search.value='';access.value='';render();search.focus()};
 $('list').innerHTML=docs.length?(view==='catalog'?groups.map(g=>topicRow(g.topic,g.items)).join(''):docs.map(row).join('')):'<p class="empty">没有匹配的原文</p>';
}
function route(){
 const hash=location.hash;
 const scene=scenes.find(s=>'#scene-'+s.id===hash);
 view=hash==='#notes'?'timeline':hash==='#guide'||scene?'guide':'catalog';
 const active={catalog:'#top',timeline:'#notes',guide:'#guide'}[view];
 document.querySelectorAll('nav a').forEach(a=>a.hash===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 $('home').hidden=view!=='catalog';
 $('listTitle').textContent={catalog:'课题目录',timeline:'时间线',guide:'场景索引'}[view];
 document.title=view==='catalog'?baseTitle:$('listTitle').textContent+' · '+baseTitle;
 sort.options[0].disabled=view==='timeline';
 sort.value=view==='timeline'?'desc':catalogOrder;
 search.value='';access.value='';render();
 window.scrollTo({top:0,behavior:'instant'});
 // 旧分享链接只定位到原件入口，访客自行决定是否离站。
 const legacy=scene?scenes.indexOf(scene):notes.findIndex(n=>n.id===(hash==='#note-next'?'interview':hash.slice(6)));
 if(scene||hash.startsWith('#note-')){
  const item=scene?document.querySelectorAll('.source')[legacy]:legacy>=0?[...document.querySelectorAll('.source')].find(a=>a.getAttribute('href')===target(notes[legacy])):null;
  if(item){item.focus({preventScroll:true});item.scrollIntoView({block:'center',behavior:'instant'})}
 }
}
$('share').onclick=async()=>{
 try{await navigator.clipboard.writeText(location.href)}catch{prompt('复制页面链接',location.href);return}
 clearTimeout(toast);$('feedback').textContent='链接已复制';$('feedback').className='on';
 toast=setTimeout(()=>$('feedback').className='',1800);
};
$('up').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
search.oninput=access.onchange=render;
sort.onchange=()=>{if(view!=='timeline')catalogOrder=sort.value;render()};
window.addEventListener('hashchange',route);
route();
