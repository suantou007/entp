'use strict';
const $=s=>document.getElementById(s);
const symbols={
 spark:'M12 2Q12 11 3 12Q12 13 12 22Q13 13 21 12Q13 11 12 2ZM20 2v5m-2.5-2.5h5M4 17v4m-2-2h4',
 layers:'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
 chat:'M13 15H8l-5 4 1-5a5 5 0 0 1-2-4V8a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5ZM9 16a4 4 0 0 0 4 3h4l4 3-1-4q4-4 0-8',
 heart:'M12 21 4 13C-3 6 7-1 12 6 17-1 27 6 20 13Z',
 plane:'M22 2 3 10l8 3 3 8 8-19ZM11 13 22 2',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
 link:'M9 14 15 8M10 6l2-2a5 5 0 0 1 7 7l-3 3m-2 4-2 2a5 5 0 0 1-7-7l3-3',
 open:'M5 19 19 5M5 5h14v14',left:'M21 12H3m7-7-7 7 7 7',right:'M3 12h18m-7-7 7 7-7 7'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+symbols[k]+'"/></svg>';
const digits=i=>String(i).padStart(2,'0');
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const baseTitle=document.title, reader=$('reader'), tabs=$('tabs');
let current=-1, toast;
function mark(title){document.title=title?title+' · '+baseTitle:baseTitle}
async function copy(url,button){
 try{await navigator.clipboard.writeText(url)}catch{prompt('复制这条链接',url);return}
 if(button){button.textContent='链接已复制';setTimeout(()=>button.textContent='复制链接',1800);return}
 clearTimeout(toast);$('feedback').textContent='链接已复制';$('feedback').className='on';
 toast=setTimeout(()=>$('feedback').className='',2000)
}
$('share').onclick=()=>copy(location.href);
$('share').setAttribute('aria-label','复制当前页链接');
$('copyNote').onclick=()=>copy(location.href,$('copyNote'));
const sceneUrl=i=>'#scene-'+scenes[i].id;
function select(i,manual=false){
 const s=scenes[i],n=scenes.length;
 if(manual){history.replaceState(null,'',sceneUrl(i));mark(s.name)}
 if(current===i)return;
 current=i;
 [...tabs.children].forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});
 const page=$('page'),a=(i+n-1)%n,b=(i+1)%n;
 page.setAttribute('aria-labelledby','tab-'+s.id);
 page.innerHTML='<div class="topline"><span>SCENE '+digits(i+1)+' / '+digits(n)+'</span><button class="clip" id="link">'+icon('link')+'分享这一页</button></div><h3>'+escapeText(s.title)+'</h3><p>'+escapeText(s.body)+'</p><p>'+escapeText(s.story)+'</p><div class="tip"><b>可以试试</b><span>'+escapeText(s.tip)+'</span></div><div class="traverse"><button class="turn" id="before">'+icon('left')+scenes[a].name+'</button><button class="turn" id="after">'+scenes[b].name+icon('right')+'</button></div>';
 $('link').onclick=()=>copy(location.href.split('#')[0]+sceneUrl(i));
 const step=k=>{select(k,true);page.focus({preventScroll:true});if(page.getBoundingClientRect().top<0)page.scrollIntoView()};
 $('before').onclick=()=>step(a);$('after').onclick=()=>step(b);
}
scenes.forEach((s,i)=>{
 const t=document.createElement('button');t.id='tab-'+s.id;t.setAttribute('role','tab');t.setAttribute('aria-controls','page');t.innerHTML=icon(s.icon)+escapeText(s.name);
 t.onclick=()=>select(i,true);tabs.append(t);
});
tabs.onkeydown=e=>{
 const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1,Home:-current,End:scenes.length-1-current}[e.key];
 if(k===undefined)return;e.preventDefault();select((current+k+scenes.length)%scenes.length,true);tabs.children[current].focus()
};

