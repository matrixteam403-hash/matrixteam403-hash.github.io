(function(){
'use strict';
var TOOLS = window.FIP_TOOLS || [];
var $ = function(s){return document.querySelector(s);};
var PL = {android:'اندروید',ios:'آیفون',windows:'ویندوز',macos:'مک',linux:'لینوکس',web:'وب'};
var CAT = {vpn:'ضدفیلتر',offline:'چت آفلاین و بلوتوثی'};
var COLORS = ['#0f9b72','#2f6fd6','#c2771a','#8a4fd1','#d14f6e','#178a9c','#6b8a1f','#b4501f'];
var ICON = {
  android:'<svg viewBox="0 0 24 24"><path d="M6 18a1 1 0 0 0 1 1h1v3h2v-3h4v3h2v-3h1a1 1 0 0 0 1-1V9H6zM3.5 9A1.5 1.5 0 0 0 2 10.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 3.5 9zm17 0a1.5 1.5 0 0 0-1.5 1.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 20.5 9zM15.5 3.2l1.2-1.6-.6-.4-1.3 1.7A6 6 0 0 0 12 2.4a6 6 0 0 0-2.8.5L7.9 1.2l-.6.4 1.2 1.6A5 5 0 0 0 6 7.5V8h12v-.5a5 5 0 0 0-2.5-4.3zM9.5 6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5zm5 0a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5z"/></svg>',
  ios:'<svg viewBox="0 0 24 24"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.7 4.7 0 0 0-3.7-2c-1.6-.2-3 .9-3.8.9s-2-.9-3.3-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5s1.7-.8 3.3-.8 2 .8 3.3.8 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.7-4zM13.9 5a4.4 4.4 0 0 0 1-3.2 4.5 4.5 0 0 0-2.9 1.5 4.2 4.2 0 0 0-1.1 3.1A3.7 3.7 0 0 0 13.9 5z"/></svg>',
  windows:'<svg viewBox="0 0 24 24"><path d="M3 5.5 10 4.5v7H3zm0 13 7 1v-7H3zm8 1.2L21 21v-8.5H11zM11 4.3 21 3v8.5H11z"/></svg>',
  macos:'<svg viewBox="0 0 24 24"><path d="M3 5h18v11H3zm-1 13h20v2H2z"/></svg>',
  linux:'<svg viewBox="0 0 24 24"><path d="M12 2c-2.2 0-3.5 1.8-3.5 4.3 0 1.4-.3 2.4-1.2 3.6C6 11.6 5 13.7 5 15.8c0 .9.2 1.7.6 2.4-.8.4-1.6.9-1.6 1.6 0 1 1.7 1.2 3.4 1.6 1.2.3 2 .6 2.6.6.8 0 1.2-.4 2-.4s1.2.4 2 .4c.6 0 1.4-.3 2.6-.6 1.7-.4 3.4-.6 3.4-1.6 0-.7-.8-1.2-1.6-1.6.4-.7.6-1.5.6-2.4 0-2.1-1-4.2-2.3-5.9-.9-1.2-1.2-2.2-1.2-3.6C15.5 3.8 14.2 2 12 2z"/></svg>',
  web:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
};
var state = {q:'',cat:'all',plat:'all',noCfg:false};

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
function safeUrl(u){return /^https:\/\//.test(u)?u:'#';}
function color(id){var h=0;for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return COLORS[h%COLORS.length];}
function initials(n){return n.replace(/[^A-Za-z0-9 ]/g,'').trim().slice(0,2).toUpperCase()||'?';}
function yn(v){v=String(v).toLowerCase();return v==='yes'?'می‌خواهد':v==='optional'?'اختیاری':'نمی‌خواهد';}

function hay(t){
  return [t.name,t.desc,t.limit,t.free_fa,CAT[t.cat],t.offline||'',t.platforms.map(function(p){return PL[p];}).join(' '),t.needs_config?'کانفیگ سرور':'بدون کانفیگ'].join(' ').toLowerCase();
}
function match(t){
  if(state.cat!=='all'&&t.cat!==state.cat)return false;
  if(state.plat!=='all'&&t.platforms.indexOf(state.plat)<0)return false;
  if(state.noCfg&&t.needs_config)return false;
  if(state.q){var words=state.q.toLowerCase().split(/\s+/).filter(Boolean);var h=t._h;for(var i=0;i<words.length;i++)if(h.indexOf(words[i])<0)return false;}
  return true;
}
function card(t){
  var tags=[];
  tags.push('<span class="tag '+(t.free==='yes'?'g':'w')+'">'+esc(t.free_fa)+'</span>');
  tags.push('<span class="tag">حساب: '+yn(t.account)+'</span>');
  tags.push('<span class="tag">کارت: '+yn(t.card)+'</span>');
  if(t.needs_config)tags.push('<span class="tag w">کانفیگ/سرور لازم</span>');
  if(t.offline)tags.push('<span class="tag g">'+esc(t.offline)+'</span>');
  var dls=['android','ios','windows','macos','linux'].filter(function(p){return t.downloads[p];}).map(function(p){
    return '<a class="dl" href="'+esc(safeUrl(t.downloads[p]))+'" target="_blank" rel="noopener noreferrer">'+ICON[p]+PL[p]+'</a>';
  }).join('');
  dls+='<a class="dl site" href="'+esc(safeUrl(t.site))+'" target="_blank" rel="noopener noreferrer">سایت رسمی</a>';
  return '<article class="card" data-id="'+esc(t.id)+'">'+
    '<div class="ch"><div class="av" style="background:'+color(t.id)+'">'+esc(initials(t.name))+'</div><div><h3>'+esc(t.name)+'</h3><div class="cat">'+esc(CAT[t.cat])+' · '+t.platforms.map(function(p){return PL[p];}).join('، ')+'</div></div></div>'+
    '<p class="desc">'+esc(t.desc)+'</p>'+
    '<div class="tags">'+tags.join('')+'</div>'+
    '<p class="lim"><b>محدودیت:</b> '+esc(t.limit)+'</p>'+
    '<button class="more" type="button" data-more="'+esc(t.id)+'">جزئیات و منابع بررسی ←</button>'+
    '<div class="dls">'+dls+'</div></article>';
}
function render(){
  var list=TOOLS.filter(match);
  $('#grid').innerHTML=list.map(card).join('');
  $('#empty').hidden=list.length>0;
  $('#count').textContent=fa(list.length)+' ابزار از '+fa(TOOLS.length);
}
function detail(id){
  var t=TOOLS.filter(function(x){return x.id===id;})[0];if(!t)return;
  var rows=[['دسته',CAT[t.cat]],['رایگان؟',t.free_fa],['حساب کاربری',yn(t.account)],['کارت بانکی',yn(t.card)],['پلتفرم‌ها',t.platforms.map(function(p){return PL[p];}).join('، ')]];
  if(t.offline)rows.push(['بدون اینترنت با',t.offline]);
  if(t.needs_config)rows.push(['نکته','سرور یا کانفیگ آماده نمی‌دهد؛ باید از منبع مورد اعتماد بگیری']);
  var h='<h3 id="dlgTitle">'+esc(t.name)+'</h3><p>'+esc(t.desc)+'</p><dl>'+rows.map(function(r){return '<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>';}).join('')+'</dl>'+
    '<p class="lim"><b>محدودیت:</b> '+esc(t.limit)+'</p>'+
    '<h4>تأییدشده از منبع رسمی</h4><ul class="src">'+t.verified.map(function(v){return '<li>'+esc(v)+'</li>';}).join('')+'</ul>'+
    (t.unverified.length?'<h4>تأیید نشده / نامطمئن</h4><ul class="src">'+t.unverified.map(function(v){return '<li>'+esc(v)+'</li>';}).join('')+'</ul>':'');
  $('#dlgBody').innerHTML=h;
  var d=$('#dlg');if(d.showModal)d.showModal();else d.setAttribute('open','');
}
function toast(m){var e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on');},2200);}
function chips(sel,key){
  $(sel).addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
    [].forEach.call(this.children,function(c){c.classList.toggle('on',c===b);});
    state[key]=b.getAttribute('data-'+key);render();});
}
function setTheme(){
  var root=document.documentElement,cur=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  var next=cur==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('fip-theme',next);}catch(e){}
}
var CAPTION='📦 پک اینترنت آزاد\n\n۲۱ ابزار ضدفیلتر و چت بلوتوثی/آفلاین، فقط با لینک رسمی + راهنمای ساده برای روز فیلتر سخت و قطعی کامل.\n\n⚠️ موقع قطعی کامل هیچ فیلترشکنی کار نمی‌کند. همین امروز دانلود و تست کن و برای خانواده هم نصب کن.\n\n🔗 https://matrixteam.cv/free-internet-pack/\n📢 @matrixteam403';
function init(){
  TOOLS.forEach(function(t){t._h=hay(t);});
  var v=TOOLS.filter(function(t){return t.cat==='vpn';}).length;
  $('#stats').innerHTML='<span class="stat"><b>'+fa(v)+'</b>ابزار ضدفیلتر</span><span class="stat"><b>'+fa(TOOLS.length-v)+'</b>چت آفلاین</span><span class="stat"><b>'+fa(TOOLS.filter(function(t){return t.free==='yes';}).length)+'</b>کاملاً رایگان طبق سایت رسمی</span>';
  var qt;$('#q').addEventListener('input',function(e){clearTimeout(qt);var val=e.target.value.trim();qt=setTimeout(function(){state.q=val;render();},90);});
  chips('#catChips','cat');chips('#platChips','plat');
  $('#noCfg').addEventListener('change',function(e){state.noCfg=e.target.checked;render();});
  $('#grid').addEventListener('click',function(e){var b=e.target.closest('[data-more]');if(b)detail(b.getAttribute('data-more'));});
  $('#dlg').addEventListener('click',function(e){if(e.target===this)this.close();});
  $('#themeBtn').addEventListener('click',setTheme);
  $('#copyCap').addEventListener('click',function(){
    var done=function(){toast('کپشن کپی شد');};
    if(navigator.clipboard&&window.isSecureContext){navigator.clipboard.writeText(CAPTION).then(done,fallback);}else fallback();
    function fallback(){var ta=document.createElement('textarea');ta.value=CAPTION;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(err){toast('کپی نشد؛ از فایل caption.txt در زیپ استفاده کن');}document.body.removeChild(ta);}
  });
  [].forEach.call(document.querySelectorAll('#checklist input'),function(c){
    var k='fip-'+c.getAttribute('data-k');try{c.checked=localStorage.getItem(k)==='1';}catch(e){}
    c.addEventListener('change',function(){try{localStorage.setItem(k,c.checked?'1':'0');}catch(e){}});
  });
  render();
}
init();
})();
