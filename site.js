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
let current=-1, noteIndex=-1, prev='', toast,focusTarget;
function mark(title){document.title=title?title+' · '+baseTitle:baseTitle}
async function copy(url,button){
 try{await navigator.clipboard.writeText(url)}catch{prompt('复制这条链接',url);return}
 if(button){button.textContent='链接已复制';setTimeout(()=>button.textContent='复制链接',1800);return}
 clearTimeout(toast);$('feedback').textContent='链接已复制';$('feedback').className='on';
 toast=setTimeout(()=>$('feedback').className='',2000)
}
$('share').onclick=()=>copy(location.href.split('#')[0]);
$('share').setAttribute('aria-label','复制首页链接');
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
function read(i){
 const note=notes[i];noteIndex=i;mark(note.title);
 $('tag').textContent='手记 '+digits(i+1)+' / '+note.tag;
 $('story').innerHTML='<h2 id="storytitle">'+escapeText(note.title)+'</h2>'+note.paragraphs.map(p=>'<p>'+escapeText(p)+'</p>').join('');
 $('next').textContent='下一篇 · '+notes[(i+1)%notes.length].title+' →';
 if(!reader.open)reader.showModal();reader.scrollTop=0;$('close').focus({preventScroll:true});
}
function openNote(i,el){
 prev=location.hash;focusTarget=el;
 history.pushState({story:true},'','#note-'+notes[i].id);read(i);
}
notes.forEach((n,i)=>{
 const a=document.createElement('a');a.href='#note-'+n.id;a.className='row';
 a.innerHTML='<b>'+escapeText(n.tag)+'</b><div><h3>'+escapeText(n.title)+'</h3><p>'+escapeText(n.intro)+'</p></div>'+icon('open');
 a.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();openNote(i,a)};$('list').append(a)
});
$('random').onclick=()=>openNote(Math.floor(Math.random()*notes.length),$('random'));
$('next').onclick=()=>{const i=(noteIndex+1)%notes.length;history.replaceState(history.state,'','#note-'+notes[i].id);read(i)};
function dismiss(){
 if(history.state?.story){history.back();return}
 history.replaceState(null,'',prev||'#notes');route(true)
}
$('close').onclick=dismiss;
reader.oncancel=e=>{e.preventDefault();dismiss()};
reader.onclick=e=>{if(e.target===reader){const r=reader.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}};
function route(initial=false){
 const id=location.hash.slice(1), i=scenes.findIndex(s=>'scene-'+s.id===id), j=notes.findIndex(n=>'note-'+n.id===id);
 if(j>=0){read(j);return}
 const had=reader.open;
 if(had){reader.close();focusTarget?.focus({preventScroll:true})}
 mark(i>=0?scenes[i].name:'');
 if(i>=0){select(i);if(initial||!had)$('guide').scrollIntoView({behavior:'instant'})}
 else if(initial&&['notes','guide'].includes(id))$(id).scrollIntoView({behavior:'instant'})
}
select(0);route(true);window.addEventListener('hashchange',()=>route());