const byId=new Map(topics.map(t=>[t.id,t]));
const documentsByDate=[...notes].sort((a,b)=>b.date.localeCompare(a.date));
const groups=topics.map(t=>({...t,docs:documentsByDate.filter(d=>d.topic===t.id)}));
const dateText=s=>s.replaceAll('-','.');
const x=escapeText;
const fileIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h9l5 5v13H5zM14 3v6h5M9 13h6m-6 4h4"/></svg>';
const paper=d=>'#note-'+d.id;
const search=$('search'),stage=$('stage'),sort=$('sort');
$('stats').innerHTML='<span><strong>'+groups.length+'</strong> 项课题</span><a href="#notes"><strong>'+notes.length+'</strong> 篇文档</a><span>最新记录 <time>'+dateText(documentsByDate[0].date)+'</time></span>';
stage.add(new Option('全部进展',''));
for(const label of new Set(topics.map(t=>t.stage)))stage.add(new Option(label+' · '+topics.filter(t=>t.stage===label).length+' 项',label));
function badge(t){
 return '<span class="status '+({筹备中:'planned',已复盘:'done',待验证:'testing'}[t.stage]||'')+'">'+x(t.stage)+'</span>';
}
function folder(t){
 return '<span class="folder '+t.color+'" aria-hidden="true"><svg viewBox="0 0 56 48"><path fill="var(--tab)" d="M3 39V9q0-4 4-4h14l5 6h21q4 0 4 4v24Z"/><path d="M8 11h32v26H8z" fill="#fffefb" transform="rotate(-7 24 24)"/><path fill="var(--face)" d="M3 16h49q2 0 1 4l-3 20q-.5 3-4 3H8q-3 0-3-3Z"/></svg>'+icon(t.icon)+'</span>';
}
function topicRow(t){
 return '<article class="topic">'+folder(t)+'<div class="about"><h3>'+x(t.title)+'</h3><p>'+x(t.work)+'</p></div><div class="progress">'+badge(t)+'<time datetime="'+t.docs[0].date+'">'+dateText(t.docs[0].date)+'</time></div><div class="files">'+t.docs.map(d=>'<a href="'+paper(d)+'">'+fileIcon+'<span>'+x(d.title)+'</span>'+icon('open')+'</a>').join('')+'</div></article>';
}
function docRow(d){
 return '<a class="entry" href="'+paper(d)+'"><time>'+dateText(d.date)+'</time><b>'+x(d.tag)+'</b><div><h3>'+x(d.title)+'</h3><p>'+x(d.intro)+'</p></div>'+icon('open')+'</a>';
}
let allDocs=false;
function render(){
 const query=search.value.trim().toLowerCase(), dir=sort.value==='asc'?1:-1;
 const matches=groups.filter(t=>!stage.value||stage.value===t.stage).map(t=>{
  const hit=[t.title,t.work].join(' ').toLowerCase().includes(query);
  return {...t,docs:t.docs.filter(d=>hit||[d.title,d.tag,d.date,d.intro,...d.paragraphs].join(' ').toLowerCase().includes(query))};
 }).filter(t=>t.docs.length);
 const ordered=(a,b)=>dir*a.date.localeCompare(b.date);
 matches.sort((a,b)=>ordered(a.docs[0],b.docs[0]));
 const docs=matches.flatMap(t=>t.docs).sort(ordered);
 $('result').innerHTML=(query||stage.value)?'找到 '+matches.length+' 项课题，'+docs.length+' 篇文档 <button id="reset">清除筛选</button>':'';
 if($('reset'))$('reset').onclick=()=>{search.value='';stage.value='';render();search.focus()};
 const labels=allDocs?['记录日期','类型','文档标题']:['研究课题与做过的事','进展 / 最近记录','公开文档 · 点击阅读'];
 $('list').innerHTML=docs.length?'<div class="labels '+(allDocs?'byDate':'')+'">'+labels.map(a=>'<span>'+a+'</span>').join('')+'</div>'+
 (allDocs?docs.map(docRow):matches.map(topicRow)).join(''):'<p class="empty">没找到对应的记录。试试「八卦」或「问卷」。</p>';
}
search.oninput=stage.onchange=sort.onchange=render;
function read(d){
 const group=byId.get(d.topic);
 mark(d.title);
 $('back').href=allDocs?'#notes':'#top';
 $('back').textContent=allDocs?'← 全部文档':'← 课题目录';
 $('story').innerHTML='<div class="byline">'+x(group.title)+'</div><h1 id="storytitle" tabindex="-1">'+x(d.title)+'</h1><div class="meta">'+x(d.tag)+'　·　原记录 <time>'+dateText(d.date)+'</time></div>'+
 d.paragraphs.map(p=>p.startsWith('## ')?'<h2>'+x(p.slice(3))+'</h2>':'<p>'+x(p)+'</p>').join('');
 const siblings=documentsByDate.filter(n=>n.topic===d.topic&&d.id!==n.id);
 $('related').innerHTML='<h2>'+(siblings.length?'同一课题下的文档':'继续阅读')+'</h2>'+
 (siblings.length?siblings:documentsByDate.filter(n=>n.id!==d.id).slice(0,2)).map(n=>'<a href="'+paper(n)+'">'+x(n.title)+icon('right')+'</a>').join('')+'<a class="all" href="#notes">查看全部文档 '+icon('right')+'</a>';
 $('save').onclick=()=>{
  const md=['# '+d.title,group.title+' · '+d.tag+' · 原记录 '+d.date,...d.paragraphs].join('\n\n');
  const a=document.createElement('a');a.download=d.date+'-'+d.title+'.md';
  a.href=URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
 };
}
let oldView=null;
const positions={};
if('scrollRestoration' in history)history.scrollRestoration='manual';
function route(){
 const hash=location.hash;
 const d=notes.find(n=>hash===paper(n));
 const scene=scenes.findIndex(s=>hash==='#scene-'+s.id);
 const guide=hash==='#guide'||scene>=0;
 const view=d?'doc':guide?'guide':hash==='#notes'?'notes':'home';
 if(oldView)positions[oldView]=scrollY;
 reader.hidden=!d;
 $('guide').hidden=!guide;
 $('library').hidden=!!d||guide;
 $('home').hidden=view!=='home';
 if(!d&&!guide)allDocs=view==='notes';
 const active=guide?'#guide':d||allDocs?'#notes':'#top';
 document.querySelectorAll('nav a').forEach(a=>a.hash===active?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 if(d)read(d);
 else if(guide){select(scene<0?0:scene);mark(scene<0?'相处指南':scenes[scene].name)}
 else{
  $('listTitle').textContent=allDocs?'全部文档':'课题目录';
  mark(allDocs?'全部文档':'');render();
 }
 window.scrollTo({top:oldView==='doc'&&!d?positions[view]||0:0,behavior:'instant'});
 if(d)$('storytitle').focus({preventScroll:true});
 oldView=view;
}
$('up').onclick=e=>{e.preventDefault();window.scrollTo(0,0)};
window.addEventListener('hashchange',route);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!reader.hidden)location.hash=$('back').hash});
route();
