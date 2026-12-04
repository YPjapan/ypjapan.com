(function(){
var C=window.YPJ_CONFIG||{};
var path=location.pathname.replace(/index\.html$/,'');

/* Old one-page links -> new pages */
if(path==='/'){
  var q0=new URLSearchParams(location.search).get('tour');
  if(q0){location.replace('/contact/?experience='+encodeURIComponent(q0.replace(/\s*\(.*$/,'').replace(/^KIRAMEKI.*/,'KIRAMEKI')));return}
  var H={'#book':'/contact/','#tours':'/curated-itineraries/','#night':'/private-experiences/#night','#vip':'/vip/','#vipnight':'/vip/','#faq':'/faq/','#policy':'/pricing/#cancellation','#guide':'/guides/','#payment':'/pricing/','#explain':'/curated-itineraries/','#compare':'/vip/','#airport':'/faq/','#choose':'/private-experiences/'};
  if(H[location.hash]){location.replace(H[location.hash]);return}
  var L={"#/osaka-highlights":"/meguri/","#/konjaku":"/konjaku/","#/hashigo-local":"/hashigo-local/","#/otakatsu":"/otakatsu/","#/kirameki":"/kirameki/"};
  if(L[location.hash]){location.replace(L[location.hash]);return}
}

/* Open a FAQ item from a link like /faq/#delays */
if(location.hash){var d0=document.getElementById(location.hash.slice(1));if(d0&&d0.tagName==='DETAILS')d0.open=true}

/* Other languages (machine translation via Google). English stays the main version. */
(function(){var m=document.querySelector('.langm');if(!m)return;
 var path=location.pathname,cur=(new URLSearchParams(location.search).get('_x_tr_tl'))||'en';
 if(!/translate\.goog$/.test(location.hostname))cur='en';
 m.querySelectorAll('a[data-tl]').forEach(function(a){var tl=a.getAttribute('data-tl');
  a.href=tl==='en'?'https://ypjapan.com'+path:'https://ypjapan-com.translate.goog'+path+'?_x_tr_sl=en&_x_tr_tl='+tl+'&_x_tr_hl='+tl;
  if(tl===cur)a.setAttribute('aria-current','true')});
 document.addEventListener('click',function(e){if(m.open&&!m.contains(e.target))m.open=false});})();

/* Grand Opening Offer on/off (config.js) */
if(C.showGrandOpeningOffer===false){document.querySelectorAll('[data-promo]').forEach(function(e){e.hidden=true})}


/* Partner referral links: ypjapan.com/?ref=code is remembered for 30 days and added to the booking request */
var REF=(function(){var k='ypj_ref',now=Date.now(),q=(new URLSearchParams(location.search).get('ref')||'').toLowerCase().trim();
 try{if(/^[a-z0-9-]{2,40}$/.test(q)){localStorage.setItem(k,JSON.stringify({r:q,t:now}))}
  var o=JSON.parse(localStorage.getItem(k)||'null');if(o&&now-o.t<2592e6)return o.r;if(o)localStorage.removeItem(k)}
 catch(x){if(/^[a-z0-9-]{2,40}$/.test(q))return q}return ''})();
var REFN=REF?((C.referrers||{})[REF]||REF):'';

/* Scroll reveal */
var els=document.querySelectorAll('section .w > *, .gal figure, .cgrid > *, .tiers > *, .three > div');
els.forEach(function(el){el.classList.add('rv')});
if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.08,rootMargin:'0px 0px -4% 0px'});els.forEach(function(el){io.observe(el)})}

/* Keep the current menu item visible on small screens */
var cur=document.querySelector('.mnav a[aria-current=page]');
if(cur){var n=cur.parentNode;n.scrollLeft=cur.offsetLeft-n.clientWidth/2+cur.offsetWidth/2}

