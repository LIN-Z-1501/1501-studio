const $ = selector => document.querySelector(selector);
const entries = {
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
    <h2>站到模型里看</h2><p>把手机倒过来，让镜头尽量贴近模型的地面。分别从入口、走廊和沙发的位置拍一张。只移动一面墙，再从同样的位置拍一次。两组照片排在一起，门洞该往哪边挪就容易判断了。</p>
    <p><a href="#tools">打开模型比例换算工具 →</a></p>`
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
  tools:['绘图工具','Drawing Tools'],
  about:['工作室','1501 STUDIO']
};
const gallery=[...document.querySelectorAll('#slides img')];
const titles=Object.fromEntries(Object.entries(entries).map(([id,e])=>[id,[e.title,e.en]]));
const index={...titles,...pages};

function label(id,tag='h1'){
  const [title,en]=index[id];
  return `<${tag} class="label">${title}<span lang="en">${en}</span></${tag}>`;
}
function listing(id){
  const e=entries[id];
  return `<a href="#${id}" class="grid listing">${label(id,'h2')}<img src="assets/${e.image}.webp" alt="${e.alt}"></a>`;
}
function content(id){
  if(entries[id]){
    const e=entries[id];
    const next={light:'courtyard',courtyard:'model',model:'materials',materials:'light'}[id];
    const photos=id==='light'?gallery:[{src:'assets/'+e.image+'.webp',alt:e.alt}];
    return `<article class="grid"><div class="copy">${label(id)}<div class="prose">${e.text}</div></div>
      <div class="images">${photos.map(img=>`<img src="${img.src}" alt="${img.alt}">`).join('')}</div></article>
      <div class="more"><a href="#${e.category}">← ${pages[e.category][0]}</a><a href="#${next}">${entries[next].title} →</a></div>`;
  }
  if(id==='work'||id==='journal'){
    const ids=id==='work'?['light','courtyard']:['materials','model'];
    return `<h1 class="sr">${pages[id][0]}</h1>`+ids.map(listing).join('')+
      (id==='journal'?'<a class="tool" href="#tools">绘图工具 · 比例换算</a>':'');
  }
  if(id==='tools') return `<div class="grid">${label(id)}<section class="prose">
    <h2>模型比例换算</h2><p>输入实际长度，按选定的比例换算出图纸或模型上的长度。</p>
    <label>实际长度（毫米）<input id="length" type="number" min="0" step="any" value="3000" inputmode="decimal"></label>
    <label>比例尺<select id="scale">${[5,10,20,25,30,50,75,100,150,200,500].map(n=>`<option value="${n}" ${n===50?'selected':''}>1 ∶ ${n}</option>`).join('')}</select></label>
    <output for="length scale" aria-live="polite"></output><p><a href="#model">阅读《从平面到模型》 →</a></p></section></div>`;
  return `<article class="grid"><div class="copy">${label(id)}<div class="prose">
    <p>1501 STUDIO 是我的个人设计工作室。我做室内设计，尤其喜欢琢磨住宅里容易被忽略的小事。比如坐下来看见什么，手边有没有地方放书，傍晚的光会落在哪面墙上。</p>
    <p>我把这些问题画成草图，做成模型，也写成简短的工作笔记。这个网站是我整理它们的地方。</p>
    <a href="#journal">翻阅工作笔记</a></div></div>
    <div class="images"><img src="assets/studio.webp" alt="工作台上的图纸、铅笔与模型"></div></article>`;
}
function calculate(){
  const value=$('#length').valueAsNumber;
  const result=value/Number($('#scale').value);
  $('output').textContent=Number.isFinite(result)&&result>=0
    ? '图上长度约为 '+Number(result.toPrecision(10))+' 毫米'
    : '请输入有效的非负长度。';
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
    [...labels,entries[id]?.alt,entries[id]?.text?.replace(/<[^>]*>/g,''),id==='tools'?'比例换算':''].join(' ').toLowerCase().includes(term));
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
let current=0;
function turn(direction){
  current=(current+direction+gallery.length)%gallery.length;
  gallery.forEach((image,i)=>{
    image.classList.toggle('current',current===i);
    image.setAttribute('aria-hidden',String(current!==i));
  });
}
let start=null;
let swiped=false;
front.onpointerdown=e=>{
  swiped=false;
  if(e.isPrimary) start=[e.clientX,e.clientY];
};
front.onpointercancel=()=>start=null;
front.onpointerup=e=>{
  if(!start||!e.isPrimary) return;
  const dx=e.clientX-start[0],dy=e.clientY-start[1];
  start=null;
  if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)){
    swiped=true;
    turn(dx<0?1:-1);
  }
};
document.querySelectorAll('.turn').forEach((b,i)=>{
  b.onclick=e=>{if((!e.detail||!swiped)&&!$('#nav').classList.contains('open')) turn(i?1:-1)};
});
document.addEventListener('keydown',e=>{
  if(dialog.open) return;
  if(e.key==='Escape') toggleMenu(false);
  if(front.hidden||$('#nav').classList.contains('open')||e.altKey||e.ctrlKey||e.metaKey) return;
  if(e.key==='ArrowRight') turn(1);
  if(e.key==='ArrowLeft') turn(-1);
});
function render(){
  const hash=location.hash.slice(1);
  const id=Object.hasOwn(index,hash)?hash:'home';
  const section=entries[id]?.category || (id==='tools'?'journal':id);
  toggleMenu(false);
  if(dialog.open) dialog.close();
  for(const a of document.querySelectorAll('nav a')){
    if(a.hash==='#'+section) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  }
  document.body.classList.toggle('cover',id==='home');
  front.hidden=id!=='home';
  $('#detail').hidden=id==='home';
  document.title=id==='home'?'1501 STUDIO':index[id][0]+' · 1501 STUDIO';
  $('#detail').innerHTML=id==='home'?'':content(id);
  if(id==='tools'){
    $('#length').oninput=calculate;
    $('#scale').onchange=calculate;
    calculate();
  }
  window.scrollTo(0,0);
}
$('#menu').onclick=()=>toggleMenu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu')) toggleMenu(false);
  if(e.target.closest('a')?.hash===location.hash) window.scrollTo(0,0);
});
window.addEventListener('hashchange',render);
render();
