const $ = selector => document.querySelector(selector);
const entries = {
  video: {
    title:'这张量房图我得画 1 个多小时，AI 只听一句话，要多久？',
    en:'Bilibili', category:'journal', bvid:'BV1Mw2JziEFa', poster:'assets/cad-cover.png', alt:'B站视频 量房 CAD 绘图'
  },
  light: {
    title:'光与空间', en:'Studies in Light', category:'work', image:'fold',
    alt:'弧形墙面相接处的一线天光',
    text:`<p>沿着墙走，最先看见的是一道窄窄的光。拐过弯，光铺开了，弧墙的轮廓也跟着变浅。</p>
    <p>这组三幅空间习作，分别看光怎样落在弧墙、门洞和台阶上。弧墙让明暗缓慢过渡，门洞给日光切出笔直的边，石阶则把一道斜影分成了几段。</p>`
  },
  courtyard: {
    title:'庭院里的客厅', en:'Courtyard House', category:'work', image:'courtyard',
    alt:'低矮的沙发和茶几朝向一整面庭院长窗',
    text:`<p>把客厅朝向一棵树，会怎样改变家具的摆放？这套住宅设想从一张坐在沙发上往外看的草图开始。</p>
    <h2>把视线放低</h2><p>站着看，玻璃窗外是完整的树冠。坐下来，眼前更多的是石头、苔藓和树干的下半段。于是把窗边留空，让矮几落在地毯中央。靠窗的单椅稍微转向沙发，聊天时不用背对院子。</p>
    <h2>把书架放在侧墙</h2><p>收纳集中到左侧，深木色的柜体一直延伸到窗边。白天，斜射的光照亮木纹。到了晚上，书架上的小灯亮起，视线就从庭院回到了屋里。</p>`
  },
  model: {
    title:'从平面到模型', en:'Model Making', category:'journal', image:'studio',
    alt:'一座可以揭开屋顶的木质庭院模型',
    text:`<p>画完平面，我总想知道一件事。推开门的那一刻，先看见院子里的树，还是对面那堵墙？为了看看这个差别，先做个可以随手改的模型。</p>
    <h2>先留几面能挪动的墙</h2><p>把平面图按 1∶50 打印出来，铺在硬纸板上。实际三米长的墙，在模型里就是六厘米。沿墙线裁几块卡纸，先用纸胶带临时固定。屋顶单独做，方便随时拿开。</p>
    <h2>站到模型里看</h2><p>把手机倒过来，让镜头尽量贴近模型的地面。分别从入口、走廊和沙发的位置拍一张。只移动一面墙，再从同样的位置拍一次。两组照片排在一起，门洞该往哪边挪就容易判断了。</p>`
  },
  materials: {
    title:'木、石与一抹釉红', en:'Material Studies', category:'journal', image:'materials',
    alt:'胡桃木和洞石样板上放着一块砖红色的釉面砖',
    text:`<p>把样板平铺在桌上，砖红色最先跳出来。把它立起来，挪到窗边，釉面忽然就映出了窗外的天光。选材料时，我想看的正是这点变化。</p>
    <h2>照着将来的位置摆一遍</h2><p>木皮靠墙立起，石材平放，亚麻顺着桌边垂下来。木纹竖着走，织物投下一道软影，洞石表面的小孔变得清楚。这时候再把红色样片放进去，才能看清它和周围材料的关系。</p>
    <h2>只留一小块红</h2><p>我试着用白纸一点点盖住红砖。最后只露出一条窄边，视线刚好停在木头和石头的交接处。把这条红留给壁龛内侧，进门看不见，走近取书才会发现。</p>`
  }
};
const pages = {
  work:['作品','Projects'],
  journal:['笔记','Journal'],
  studies:['空间研究','Studies'],
  homes:['住宅设计','Residential'],
  'works-index':['作品目录','Project Index'],
  films:['视频','Films'],
  articles:['图文','Articles'],
  'notes-index':['笔记目录','Journal Index'],
  about:['工作室','1501 STUDIO']
};
const gallery=[...document.querySelectorAll('#slides img')];
const titles=Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,[e.title,e.en]]));
const index={...titles,...pages};

function label(id,tag='h1'){
  const [title,en]=index[id];
  return `<${tag} class="label">${title}<span lang="en">${en}</span></${tag}>`;
}
const groups={
  studies:['work','空间研究'], homes:['work','住宅设计'],
  films:['journal','视频'], articles:['journal','图文']
};
const types={video:'films',light:'studies',courtyard:'homes',materials:'articles',model:'articles'};
const itemsFor=section=>Object.keys(entries).filter(id=>entries[id].category===section);

