(function(){
var LEGACY={"#/osaka-highlights": "meguri/index.html", "#/konjaku": "konjaku/index.html", "#/hashigo-local": "hashigo-local/index.html", "#/otakatsu": "otakatsu/index.html", "#/kirameki": "kirameki/index.html"};
if(LEGACY[location.hash]){location.replace(LEGACY[location.hash]);return}
var f=document.getElementById('bk');
f.addEventListener('submit',function(e){e.preventDefault();var f=e.target,v=function(n){return f.elements[n].value||'-'};
var ref='YPJ-'+Date.now().toString(36).toUpperCase().slice(-6);var t=['Hello Your Private Japan,','','Reference: '+ref,'Name: '+v('name'),'Email: '+v('email'),'Date: '+v('date'),'Travelers: '+v('pax'),'Tour: '+v('tour'),'City: '+v('city'),'Style: '+v('style'),'Airport pickup: '+(f.elements.pickup.checked?'Yes':'No'),'Religion: '+v('religion'),'Food: '+v('diet'),'Allergies: '+v('allergy'),'Message: '+v('msg')].concat(/HASHIGO/.test(f.elements.tour.value)?['','HASHIGO preferences','Country: '+v('hcountry'),'Drinks: '+v('hdrink'),'Atmosphere: '+v('hatm'),'Guide style: '+v('hguide'),'Budget: '+v('hbud')]:/OTAKATSU/.test(f.elements.tour.value)?['','OTAKATSU preferences','Country: '+v('ocountry'),'Favorites: '+v('ofav'),'Preferred experience: '+v('oexp'),'Shopping budget: '+v('obud')]:/KIRAMEKI/.test(f.elements.tour.value)?['','KIRAMEKI details','Country: '+v('kcountry'),'Special occasion: '+v('koccasion')]:[]).join('\n');
document.getElementById('txt').textContent=t;var o=document.getElementById('out');o.style.display='block';o.scrollIntoView({behavior:'smooth',block:'center'});});
var sel=document.querySelector('select[name=tour]'),hp=document.getElementById('hpref'),op=document.getElementById('opref'),kp=document.getElementById('kpref'),dt=document.querySelector('input[name=date]');

var CF=window.YPJ_DATES||{};
function pad(n){return(n<10?'0':'')+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var YC={today:new Date(),
closed:function(s){var d=new Date(s+'T00:00:00');if(isNaN(d))return true;var t0=new Date();t0.setHours(0,0,0,0);var min=new Date(t0);min.setDate(min.getDate()+(CF.daysBeforeBooking==null?3:CF.daysBeforeBooking));var max=new Date(t0);max.setMonth(max.getMonth()+(CF.monthsAhead||12));
if(d<min||d>max)return true;if((CF.closedWeekdays||[]).indexOf(d.getDay())>-1)return true;if((CF.closedDates||[]).indexOf(s)>-1)return true;
var r=CF.closedRanges||[];for(var i=0;i<r.length;i++){if(s>=r[i][0]&&s<=r[i][1])return true}return false}};
var calEl=document.getElementById('cal'),cur=new Date();cur.setDate(1);
function drawCal(){if(!calEl)return;var y=cur.getFullYear(),mo=cur.getMonth(),first=new Date(y,mo,1).getDay(),dim=new Date(y,mo+1,0).getDate(),sel_=dt&&dt.value;
var mn=['January','February','March','April','May','June','July','August','September','October','November','December'];
var h='<div class="ch"><button type="button" class="cn" data-d="-1" aria-label="Previous month">&lsaquo;</button><b>'+mn[mo]+' '+y+'</b><button type="button" class="cn" data-d="1" aria-label="Next month">&rsaquo;</button></div><div class="cg">';
['Su','Mo','Tu','We','Th','Fr','Sa'].forEach(function(w){h+='<i>'+w+'</i>'});
for(var i=0;i<first;i++)h+='<span></span>';
for(var d=1;d<=dim;d++){var s=y+'-'+pad(mo+1)+'-'+pad(d),c=YC.closed(s);h+='<button type="button" class="cd'+(s===sel_?' on':'')+'" data-s="'+s+'"'+(c?' disabled':'')+' aria-label="'+s+(c?' not available':'')+'">'+d+'</button>'}
h+='</div><p class="cl"><span class="ok"></span> Available <span class="ng"></span> Not available'+(CF.note?'<br>'+CF.note:'')+'</p>';calEl.innerHTML=h}
if(calEl){calEl.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.classList.contains('cn')){cur.setMonth(cur.getMonth()+parseInt(b.getAttribute('data-d'),10));drawCal();return}
if(b.hasAttribute('data-s')&&!b.disabled){dt.value=b.getAttribute('data-s');dt.dispatchEvent(new Event('change'));}});
if(dt){var t0=new Date();t0.setDate(t0.getDate()+(CF.daysBeforeBooking==null?3:CF.daysBeforeBooking));dt.min=iso(t0);var mx=new Date();mx.setMonth(mx.getMonth()+(CF.monthsAhead||12));dt.max=iso(mx);}
var f0=new Date();f0.setDate(f0.getDate()+(CF.daysBeforeBooking==null?3:CF.daysBeforeBooking));cur=new Date(f0.getFullYear(),f0.getMonth(),1);drawCal()}
function kdate(){var m='';if(dt&&dt.value){var d=new Date(dt.value+'T00:00:00').getDay();if(/Cruise Night/.test(sel.value)&&!(d===5||d===6||d===0))m='Cruise Night is for Friday, Saturday and Sunday. Please choose a matching date or select City Lights.';if(/City Lights/.test(sel.value)&&!(d>=1&&d<=4))m='City Lights is for Monday to Thursday. Please choose a matching date or select Cruise Night.'}if(dt&&dt.value&&YC.closed(dt.value))m='Sorry, this date is not available. Please choose a date marked as open in the calendar.';if(dt)dt.setCustomValidity(m)}
function sync(){hp.classList.toggle('on',/HASHIGO/.test(sel.value));op.classList.toggle('on',/OTAKATSU/.test(sel.value));kp.classList.toggle('on',/KIRAMEKI/.test(sel.value));kdate()}
function pick(v){[].slice.call(sel.options).forEach(function(o){if(o.textContent===v)sel.value=o.value});sync()}
if(dt)dt.addEventListener('change',function(){if(dt.value&&!YC.closed(dt.value)){var d=new Date(dt.value+'T00:00:00');cur=new Date(d.getFullYear(),d.getMonth(),1)}drawCal();kdate();dt.reportValidity()});
sel.addEventListener('change',sync);
document.querySelectorAll('[data-book]').forEach(function(a){a.addEventListener('click',function(){pick(a.getAttribute('data-book'))})});
var q=new URLSearchParams(location.search).get('tour');if(q)pick(q);
sync();
// scroll reveal
var els=document.querySelectorAll('section .w > *, .gal figure, .menu > div, .three > div');els.forEach(function(el){el.classList.add('rv')});
if(!('IntersectionObserver' in window)){els.forEach(function(el){el.classList.add('in')})}
else{var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});els.forEach(function(el){io.observe(el)})}
// nav active state
var links=[].slice.call(document.querySelectorAll('#nav a')),map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
if('IntersectionObserver' in window){
var io2=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(l){l.classList.remove('on')});var a=map[x.target.id];if(a){a.classList.add('on');var w=a.parentNode;w.scrollTo({left:a.offsetLeft-w.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}}})},{rootMargin:'-30% 0px -60% 0px'});
Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io2.observe(el)})}
document.querySelectorAll('#nav a[href="#compare"],#nav a[href="#seasons"],#nav a[href="#explain"]').forEach(function(a){a.addEventListener('click',function(){var t=document.querySelector(a.getAttribute('href')),d=t&&(t.tagName==='DETAILS'?t:t.querySelector('details'));if(d)d.open=true})});
document.getElementById('cp').addEventListener('click',function(){var b=this,t=document.getElementById('txt').textContent;try{navigator.clipboard.writeText(t).then(function(){b.textContent='Copied'},function(){b.textContent='Select the text and copy'})}catch(x){b.textContent='Select the text and copy'}});
})();
