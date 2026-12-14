
(function(){
var $=function(s,e){return (e||document).querySelector(s)};
var b=$('.burger');if(b)b.onclick=function(){$('.mnav').classList.toggle('open')};
if(!document.getElementById('hq')){var st=document.createElement('style');st.textContent='/* header search field + desktop sizing (14 Dec 2026) */.hsf{display:none}.hsf input{width:100%;height:38px;border:1px solid #ffffff2e;background:#ffffff14;color:#fff;border-radius:11px;padding:0 12px;font:500 14px Tajawal,sans-serif}.hsf input::placeholder{color:#b9cdc2;opacity:1}.hsf input:focus{outline:2px solid #c8a24a;outline-offset:1px;background:#ffffff22}@media(min-width:900px){.hd .in{height:70px!important;gap:8px!important}.logo{font-size:21px!important}.logo i{width:36px!important;height:36px!important;font-size:22px!important;border-radius:11px!important}.nav{gap:0!important;margin-inline-start:8px!important}.nav a{font-size:14.5px!important;padding:7px 9px!important;white-space:nowrap!important}.hsf{display:block;flex:none;width:180px}}@media(min-width:900px) and (max-width:1560px){.nav a{font-size:13px!important;padding:7px 6px!important}.hsf{width:132px}}@media(min-width:1500px){:root{--w:1240px}}';document.head.appendChild(st);
var sb=document.querySelector('.hd [data-s]');
if(sb){var sf=document.createElement('form');sf.className='hsf';sf.setAttribute('role','search');
var isEn=(document.documentElement.lang||'').toLowerCase().indexOf('en')===0;
sf.innerHTML='<input id="hq" type="search" placeholder="'+(isEn?'Search the site':'ابحث في الموقع')+'" aria-label="'+(isEn?'Search the site':'بحث في الموقع')+'" autocomplete="off">';
sb.parentNode.insertBefore(sf,sb);}}
var IDX=null,loading=null;
function norm(s){return (s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0621-\u064Aa-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
var SYN={'خلع':['تطليق','طلاق'],'تطليق':['خلع','طلاق'],'طلاق':['خلع','تطليق'],'اجره':['ايجار','اجار'],'ايجار':['اجره','اجار'],'اجار':['ايجار'],'فصل':['انهاء','تعسفي'],'تعسفي':['انهاء','فصل'],'ضرب':['اعتداء','دفاع'],'نفقه':['اسره'],'حضانه':['ضم','اسره'],'سجن':['حبس'],'حبس':['سجن'],'محامي':['وكيل'],'عقد':['اتفاق'],'ورث':['ميراث'],'ميراث':['ورث'],'عربون':['بيع'],'شيك':['اداه'],'كمبيالة':['سند'],'تعويض':['ضرر']};
function pre(w){return w.replace(/^(وال|بال|كال|فال|ال|لل|و|ب|ل)(?=.{3,})/,'')}
function toks(q){var o=[];norm(q).split(' ').forEach(function(w){if(w.length<2)return;var p=pre(w);o.push(p);(SYN[p]||[]).forEach(function(s){o.push('~'+s)})});return o}
function ed1(a,b){if(Math.abs(a.length-b.length)>1)return false;var i=0,j=0,e=0;while(i<a.length&&j<b.length){if(a[i]==b[j]){i++;j++;continue}if(++e>1)return false;if(a.length>b.length)i++;else if(a.length<b.length)j++;else{i++;j++}}return e+(a.length-i)+(b.length-j)<=1}
function prep(){IDX.forEach(function(d){d._t=norm(d.t);d._x=norm(d.x);d._w=(d._t+' '+d._x).split(' ').map(pre)})}
function search(q){var T=toks(q);if(!T.length)return{r:[],near:[]};var out=[],near=[];
IDX.forEach(function(d){var s=0,hit=0;T.forEach(function(t){var syn=t[0]=='~',w=syn?t.slice(1):t,wt=syn?.5:1;
if(d._t.indexOf(w)>-1){s+=6*wt;hit+=wt}else if(d._x.indexOf(w)>-1){s+=2*wt;hit+=wt}else if(w.length>=4){for(var i=0;i<d._w.length;i++){if(ed1(w,d._w[i])){s+=1.5*wt;hit+=.7*wt;break}}}});
var need=Math.max(1,Math.ceil(T.filter(function(t){return t[0]!='~'}).length*.5));
if(s>0&&hit>=need)out.push([s+(d.k=='a'?.3:0),d]);else if(s>0)near.push([s,d])});
out.sort(function(a,b){return b[0]-a[0]});near.sort(function(a,b){return b[0]-a[0]});
return{r:out.slice(0,12).map(function(x){return x[1]}),near:near.slice(0,4).map(function(x){return x[1]})}}
var KL={a:'مقال',f:'صيغة',r:'حكم نقض',s:'خدمة'},KC={a:'',f:' f',r:' r',s:''};
function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function row(d){return '<a href="'+d.u+'"><span class="badge'+KC[d.k]+'">'+KL[d.k]+'</span><div><h4>'+esc(d.t)+'</h4><small>'+esc((d.x||'').slice(0,95))+'</small></div></a>'}
function wa(q){return 'https://wa.me/201515659071?text='+encodeURIComponent('السلام عليكم، سؤالي: '+q)}
function load(cb){if(IDX)return cb();if(!loading){loading=fetch(window.IDXURL||'/assets/search-index.json').then(function(r){return r.json()}).then(function(j){IDX=j;prep()})}loading.then(cb)}
function render(q,box){q=q.trim();if(!q){box.innerHTML='';return}load(function(){var s=search(q);
if(s.r.length){box.innerHTML='<div class="lbl" style="color:#ecd48f">'+s.r.length+' نتيجة</div>'+s.r.map(row).join('')}
else{box.innerHTML='<div class="none"><b>مفيش نتيجة مطابقة لطلبك.</b>'+(s.near.length?'<div class="lbl" style="margin:10px 0 6px">أقرب حاجات لطلبك:</div></div>'+s.near.map(row).join('')+'<div class="none">':'<br>')+'<span style="display:block;margin-top:6px">ممكن نساعدك مباشرة؟</span><a href="'+wa(q)+'" target="_blank" rel="noopener">اسألنا مباشرة على واتساب</a></div>'}})}
var ov=$('.mq .ov');
function open(v){if(!ov)return;ov.classList.add('open');var i=$('.mq .ov input');i.value=v||'';i.focus();render(i.value,$('.mq .ov .res'))}
var hq=document.getElementById('hq');
document.querySelectorAll('[data-s]').forEach(function(e){e.addEventListener('click',function(ev){ev.preventDefault();open(hq&&hq.value.trim()||'')})});
if(hq&&hq.form){hq.form.addEventListener('submit',function(ev){ev.preventDefault();open(hq.value.trim())})}
var x=$('.mq .ov .x');if(x)x.onclick=function(){ov.classList.remove('open')};
document.addEventListener('keydown',function(e){if(e.key=='Escape')ov.classList.remove('open');if(e.key=='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();open()}});
var oi=$('.mq .ov input');if(oi)oi.addEventListener('input',function(){render(oi.value,$('.mq .ov .res'))});
var hi=$('#hs');if(hi){var hb=$('#hr');hi.addEventListener('input',function(){render(hi.value,hb)});$('#hf').addEventListener('submit',function(e){e.preventDefault();render(hi.value,hb)})}
var fi=$('#fs');if(fi){var cards=[].slice.call(document.querySelectorAll('[data-cat]')),cur='all',cnt=$('#fc');var nm=function(){load(function(){})};
function ap(){var q=norm(fi.value),n=0;cards.forEach(function(c){var ok=(cur=='all'||c.dataset.cat==cur)&&(!q||norm(c.dataset.t).indexOf(pre(q))>-1||q.split(' ').every(function(w){return norm(c.dataset.t).indexOf(pre(w))>-1}));c.style.display=ok?'':'none';if(ok)n++});cnt.textContent=n+' مقال'}
var pc=new URLSearchParams(location.search).get('c');if(pc){var pb=document.querySelector('.fbar button[data-f="'+pc+'"]');if(pb){document.querySelectorAll('.fbar button').forEach(function(x){x.classList.remove('on')});pb.classList.add('on');cur=pc}}fi.addEventListener('input',ap);document.querySelectorAll('.fbar button').forEach(function(b){b.onclick=function(){document.querySelectorAll('.fbar button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');cur=b.dataset.f;ap()}});ap()}
})();