function player(e,autoplay=false){
  const params=new URLSearchParams({bvid:e.bvid,poster:autoplay?0:1,autoplay:Number(autoplay),danmaku:0});
  return `<iframe title="${e.title}" src="https://player.bilibili.com/player.html?${params}"
    allowfullscreen allow="autoplay; fullscreen; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}

function film(id,solo=false){
  const e=entries[id];
  const preview=e.poster?`<button class="video-cover" data-film="${id}" aria-label="播放视频，${e.title}">
      <img src="${e.poster}" alt="${e.title}" fetchpriority="high">
      <span><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 2L18 10L4 18Z"/></svg>播放视频</span>
    </button>`:player(e);
  return `<section class="grid listing film"><div>
    ${solo?label(id):`<a href="#${id}">${label(id,'h2')}</a>`}
    <a class="source" href="https://www.bilibili.com/video/${e.bvid}/" target="_blank" rel="noopener noreferrer">在 B 站观看 ↗</a>
    </div>${preview}</section>`;
}

$('#detail').addEventListener('click',event=>{
  const cover=event.target.closest('.video-cover');
  if(!cover) return;
  cover.outerHTML=player(entries[cover.dataset.film],true);
});

function directory(section){
  const rows=itemsFor(section).map((id,n)=>{
    const e=entries[id];
    return `<a href="#${id}" class="line"><span>${String(n+1).padStart(2,'0')}</span><span>${e.title}</span>
      <span>${e.bvid?'Bilibili':e.en}</span><span>${groups[types[id]][1]}</span></a>`;
  });
  return `<section class="directory"><h1>${pages[section][0]}目录</h1>
    <div class="line head"><span>序号</span><span>标题</span><span>索引</span><span>分类</span></div>${rows.join('')}</section>`;
}

function listing(id){
  const e=entries[id];
  if(e.bvid) return film(id);
  if(id==='light') return `<section class="grid listing">
    <a href="#light">${label(id,'h2')}</a>
    <div class="viewer" aria-label="光与空间图集">
      <div class="track" aria-live="polite">${$('#slides').innerHTML}</div>
      <button class="turn" aria-label="上一张"></button>
      <button class="turn" aria-label="下一张"></button>
    </div></section>`;
  return `<a href="#${id}" class="grid listing">${label(id,'h2')}<img src="assets/${e.image}.webp" alt="${e.alt}"></a>`;
}
function content(id){
  if(id==='works-index'||id==='notes-index') return directory(id==='works-index'?'work':'journal');
  if(id==='video') return film(id,true)+'<div class="more"><a href="#notes-index">返回笔记目录</a></div>';
  if(entries[id]){
    const e=entries[id];
    const next={light:'courtyard',courtyard:'model',model:'materials',materials:'light'}[id];
    const photos=id==='light'?gallery:[{src:'assets/'+e.image+'.webp',alt:e.alt}];
    return `<article class="grid"><div class="copy">${label(id)}<div class="prose">${e.text}</div></div>
      <div class="images">${photos.map(img=>`<img src="${img.src}" alt="${img.alt}">`).join('')}</div></article>
      <div class="more"><a href="#${e.category}">← ${pages[e.category][0]}</a><a href="#${next}">${entries[next].title} →</a></div>`;
  }
  if(id!=='about'){
    const ids=groups[id]?itemsFor(groups[id][0]).filter(key=>types[key]===id):itemsFor(id);
    return `<h1 class="sr">${pages[id][0]}</h1>`+ids.map(listing).join('');
  }
  return `<article class="grid"><div class="copy">${label(id)}<div class="prose">
    <p>1501 STUDIO 是我的个人设计工作室。我做室内设计，尤其喜欢琢磨住宅里容易被忽略的小事。比如坐下来看见什么，手边有没有地方放书，傍晚的光会落在哪面墙上。</p>
    <p>我把这些问题画成草图，做成模型，也写成简短的工作笔记。这个网站是我整理它们的地方。</p>
    <a href="#journal">翻阅工作笔记</a></div></div>
    <div class="images"><img src="assets/studio.webp" alt="工作台上的图纸、铅笔与模型"></div></article>`;
}
function toggleMenu(open){
  $('#menu').setAttribute('aria-label',open?'关闭菜单':'打开菜单');
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#nav').classList.toggle('open',open);
}
const dialog=$('dialog');
const query=$('.query input');
function search(){
  const term=query.value.trim().toLowerCase();
  const matches=Object.entries(index).filter(([id,labels])=>
    [...labels,entries[id]?.alt,entries[id]?.text?.replace(/<[^>]*>/g,''),entries[id]?.bvid].join(' ').toLowerCase().includes(term));
  $('#results').innerHTML=matches.map(([id,[title,en]])=>
    `<a href="#${id}">${title}<span>${en}</span></a>`).join('')||'<p>没有找到相关内容。</p>';
}
$('#search').onclick=()=>{
  toggleMenu(false);
  query.value='';
  search();
  dialog.showModal();
  query.focus();
};
query.oninput=search;
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  if(e.target.closest('a')||e.clientY>dialog.getBoundingClientRect().bottom) dialog.close();
};

const front=$('#front');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const narrow=matchMedia('(max-width:730px)');

function setupViewer(root){
  const track=root.querySelector('.track');
  const panes=[...track.children];
  let current=0, motion=null, start=null, swiped=false;
  // Keep the adjacent pictures just outside the viewport, including at the wrap.
  function position(){
    panes.forEach((pane,i)=>{
      const offset=(i-current+panes.length)%panes.length;
      pane.style.transform='translateX('+(offset===panes.length-1?-100:offset*100)+'%)';
      const img=pane.querySelector('img');
      img.classList.toggle('current',i===current);
      img.setAttribute('aria-hidden',String(i!==current));
    });
  }
  function turn(dir){
    if(motion || $('#nav').classList.contains('open')) return;
    function commit(){
      current=(current+dir+panes.length)%panes.length;
      position();
      track.style.transform='';
      motion?.cancel();
      motion=null;
    }
    if(reduced.matches) return commit();
    motion=track.animate([{transform:track.style.transform||'translateX(0)'},{transform:'translateX('+(-dir*100)+'%)'}],
      {duration:500,easing:'cubic-bezier(.445,.05,.55,.95)',fill:'forwards'});
    motion.onfinish=commit;
  }
  position();
  root.querySelectorAll('.turn').forEach((button,i)=>{
    button.onclick=e=>{if(!e.detail||!swiped) turn(i?1:-1)};
    button.onpointerdown=e=>{
      swiped=false;
      if(!e.isPrimary || e.button!==0 || motion || $('#nav').classList.contains('open')) return;
      start={x:e.clientX,y:e.clientY};
      button.setPointerCapture(e.pointerId);
    };
    button.onpointermove=e=>{
      if(!start || !e.isPrimary || e.pointerType==='mouse') return;
      const dx=e.clientX-start.x;
      if(!reduced.matches && Math.abs(dx)>10 && Math.abs(dx)>Math.abs(e.clientY-start.y)){
        track.style.transform='translateX('+dx+'px)';
      }
    };
    button.onpointerup=e=>{
      if(!start||!e.isPrimary) return;
      const dx=e.clientX-start.x,dy=e.clientY-start.y;
      start=null;
      swiped=Math.max(Math.abs(dx),Math.abs(dy))>14;
      if(Math.abs(dx)>35 && Math.abs(dx)>Math.abs(dy)) turn(dx<0?1:-1);
      else track.style.transform='';
    };
    button.onpointercancel=()=>{start=null;track.style.transform=''};
  });
  return turn;
}
const flip=setupViewer(front);
function pause(value){
  $('#slides').classList.toggle('paused',value);
  $('#motion').setAttribute('aria-label',value?'继续画面移动':'暂停画面移动');
  $('#motion path').setAttribute('d',value?'M5 2L15 9L5 16Z':'M6 1V17M12 1V17');
}
pause(reduced.matches);
reduced.onchange=()=>pause(reduced.matches);
$('#motion').onclick=()=>pause(!$('#slides').classList.contains('paused'));
front.onpointermove=e=>front.classList.toggle('near',e.clientY>front.clientHeight*.83);
front.onpointerleave=()=>front.classList.remove('near');
let flipProject;
document.addEventListener('keydown',e=>{
  if(dialog.open) return;
  if(e.key==='Escape') toggleMenu(false);
  if($('#nav').classList.contains('open')||e.altKey||e.ctrlKey||e.metaKey) return;
  const turn=front.hidden?flipProject:flip;
  if(e.key==='ArrowRight') turn?.(1);
  if(e.key==='ArrowLeft') turn?.(-1);
});
function route(){
  const hash=location.hash.slice(1);
  return Object.hasOwn(index,hash)?hash:'home';
}
function updateChoices(){
  const id=route();
  const section=entries[id]?.category || groups[id]?.[0] ||
    ({'notes-index':'journal','works-index':'work'})[id] || id;
  for(const menu of document.querySelectorAll('.choices')){
    const parent=$('nav [aria-controls="'+menu.id+'"]');
    const active=parent.hash==='#'+section;
    parent.setAttribute('aria-expanded',String(active));
    if(narrow.matches) $('#categories').append(menu);
    else parent.after(menu);
    menu.classList.toggle('reveal',active && menu.hidden);
    menu.hidden=!active;
  }
  for(const a of document.querySelectorAll('nav a,#categories a')){
    if(a.hash==='#'+id) a.setAttribute('aria-current','page');
    else if(a.hash==='#'+types[id]) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
narrow.onchange=()=>{toggleMenu(false);updateChoices()};
function render(){
  const id=route();
  toggleMenu(false);
  if(dialog.open) dialog.close();
  updateChoices();
  document.body.classList.toggle('cover',id==='home');
  front.hidden=id!=='home';
  $('#detail').hidden=id==='home';
  document.title=id==='home'?'1501 STUDIO':index[id][0]+' · 1501 STUDIO';
  $('#detail').innerHTML=id==='home'?'':content(id);
  const project=$('#detail .viewer');
  flipProject=project?setupViewer(project):null;
  window.scrollTo(0,0);
}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu')) toggleMenu(false);
  if(e.target.closest('a')?.hash===location.hash) window.scrollTo(0,0);
});
window.addEventListener('hashchange',render);
render();
