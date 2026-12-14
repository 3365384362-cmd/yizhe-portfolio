const $=s=>document.querySelector(s);
const menu=$('#menu'),links=$('#links'),dialog=$('dialog'),content=$('#content');
function toggle(on){links.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on))}
menu.onclick=()=>toggle(!links.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
function size(canvas){
 const w=canvas.clientWidth,h=canvas.clientHeight,k=Math.min(devicePixelRatio||1,2);
 canvas.width=w*k;canvas.height=h*k;
 const ctx=canvas.getContext('2d');ctx.scale(k,k);return [ctx,w,h]
}
function silk(){
 const [c,w,h]=size($('#silk')),m=w<700;
 const colors=['#0070ed','#0086ff','#41c6ff','#2a73fb','#4a48f7','#8050fc','#bb68f3','#f592da'];
 const g=c.createLinearGradient(0,0,w,0);
 colors.forEach((v,i)=>g.addColorStop(i/7,v));
 function ribbon(a,b,d,e,alpha,width,n,ink=g){
  c.strokeStyle=ink;c.lineWidth=width;
  for(let i=0;i<n;i++){
   const t=i/n,q=Math.cos(t*Math.PI)*.5+.5;
   c.globalAlpha=alpha*(.44+.56*Math.pow(Math.cos(t*3.14159*3),2));
   c.beginPath();
   for(let j=0;j<=230;j++){
    let u=j/230,x=(m?u*.86+.08:u);
    let y=.53+a*Math.sin(x*6.28*b+d+.85*t)+.052*Math.cos(11*x+t*4)+e*(q-.5)*Math.sin(7*x+d+.5);
    c.lineTo(u*w,y*h)
   }c.stroke()
  }
 }
 ribbon(.205,1.27,-2.6,.42,.12,.7,105);
 ribbon(.17,1.18,-2.35,.34,.26,1,180);
 ribbon(.198,1.17,-2.36,.3,.32,.7,165,'#ffffff');
 ribbon(.16,1.18,-2.15,.34,.29,.85,165);
 ribbon(.175,1.15,-2.11,.26,.2,.78,100,'#fff');
 ribbon(.175,1.17,-2.16,.19,.29,.88,115);
 ribbon(.23,1.08,-2.1,.38,.17,.7,75);
 c.globalAlpha=1;
 const fade=c.createLinearGradient(0,h*.67,0,h);fade.addColorStop(0,'#fff0');fade.addColorStop(1,'white');c.fillStyle=fade;c.fillRect(0,0,w,h)
}
function mesh(){
 const [c,w,h]=size($('#mesh')),r=Math.min(w,h)*.395;
 c.translate(w*.5,h*.505);c.rotate(-.45);
 c.globalCompositeOperation='lighter';
 function point(i,j){
 const a=i/68*Math.PI*2,b=j/46*Math.PI*2+1.6*a,R=r*(.76+.26*Math.cos(b)),X=R*Math.cos(a),Y=R*Math.sin(a),Z=r*.31*Math.sin(b);
 return [X,Y*.62+Z*.8,.5+.48*Math.sin(a+b*.08)]}
 for(let i=0;i<68;i++)for(let j=0;j<46;j++){
 const [x,y,z]=point(i,j);
 c.strokeStyle='rgba(64,157,255,'+(.08+z*.23)+')';c.lineWidth=.65;
 c.beginPath();c.moveTo(...point(i,j+1));c.lineTo(x,y);if(i<67)c.lineTo(...point(i+1,j));c.stroke();
 c.fillStyle=j%9===0?'#a188fe':'#55ccff';c.globalAlpha=.36+z*.63;
 c.beginPath();c.arc(x,y,.35+z*.76,0,7);c.fill();c.globalAlpha=1
 }
}
silk();mesh();let timer;
window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{silk();mesh()},140)});
const study='<small>小绩　·　交互示例</small><h2 id="title">今晚想学点什么？</h2>';
function planner(){
 content.innerHTML=study+'<form><label>复习主题<input required maxlength="30" value="微积分 · 导数" name="topic"></label><label>可用时间<select name="time"><option>20 分钟</option><option selected>40 分钟</option><option>60 分钟</option></select></label><small>使用本地示例规则演示，不会上传你的输入。</small><br><button class="pill">生成计划</button></form>';
 const form=content.querySelector('form');
 form.onsubmit=e=>{
 e.preventDefault();const title=form.topic.value.trim(),t=parseInt(form.time.value);
 if(!title){form.topic.focus();return}
 content.innerHTML='<small>小绩　·　计划草稿</small><h2 id="title"></h2><p>可在确认前修改任务内容。</p><form></form>';
 $('#title').textContent=title+' · '+t+' 分钟';
 const next=content.querySelector('form');
 const steps=['回顾「'+title+'」的核心概念','完成 '+Math.max(1,t/10-1)+' 道相关练习','整理错题与待复习的知识点'];
 const mins=[5,t-t/4-5,t/4];
 steps.forEach((step,i)=>{const l=document.createElement('label');l.textContent=mins[i]+' 分钟';const f=document.createElement('input');f.value=step;f.required=true;f.maxLength=65;l.append(f);next.append(l)});
 next.insertAdjacentHTML('beforeend','<button class="pill">确认计划</button>　<button class="more" type="button" id="back">重新选择</button>');$('#back').onclick=planner;
 next.onsubmit=ev=>{ev.preventDefault();const tasks=[...next.querySelectorAll('input')].map(el=>el.value);
 content.innerHTML='<small>小绩　·　示例计划</small><h2 id="title">今日任务</h2><progress max="3" value="0"></progress><ul style="list-style:none;padding:0"></ul><p role="status">勾选任务，记录学习进度。</p><button class="pill">重新体验</button>';
 tasks.forEach((v,i)=>{const li=document.createElement('li');li.innerHTML='<label><input type="checkbox"></label>';li.firstChild.append(v+' · '+mins[i]+' 分钟');$('dialog ul').append(li)});
 $('dialog ul').onchange=()=>{let count=document.querySelectorAll('dialog :checked').length;$('progress').value=count;$('dialog [role=status]').textContent=count===3?'今天的计划完成了。':'已完成 '+count+' / 3 项任务'};$('dialog .pill').onclick=planner
 }
 }
}
function compute(){
 content.innerHTML='<small>Campus Edge Fabric　·　分配模拟</small><h2 id="title">把一批图片交给多台设备</h2><p>模拟同等速度的工作站从共享队列领取任务，观察每台设备的工作量。</p><label>批量图片数<select id="batch"><option>24</option><option>64</option><option>100</option></select></label><label>在线工作站<select id="nodes"><option>2</option><option selected>3</option><option>4</option><option>5</option></select></label><div id="result" aria-live="polite"></div>';
 const calc=()=>{const n=+$('#nodes').value,b=+$('#batch').value;$('#result').innerHTML=Array.from({length:n},(_,i)=>{let k=Math.floor(b/n)+(i<b%n);return '<p>工作站 '+(i+1)+' · '+k+' 张<progress max="'+b+'" value="'+k+'"></progress></p>'}).join('')+'<small>已分配 '+b+' 张图片。示例仅展示任务分配，不代表实测性能。</small>'};
 $('#nodes').onchange=$('#batch').onchange=calc;calc()
}
function decisions(){content.innerHTML='<small>小绩 · 产品设计笔记</small><h2 id="title">先有一项任务，再填课表</h2><h3>第一次打开</h3><p>学生可能只想知道今晚该做什么。我把课表录入放到首次规划之后，让学生先说目标和时间，再决定是否保存计划。</p><h3>怎样判断回答有用？</h3><p>用「今晚想复习微积分」做测试。验收时看回复有没有给出下一步、需要多久，以及怎样算完成。例如先用 15 分钟做 3 道导数题，标记最没把握的一题。</p><h3>如果网络中断</h3><p>生成失败时保留原始输入。保存超时时保留计划草稿，连续点击确认或重试也只能新增一份任务。以上是设计与验收标准。</p><button class="pill">体验规划</button>';$('dialog .pill').onclick=planner}
function course(){
 content.innerHTML='<small>快增绩 · 课件示例</small><h2 id="title">一页微积分，三种读法</h2><p lang="en">The derivative at a point is the slope of the tangent line to the curve at that point.</p><div class="switch" role="group" aria-label="切换学习方式"><button>对照翻译</button><button>考前速查</button><button>练一道题</button></div><div id="concept" aria-live="polite"></div><p><small>示例使用自编课件。我的工作是参与快增绩主产品的体验优化与用户增长。</small></p><a class="more" href="https://www.kuaizengji.com/" target="_blank" rel="noopener">访问快增绩官网 ↗</a>';
 const views=[
 '<b>导数与切线</b><p>函数在某一点的导数，就是曲线在该点的切线斜率。</p><p>derivative　导数<br>tangent line　切线<br>slope　斜率</p>',
 '<b>记住一条关系</b><p>求某点的切线斜率，先求导，再代入该点的横坐标。</p><p>例如 f(x) = x²，求导得 f ′(x) = 2x。<br>当 x = 1 时，切线斜率为 2。</p>',
 '<b>换一个点试试</b><p>曲线 y = x² 在 x = 3 处的切线斜率是多少？</p><div class="switch" role="group" aria-label="选择斜率"><button>3</button><button>6</button><button>9</button></div><p role="status"></p>'
 ];
 const tabs=[...content.querySelectorAll('.switch button')];
 tabs.forEach((b,i)=>b.onclick=()=>{
 tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));$('#concept').innerHTML=views[i];
 if(i===2){const opts=[...content.querySelectorAll('#concept button')];opts.forEach((opt,index)=>opt.onclick=()=>{
 opts.forEach(t=>t.setAttribute('aria-pressed',t===opt));$('#concept [role=status]').textContent=['3 是横坐标。把它代入 2x 再算一次。','答对了。斜率是 2 × 3 = 6。','9 是函数值。切线斜率要代入导函数 2x。'][index]
 })}
 });tabs[0].click()
}
function lumo(){
 let draft='想要一个有自然光的客厅，保留浅色沙发和木质茶几。';
 function frame(title,body){
 content.innerHTML='<small>Lumo 科技 · 交互方案演示</small><h2 id="title" tabindex="-1"></h2>'+body;
 $('#title').textContent=title;dialog.scrollTop=0;
 if(dialog.open)$('#title').focus({preventScroll:true})
 }
 function edit(){
 frame('登录前写下的需求，还在吗？','<p>试着改写一段设计需求，再模拟登录。整个演示都在当前页面完成，无需账号。</p><form><label>你的设计需求<textarea rows="3" maxlength="160" required></textarea></label><button class="pill lumo-action">模拟登录并继续</button></form><p><small>我的设计重点是保留用户已经输入的内容，让用户确认后再继续创作。</small></p>');
 $('dialog textarea').value=draft;
 $('dialog form').onsubmit=e=>{
 e.preventDefault();draft=$('dialog textarea').value;
 if(!draft.trim()){$('dialog textarea').focus();return}
 frame('已保留设计草稿','<p>模拟登录完成。请确认设计需求，再选择预览风格。</p><p class="draft"></p><button class="pill lumo-action">选择风格</button><button class="more">返回修改</button>');
 $('.draft').textContent=draft;$('.lumo-action').onclick=preview;$('dialog .more').onclick=edit
 }
 }
 function preview(){
 frame('继续设计客厅','<div class="atelier room-demo" aria-hidden="true"></div><div class="switch" role="group" aria-label="配色"><button aria-pressed="true">暖木奶油</button><button aria-pressed="false">苔绿胡桃</button></div><p class="draft"></p><small>两套预设配色用于演示交互，非实时 AI 出图。</small><br><button class="more">返回修改需求</button>');
 $('.room-demo').append($('#lumo .room').cloneNode(true));$('.draft').textContent=draft;
 const opts=[...content.querySelectorAll('.switch button')];opts.forEach((b,i)=>b.onclick=()=>{opts.forEach(t=>t.setAttribute('aria-pressed',t===b));$('.room-demo').classList.toggle('cool',i===1)});
 $('dialog .more').onclick=edit
 }
 edit()
}
document.querySelectorAll('[data-show]').forEach(btn=>btn.onclick=()=>{({study:planner,compute,decisions,course,lumo})[btn.dataset.show]();dialog.showModal();dialog.scrollTop=0});
$('.close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
