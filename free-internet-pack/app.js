(function(){
'use strict';
var TOOLS = window.FIP_TOOLS || [];
var NOTES = window.FIP_NOTES || {};
var $ = function(s){return document.querySelector(s);};
var $$ = function(s){return [].slice.call(document.querySelectorAll(s));};
var PL = {android:'اندروید',ios:'آیفون',windows:'ویندوز',macos:'مک',linux:'لینوکس',web:'وب'};
var CAT = {vpn:'ضدفیلتر (مهم‌ترین‌ها)',offline:'چت آفلاین و بلوتوثی',share:'اشتراک فایل بدون اینترنت',knowledge:'نقشه، دانش و سلامت آفلاین',ai:'ترجمه و هوش مصنوعی آفلاین',tools:'ابزارهای روزمره آفلاین'};
var CAT_ORDER = ['vpn','offline','share','knowledge','ai','tools'];
var COLORS = ['#0f9b72','#2f6fd6','#c2771a','#8a4fd1','#d14f6e','#178a9c','#6b8a1f','#b4501f'];
var ICON = {
  android:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18a1 1 0 0 0 1 1h1v3h2v-3h4v3h2v-3h1a1 1 0 0 0 1-1V9H6zM3.5 9A1.5 1.5 0 0 0 2 10.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 3.5 9zm17 0a1.5 1.5 0 0 0-1.5 1.5v6a1.5 1.5 0 0 0 3 0v-6A1.5 1.5 0 0 0 20.5 9zM15.5 3.2l1.2-1.6-.6-.4-1.3 1.7A6 6 0 0 0 12 2.4a6 6 0 0 0-2.8.5L7.9 1.2l-.6.4 1.2 1.6A5 5 0 0 0 6 7.5V8h12v-.5a5 5 0 0 0-2.5-4.3z"/></svg>',
  ios:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9a4.7 4.7 0 0 0-3.7-2c-1.6-.2-3 .9-3.8.9s-2-.9-3.3-.9a4.9 4.9 0 0 0-4.1 2.5c-1.8 3-.5 7.6 1.3 10.1.8 1.2 1.8 2.6 3.1 2.5s1.7-.8 3.3-.8 2 .8 3.3.8 2.2-1.2 3-2.4a10 10 0 0 0 1.4-2.8 4.3 4.3 0 0 1-2.7-4zM13.9 5a4.4 4.4 0 0 0 1-3.2 4.5 4.5 0 0 0-2.9 1.5 4.2 4.2 0 0 0-1.1 3.1A3.7 3.7 0 0 0 13.9 5z"/></svg>',
  windows:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5 10 4.5v7H3zm0 13 7 1v-7H3zm8 1.2L21 21v-8.5H11zM11 4.3 21 3v8.5H11z"/></svg>',
  macos:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18v11H3zm-1 13h20v2H2z"/></svg>',
  linux:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c-2.2 0-3.5 1.8-3.5 4.3 0 1.4-.3 2.4-1.2 3.6C6 11.6 5 13.7 5 15.8c0 .9.2 1.7.6 2.4-.8.4-1.6.9-1.6 1.6 0 1 1.7 1.2 3.4 1.6 1.2.3 2 .6 2.6.6.8 0 1.2-.4 2-.4s1.2.4 2 .4c.6 0 1.4-.3 2.6-.6 1.7-.4 3.4-.6 3.4-1.6 0-.7-.8-1.2-1.6-1.6.4-.7.6-1.5.6-2.4 0-2.1-1-4.2-2.3-5.9-.9-1.2-1.2-2.2-1.2-3.6C15.5 3.8 14.2 2 12 2z"/></svg>',
  web:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm6.9 8h-3a14 14 0 0 0-1.3-5.3A7 7 0 0 1 18.9 11zM12 5c.9 1.2 1.7 3.4 1.9 6h-3.8c.2-2.6 1-4.8 1.9-6zM9.4 5.7A14 14 0 0 0 8.1 11h-3a7 7 0 0 1 4.3-5.3zM5.1 13h3a14 14 0 0 0 1.3 5.3A7 7 0 0 1 5.1 13zm6.9 6c-.9-1.2-1.7-3.4-1.9-6h3.8c-.2 2.6-1 4.8-1.9 6zm2.6-.7a14 14 0 0 0 1.3-5.3h3a7 7 0 0 1-4.3 5.3z"/></svg>'
};
var DEF = {q:'',cat:'all',plat:'all',noCfg:false,freeOnly:false,sort:'rec'};
var state = load('fip-filters',DEF);
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));if(v&&typeof v==='object'){var o={};for(var x in d)o[x]=(x in v&&typeof v[x]===typeof d[x])?v[x]:d[x];return o;}}catch(e){}var c={};for(var y in d)c[y]=d[y];return c;}
function save(){try{localStorage.setItem('fip-filters',JSON.stringify(state));}catch(e){}}