/* ===== Booking request form ===== */
var f=document.getElementById('bk');if(!f)return;
if(REF){var rw=document.getElementById('refw');if(rw){rw.hidden=false;document.getElementById('refn').textContent=REFN}}
var E=f.elements,exp=E.experience,dur=document.getElementById('durw'),vn=document.getElementById('vipnote'),dt=E.date,gn=document.getElementById('gnote');
var COURSES=[].slice.call(E.inspiration.options).map(function(o){return o.value}).filter(Boolean);
var VIP=/VIP/,VIPDUR=[];
function syncExp(){
  var v=exp.value,isVip=VIP.test(v),isNight=v==='Private Night Experience'||v==='Airport Arrival Support'||isVip;
  dur.hidden=isNight;E.duration.disabled=isNight;
  var vd=v==='VIP Day',o=E.duration.options;
  for(var i=0;i<o.length;i++){if(!o[i].getAttribute('data-l'))o[i].setAttribute('data-l',o[i].text);var vt=VIPDUR[i];o[i].text=vd&&vt?vt:o[i].getAttribute('data-l');var off=vd&&(i===0||i===3);o[i].hidden=off;o[i].disabled=off}
  if(vd&&(E.duration.selectedIndex===0||E.duration.selectedIndex===3))E.duration.selectedIndex=2;
  vn.hidden=!isVip;
  var mw=document.getElementById('midw');if(mw)mw.hidden=v!=='VIP Midnight - MAYONAKA';
  var air=v==='Airport Arrival Support',aa=document.getElementById('addair'),fl=document.getElementById('flight');
  aa.hidden=air;fl.hidden=!(air||E.airport_addon.checked);
}
E.airport_addon.addEventListener('change',syncExp);
function syncGuests(){gn.hidden=!(parseInt(E.guests.value,10)>=7)}
exp.addEventListener('change',syncExp);E.guests.addEventListener('input',syncGuests);
/* Prefill from ?experience= */
var q=new URLSearchParams(location.search).get('experience');
if(q){
  var map={'VIP':'VIP Night','KIRAMEKI':'VIP Night','MAYONAKA':'VIP Midnight - MAYONAKA','HASHIGO LOCAL':'Private Night Experience'};
  var pick=map[q]||q;
  if(COURSES.indexOf(q)>-1){E.inspiration.value=q;if(!map[q])pick='Private Day Experience'}
  if(q==='VIP')pick='VIP Night';
  [].slice.call(exp.options).forEach(function(o){if(o.value===pick)exp.value=pick});
  if(q==='Street Food Walk'||q==='OTAKATSU'){E.duration.value=E.duration.options[q==='OTAKATSU'?0:0].value}
  if(/KOMOREBI|KODAI/.test(q))E.area.value='Kyoto';
}
syncExp();syncGuests();

/* Calendar (dates.js) */
var CF=window.YPJ_DATES||{};
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var lead=CF.daysBeforeBooking==null?3:CF.daysBeforeBooking;
function closed(s){var d=new Date(s+'T00:00:00');if(isNaN(d))return true;var t0=new Date();t0.setHours(0,0,0,0);var min=new Date(t0);min.setDate(min.getDate()+lead);var max=new Date(t0);max.setMonth(max.getMonth()+(CF.monthsAhead||12));
  if(d<min||d>max)return true;if((CF.closedWeekdays||[]).indexOf(d.getDay())>-1)return true;if((CF.closedDates||[]).indexOf(s)>-1)return true;
  var r=CF.closedRanges||[];for(var i=0;i<r.length;i++){if(s>=r[i][0]&&s<=r[i][1])return true}return false}