function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function fa(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d];});}
function safeUrl(u){return /^https:\/\//.test(u||'')?u:'#';}
function color(id){var h=0;for(var i=0;i<id.length;i++)h=(h*31+id.charCodeAt(i))>>>0;return COLORS[h%COLORS.length];}
function initials(n){return n.replace(/[^A-Za-z0-9 ]/g,'').trim().slice(0,2).toUpperCase()||'?';}
function yn(v){v=String(v).toLowerCase();return v==='yes'?'می‌خواهد':v==='optional'?'اختیاری':'نمی‌خواهد';}
function norm(s){return String(s).toLowerCase().replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u064b-\u065f]/g,'');}
var SYN={'مهسا':'mahsa','هشدار':'هشدار','حمله':'هشدار','هوش مصنوعی':'هوش','ترجمه':'ترجم','مترجم':'ترجم','پسورد':'رمز','رمز':'رمز','وی پی ان':'vpn','فیلترشکن':'ضدفیلتر','بلوتوث':'بلوتوث','وای فای':'وای‌فای','ایفون':'آیفون','iphone':'آیفون','android':'اندروید','windows':'ویندوز','mac':'مک','رایگان':'رایگان','نقشه':'نقشه','ویکی':'ویکی'};

function hay(t){
  return norm([t.name,t.id,t.desc,t.limit,t.free_fa,t.free_note_fa||'',CAT[t.cat],t.offline||'',t.platforms.map(function(p){return PL[p]+' '+p;}).join(' '),t.needs_config?'کانفیگ سرور':'بدون کانفیگ',(t.setup_fa||[]).join(' '),(t.cat==='vpn'?'vpn فیلترشکن':'')].join(' '));
}
function match(t){
  if(state.cat!=='all'&&t.cat!==state.cat)return false;
  if(state.plat!=='all'&&t.platforms.indexOf(state.plat)<0)return false;
  if(state.noCfg&&t.needs_config)return false;
  if(state.freeOnly&&t.free!=='yes')return false;
  if(state.q){var q=norm(state.q);for(var k in SYN){q=q.split(norm(k)).join(norm(SYN[k]));}
    var words=q.split(/\s+/).filter(Boolean);for(var i=0;i<words.length;i++)if(t._h.indexOf(words[i])<0)return false;}
  return true;
}
function sorted(list){
  var l=list.slice();
  if(state.sort==='name')l.sort(function(a,b){return a.name.localeCompare(b.name);});
  else if(state.sort==='free')l.sort(function(a,b){var r={yes:0,freemium:1,no:2};return (r[a.free]-r[b.free])||(a._i-b._i);});
  else if(state.sort==='plat')l.sort(function(a,b){return (b.platforms.length-a.platforms.length)||(a._i-b._i);});
  return l;
}
function dlButtons(t){
  var out=['android','ios','windows','macos','linux','web'].filter(function(p){return t.downloads[p];}).map(function(p){
    return '<a class="dl" href="'+esc(safeUrl(t.downloads[p]))+'" target="_blank" rel="noopener noreferrer" aria-label="دانلود '+esc(t.name)+' برای '+PL[p]+'">'+ICON[p]+PL[p]+'</a>';
  }).join('');
  return out+'<a class="dl site" href="'+esc(safeUrl(t.site))+'" target="_blank" rel="noopener noreferrer">سایت رسمی</a>';
}
function tags(t){
  var a=[];
  a.push('<span class="tag '+(t.free==='yes'?'g':'w')+'">'+esc(t.free_fa)+'</span>');
  a.push('<span class="tag">حساب: '+yn(t.account)+'</span>');
  a.push('<span class="tag">کارت: '+yn(t.card)+'</span>');
  if(t.needs_config)a.push('<span class="tag w">کانفیگ/سرور لازم</span>');
  if(t.offline)a.push('<span class="tag g">'+esc(t.offline)+'</span>');
  if(t.needs_internet_fa&&!t.offline)a.push('<span class="tag g">بدون اینترنت</span>');
  if(t.warn)a.push('<span class="tag b">'+esc(t.warn)+'</span>');
  return a.join('');
}
function steps(t){
  if(!t.setup_fa||!t.setup_fa.length)return '';
  return '<details class="steps"><summary>آموزش نصب و راه‌اندازی</summary><ol>'+t.setup_fa.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol>'+(t.min_os?'<p class="tiny">حداقل سیستم: '+esc(t.min_os)+'</p>':'')+'</details>';
}
function card(t){
  return '<article class="card" id="t-'+esc(t.id)+'" data-id="'+esc(t.id)+'">'+
    '<div class="ch"><div class="av" style="background:'+color(t.id)+'" aria-hidden="true">'+esc(initials(t.name))+'</div><div class="ct"><h3>'+esc(t.name)+'</h3><div class="cat">'+esc(CAT[t.cat]||'')+' · '+t.platforms.map(function(p){return PL[p];}).join('، ')+'</div></div>'+
    '<button class="share" type="button" data-share="'+esc(t.id)+'" aria-label="اشتراک‌گذاری '+esc(t.name)+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a3 3 0 1 0-2.8-4L8.9 7.5a3 3 0 1 0 0 4.9l6.3 3.6A3 3 0 1 0 16 14l-6.2-3.6a3 3 0 0 0 0-1.4L16 5.6A3 3 0 0 0 18 8z"/></svg></button></div>'+
    '<p class="desc">'+esc(t.desc)+'</p>'+
    '<div class="tags">'+tags(t)+'</div>'+
    '<p class="lim"><b>محدودیت:</b> '+esc(t.limit)+'</p>'+
    steps(t)+
    '<button class="more" type="button" data-more="'+esc(t.id)+'">جزئیات و منابع بررسی ←</button>'+
    '<div class="dls">'+dlButtons(t)+'</div></article>';
}
var lastKey='';
function render(){
  var list=sorted(TOOLS.filter(match));
  var key=list.map(function(t){return t.id;}).join(',');
  if(key!==lastKey){$('#grid').innerHTML=list.map(card).join('');lastKey=key;}
  $('#empty').hidden=list.length>0;
  $('#count').textContent=fa(list.length)+' ابزار از '+fa(TOOLS.length);
  var dirty=JSON.stringify(state)!==JSON.stringify(DEF);
  $('#resetF').hidden=!dirty;
  save();
}
function syncUI(){
  $('#q').value=state.q;
  $$('#catChips button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-cat')===state.cat);b.setAttribute('aria-pressed',b.getAttribute('data-cat')===state.cat);});
  $$('#platChips button').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-plat')===state.plat);b.setAttribute('aria-pressed',b.getAttribute('data-plat')===state.plat);});
  $('#noCfg').checked=state.noCfg;$('#freeOnly').checked=state.freeOnly;$('#sort').value=state.sort;
}
var EXN={android_fdroid:'اف‌دروید',fdroid:'اف‌دروید',all_releases_apk_exe_dmg_deb:'همه نسخه‌ها در گیت‌هاب',apk:'فایل APK'};
function extraLinks(t){
  if(!t.extra||typeof t.extra!=='object')return '';
  var a=[];for(var k in t.extra){var v=t.extra[k];if(typeof v==='string'&&/^https:/.test(v))a.push('<li><a href="'+esc(v)+'" target="_blank" rel="noopener noreferrer">'+esc(EXN[k]||k.replace(/_/g,' '))+'</a></li>');}
  return a.length?'<h4>لینک‌های رسمی دیگر</h4><ul class="xl">'+a.join('')+'</ul>':'';
}
function byId(id){for(var i=0;i<TOOLS.length;i++)if(TOOLS[i].id===id)return TOOLS[i];return null;}
function detail(id){
  var t=byId(id);if(!t)return;
  var rows=[['دسته',CAT[t.cat]],['رایگان؟',t.free_fa+(t.free_note_fa?' — '+t.free_note_fa:'')],['حساب کاربری',yn(t.account)],['کارت بانکی',yn(t.card)],['پلتفرم‌ها',t.platforms.map(function(p){return PL[p];}).join('، ')]];
  if(t.offline)rows.push(['بدون اینترنت با',t.offline]);
  if(t.needs_internet_fa)rows.push(['بدون اینترنت / آماده‌سازی',t.needs_internet_fa]);
  if(t.persian_fa)rows.push(['فارسی',t.persian_fa]);
  if(t.min_os)rows.push(['حداقل سیستم',t.min_os]);
  if(t.latest_version)rows.push(['آخرین نسخه (هنگام بررسی)',t.latest_version]);
  if(t.needs_config)rows.push(['نکته','سرور یا کانفیگ آماده نمی‌دهد؛ باید از منبع مورد اعتماد بگیری']);
  var h='<h3 id="dlgTitle">'+esc(t.name)+'</h3><p>'+esc(t.desc)+'</p><dl>'+rows.map(function(r){return '<dt>'+esc(r[0])+'</dt><dd>'+esc(r[1])+'</dd>';}).join('')+'</dl>'+
    '<p class="lim"><b>محدودیت:</b> '+esc(t.limit)+'</p>'+
    (t.setup_fa&&t.setup_fa.length?'<h4>آموزش نصب</h4><ol>'+t.setup_fa.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol>':'')+
    '<div class="dls">'+dlButtons(t)+'</div>'+extraLinks(t)+
    '<h4>تأییدشده از منبع رسمی</h4><ul class="src">'+(t.verified||[]).map(function(v){return '<li>'+esc(v)+'</li>';}).join('')+'</ul>'+
    ((t.unverified||[]).length?'<h4>تأیید نشده / نامطمئن</h4><ul class="src">'+t.unverified.map(function(v){return '<li>'+esc(v)+'</li>';}).join('')+'</ul>':'');
  $('#dlgBody').innerHTML=h;
  var d=$('#dlg');if(d.showModal){if(!d.open)d.showModal();}else d.setAttribute('open','');
  try{history.replaceState(null,'','#t-'+t.id);}catch(e){}
}
function toast(m){var e=$('#toast');e.textContent=m;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on');},2400);}
function copy(text,ok){
  function fb(){var ta=document.createElement('textarea');ta.value=text;ta.setAttribute('readonly','');ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');toast(ok);}catch(err){toast('کپی نشد');}document.body.removeChild(ta);}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(function(){toast(ok);},fb);else fb();
}
function share(id){
  var t=byId(id);if(!t)return;
  var url=location.origin+location.pathname+'#t-'+t.id;
  var text=t.name+' — '+t.desc+'\nلینک رسمی: '+t.site;
  if(navigator.share){navigator.share({title:t.name,text:text,url:url}).catch(function(){});}
  else copy(text+'\n'+url,'لینک '+t.name+' کپی شد');
}
function setTheme(){
  var root=document.documentElement,cur=root.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  var next=cur==='dark'?'light':'dark';root.dataset.theme=next;try{localStorage.setItem('fip-theme',next);}catch(e){}
  var m=document.querySelector('meta[name=theme-color]');if(m)m.content=next==='dark'?'#0d1412':'#f6f4ee';
}
/* wizard */
var wz={dev:'',sit:''};
var PICK={
  filter:['psiphon','lantern','protonvpn','mahsang','mahsa-vpn','hiddify','orbot','tor'],
  cfg:['hiddify','v2rayng','streisand'],
  cut:['mahsa-alert','briar','bitchat','berty','qaul','jami','localsend','quick-share','first-aid-ifrc','kiwix','organic-maps','meshenger','bridgefy'],
  prep:['mahsa-alert','briar','bitchat','localsend','kiwix','organic-maps','first-aid-ifrc','pocketpal-ai','google-translate-offline','psiphon','hiddify','vlc','ollama']
};
var WZTXT={
  filter:'اینترنت هست پس فیلترشکن کار می‌کند. از بالای لیست شروع کن و دست‌کم دو تا نصب کن.',
  cfg:'این‌ها سرور ندارند؛ کانفیگ یا کلید را از کسی که به او اعتماد داری بگیر و در اپ «وارد» کن.',
  cut:'فیلترشکن الان کار نمی‌کند. این‌ها بدون اینترنت با آدم‌های نزدیک کار می‌کنند (اگر از قبل نصب شده باشند).',
  prep:'عالی. این‌ها را همین امروز نصب کن و با یک نفر تست کن، تا روز قطعی آماده باشی.'
};
function wzRender(){
  $$('#wzDev button').forEach(function(b){var on=b.getAttribute('data-v')===wz.dev;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);});
  $$('#wzSit button').forEach(function(b){var on=b.getAttribute('data-v')===wz.sit;b.classList.toggle('on',on);b.setAttribute('aria-checked',on);});
  var out=$('#wzOut');
  if(!wz.dev||!wz.sit){out.innerHTML='<p class="tiny">هر دو را انتخاب کن.</p>';return;}
  var ids=PICK[wz.sit],list=[];
  ids.forEach(function(id){var t=byId(id);if(t&&t.platforms.indexOf(wz.dev)>=0&&t.downloads[wz.dev])list.push(t);});
  list=list.slice(0,6);
  var head='<p class="wz-msg">'+esc(WZTXT[wz.sit])+'</p>';
  if(!list.length){out.innerHTML=head+'<p class="empty">برای این دستگاه گزینهٔ مناسبی در این دسته پیدا نشد.</p>';return;}
  out.innerHTML=head+'<ol class="wz-list">'+list.map(function(t){
    return '<li><div><b>'+esc(t.name)+'</b><span>'+esc(t.desc)+'</span></div><div class="wz-a"><a class="dl" href="'+esc(safeUrl(t.downloads[wz.dev]))+'" target="_blank" rel="noopener noreferrer">'+ICON[wz.dev]+'دانلود رسمی</a><button class="linkbtn" type="button" data-more="'+esc(t.id)+'">جزئیات</button></div></li>';
  }).join('')+'</ol>';
}
function wzInit(){
  var ua=navigator.userAgent;wz.dev=/android/i.test(ua)?'android':/iphone|ipad|ipod/i.test(ua)?'ios':/windows/i.test(ua)?'windows':/mac os/i.test(ua)?'macos':/linux/i.test(ua)?'linux':'';
  $('#wzDev').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;wz.dev=b.getAttribute('data-v');wzRender();});
  $('#wzSit').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;wz.sit=b.getAttribute('data-v');wzRender();});
  $('#wzOut').addEventListener('click',function(e){var b=e.target.closest('[data-more]');if(b)detail(b.getAttribute('data-more'));});
  wzRender();
}
/* faq */
var FAQ=[
 ['فیلترشکن (VPN) دقیقاً چه کار می‌کند؟','اینترنت تو را از یک راه دیگر (یک سرور بیرون از کشور) رد می‌کند تا سایت‌های بسته باز شوند. اما خودش به اینترنت نیاز دارد.'],
 ['چرا موقع قطعی کامل هیچ فیلترشکنی کار نمی‌کند؟','چون وقتی اتصال به بیرون از کشور کامل قطع است، راهی وجود ندارد که فیلترشکن از آن رد شود. در این حالت فقط ابزارهای بلوتوثی و وای‌فای محلی (بخش چت آفلاین) به کار می‌آیند.'],
 ['«کانفیگ» یا «لینک ساب» چیست؟','یک متن یا QR کد که آدرس و تنظیمات یک سرور را دارد. اپ‌هایی مثل v2rayNG، Hiddify و Streisand خودشان سرور ندارند و با این کانفیگ وصل می‌شوند. فقط از کسی که به او اعتماد داری بگیر.'],
 ['فیلترشکن رایگان امن است؟','بستگی دارد. اپ‌های متن‌باز و شناخته‌شده این فهرست بهتر از اپ‌های ناشناس‌اند، ولی هیچ‌کدام صددرصد نیستند. برای بانک و رمزها احتیاط کن، مخصوصاً با کانفیگ ناشناس.'],
 ['گوگل‌پلی باز نمی‌شود، چطور دانلود کنم؟','بیشتر ابزارها فایل نصبی مستقیم (APK) روی سایت یا گیت‌هاب رسمی دارند؛ همان دکمهٔ اندروید را بزن. Psiphon هم طبق سایت رسمی‌اش به ایمیل get@psiphon3.com لینک دانلود می‌فرستد.'],
 ['پل (Bridge) در Tor چیست؟','یک ورودی مخفی به شبکهٔ Tor که سخت‌تر مسدود می‌شود. در Orbot و Tor Browser می‌توانی Snowflake یا پل‌های دیگر را انتخاب کنی.'],
 ['چت بلوتوثی تا چه فاصله‌ای کار می‌کند؟','معمولاً چند ده متر، بسته به دیوار و گوشی. اپ‌هایی مثل bitchat پیام را از گوشی‌های دیگر هم رد می‌کنند، پس هرچه آدم بیشتری اپ را داشته باشند برد بیشتر می‌شود.'],
 ['فایل نصبی اپ را چطور به دیگران بدهم؟','با اپ‌های اشتراک فایل بدون اینترنت (مثل LocalSend یا Quick Share در این فهرست)، بلوتوث، یا فلش. فقط فایلی را پخش کن که خودت از لینک رسمی گرفته‌ای.'],
 ['این صفحه بدون اینترنت باز می‌شود؟','بله. بعد از اولین باز شدن، مرورگر یک نسخه نگه می‌دارد. نسخهٔ آفلاین کامل هم داخل فایل زیپ هست.']
];
function faqInit(){
  if(NOTES.conduit)FAQ.push(['خارج از ایرانم؛ چطور کمک کنم؟','اپ '+NOTES.conduit.name+' از سازندگان Psiphon بخشی از اینترنت تو را با کاربران سایفون در کشورهای سانسورشده شریک می‌کند ('+NOTES.conduit.site+'). پروژهٔ Tor هم با Snowflake همین کار را برای کاربران Tor می‌کند.']);
  if(NOTES.bridges){var b=NOTES.bridges,el=$('#bridgesBox');if(el){el.innerHTML='<h3>'+esc(b.title_fa)+'</h3><ol>'+b.steps_fa.map(function(x){return '<li>'+esc(x)+'</li>';}).join('')+'</ol><p class="tiny">منبع: '+b.sources.map(function(u){return '<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(u.replace('https://',''))+'</a>';}).join('، ')+'</p>';el.hidden=false;}}
  $('#faqList').innerHTML=FAQ.map(function(f){return '<details class="qa"><summary>'+esc(f[0])+'</summary><p>'+esc(f[1])+'</p></details>';}).join('');
}
var CAPTION='';
function init(){
  TOOLS.forEach(function(t,i){t._h=hay(t);t._i=i;});
  var cats=CAT_ORDER.filter(function(c){return TOOLS.some(function(t){return t.cat===c;});});
  $('#catChips').innerHTML='<button type="button" data-cat="all">همه</button>'+cats.map(function(c){return '<button type="button" data-cat="'+c+'">'+CAT[c]+'</button>';}).join('');
  if(state.cat!=='all'&&cats.indexOf(state.cat)<0)state.cat='all';
  var counts={};TOOLS.forEach(function(t){counts[t.cat]=(counts[t.cat]||0)+1;});
  $('#stats').innerHTML=cats.map(function(c){return '<span class="stat"><b>'+fa(counts[c])+'</b>'+CAT[c]+'</span>';}).join('')+'<span class="stat"><b>'+fa(TOOLS.filter(function(t){return t.free==='yes';}).length)+'</b>کاملاً رایگان طبق سایت رسمی</span>';
  $('#leadCount').textContent=fa(TOOLS.length);
  CAPTION='📦 پک اینترنت آزاد\n\n'+fa(TOOLS.length)+' ابزار: ضدفیلترهای اصلی + ابزارهای بدون اینترنت (چت بلوتوثی، اشتراک فایل، نقشه و ویکی‌پدیا، ترجمه و هوش مصنوعی آفلاین، کمک‌های اولیه)؛ فقط با لینک رسمی + راهنمای ساده برای روز فیلتر سخت و قطعی کامل.\n\n⚠️ موقع قطعی کامل هیچ فیلترشکنی کار نمی‌کند. همین امروز دانلود و تست کن و برای خانواده هم نصب کن.\n\n🔗 https://matrixteam.cv/free-internet-pack/\n📢 @matrixteam403';
  var qt;$('#q').addEventListener('input',function(e){clearTimeout(qt);var v=e.target.value.trim();qt=setTimeout(function(){state.q=v;render();},90);});
  $('#catChips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;state.cat=b.getAttribute('data-cat');syncUI();render();});
  $('#platChips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;state.plat=b.getAttribute('data-plat');syncUI();render();});
  $('#noCfg').addEventListener('change',function(e){state.noCfg=e.target.checked;render();});
  $('#freeOnly').addEventListener('change',function(e){state.freeOnly=e.target.checked;render();});
  $('#sort').addEventListener('change',function(e){state.sort=e.target.value;lastKey='';render();});
  $('#resetF').addEventListener('click',function(){for(var k in DEF)state[k]=DEF[k];syncUI();render();});
  $('#grid').addEventListener('click',function(e){var b=e.target.closest('[data-more]');if(b){detail(b.getAttribute('data-more'));return;}var s=e.target.closest('[data-share]');if(s)share(s.getAttribute('data-share'));});
  var dlg=$('#dlg');
  dlg.addEventListener('click',function(e){if(e.target===this)this.close();});
  dlg.addEventListener('close',function(){if(/^#t-/.test(location.hash)){try{history.replaceState(null,'',location.pathname);}catch(e){}}});
  $('#themeBtn').addEventListener('click',setTheme);
  $('#copyCap').addEventListener('click',function(){copy(CAPTION,'کپشن کپی شد');});
  $('#printBtn').addEventListener('click',function(){window.print();});
  $$('#checklist input').forEach(function(c){
    var k='fip-'+c.getAttribute('data-k');try{c.checked=localStorage.getItem(k)==='1';}catch(e){}
    c.addEventListener('change',function(){try{localStorage.setItem(k,c.checked?'1':'0');}catch(e){}});
  });
  syncUI();render();wzInit();faqInit();
  function fromHash(){var m=/^#t-([a-z0-9-]+)$/.exec(location.hash);if(m&&byId(m[1]))detail(m[1]);}
  fromHash();window.addEventListener('hashchange',fromHash);
  /* offline / PWA */
  var net=$('#net');function ns(){net.hidden=navigator.onLine!==false;}window.addEventListener('online',ns);window.addEventListener('offline',ns);ns();
  if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(function(){});}
  var deferred=null,ib=$('#installBtn');
  window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;ib.hidden=false;});
  ib.addEventListener('click',function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;ib.hidden=true;});});
}
init();
})();