var calEl=document.getElementById('cal'),f0=new Date();f0.setDate(f0.getDate()+lead);var cm=new Date(f0.getFullYear(),f0.getMonth(),1);
dt.min=iso(f0);var mx=new Date();mx.setMonth(mx.getMonth()+(CF.monthsAhead||12));dt.max=iso(mx);
function draw(){var y=cm.getFullYear(),mo=cm.getMonth(),first=new Date(y,mo,1).getDay(),dim=new Date(y,mo+1,0).getDate();
  var mn=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var h='<div class="ch"><button type="button" class="cn" data-d="-1" aria-label="Previous month">&lsaquo;</button><b>'+mn[mo]+' '+y+'</b><button type="button" class="cn" data-d="1" aria-label="Next month">&rsaquo;</button></div><div class="cg">';
  ['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(function(w){h+='<i>'+w+'</i>'});
  for(var i=0;i<first;i++)h+='<span></span>';
  for(var d=1;d<=dim;d++){var s=y+'-'+pad(mo+1)+'-'+pad(d),c=closed(s);h+='<button type="button" class="cd'+(s===dt.value?' on':'')+'" data-s="'+s+'"'+(c?' disabled':'')+' aria-label="'+s+(c?' not available':'')+'">'+d+'</button>'}
  h+='</div><p class="cl"><span class="ok"></span> Available <span class="ng"></span> Not available'+(CF.note?'<br>'+CF.note:'')+'</p>';calEl.innerHTML=h}
calEl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.classList.contains('cn')){cm.setMonth(cm.getMonth()+parseInt(b.getAttribute('data-d'),10));draw();return}
  if(b.hasAttribute('data-s')&&!b.disabled){dt.value=b.getAttribute('data-s');dt.setCustomValidity('');draw()}});
dt.addEventListener('change',function(){var m='';if(dt.value&&closed(dt.value))m='Sorry, this date is not available. Please choose a date marked as available.';dt.setCustomValidity(m);if(dt.value&&!m){var d=new Date(dt.value+'T00:00:00');cm=new Date(d.getFullYear(),d.getMonth(),1)}draw()});
draw();

/* Build the request text */
f.addEventListener('submit',function(e){e.preventDefault();
  if(!f.checkValidity()){f.reportValidity();return}
  var v=function(n){var x=E[n];return x&&x.value&&!x.disabled?x.value.trim():'-'};
  var ints=[].slice.call(f.querySelectorAll('input[name=interests]:checked')).map(function(i){return i.value});
  var isVip=VIP.test(exp.value);
  var ref='YPJ-'+Date.now().toString(36).toUpperCase().slice(-6);
  var t=['Hello YourPrivate Japan, I would like to request an experience.','',
    'Reference: '+ref,
    ].concat(REF?['Referred by: '+REFN+' ('+REF+')','Recommended by: '+v('concierge')]:[]).concat(['Full Name: '+v('name'),'Email: '+v('email'),'Country: '+v('country'),'WhatsApp: '+v('whatsapp'),'',
    'Preferred Date: '+v('date'),'Number of Guests: '+v('guests'),'Preferred Experience: '+v('experience'),
    'Preferred Duration: '+(exp.value==='VIP Midnight - MAYONAKA'?('Start '+v('mid_start')+', '+v('mid_len')):isVip?'Agreed in consultation':exp.value==='Private Night Experience'?'3 hours':exp.value==='Airport Arrival Support'?'-':v('duration')),
    'Guide Language: '+v('language'),'Preferred Area: '+v('area'),'Airport Arrival Support: '+((exp.value==='Airport Arrival Support'||E.airport_addon.checked)?('Yes, '+v('airport')+', flight '+v('flight')+', arrival '+v('arrival')):'No'),'Inspired by: '+v('inspiration'),'Interests: '+(ints.join(', ')||'-'),
    'Estimated Budget: '+v('budget'),'Dietary Requirements: '+v('diet'),'Special Requests: '+v('requests'),'',
    'I understand this is a request, not a confirmed booking.']).join('\n');
  document.getElementById('txt').textContent=t;
  var o=document.getElementById('out');o.style.display='block';o.scrollIntoView({behavior:'smooth',block:'start'});
});
document.getElementById('cp').addEventListener('click',function(){var b=this,t=document.getElementById('txt').textContent;
  function ok(){b.textContent='Copied ✓'}function ng(){b.textContent='Select the text above and copy'}
  try{navigator.clipboard.writeText(t).then(ok,ng)}catch(x){ng()}});
})();
