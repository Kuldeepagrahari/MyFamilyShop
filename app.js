const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],pic=id=>'img/'+id+(/^b/.test(id)||/^c(9|1[0-4])$/.test(id)?'.jpg':'.webp')
let hi=navigator.language.startsWith('hi'),slide=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer,tab=0,expanded=false,filtered=[]
try{if(localStorage.gaurisha)hi=localStorage.gaurisha==='hi'}catch{}
const t=(a,b)=>hi?b:a
const copy=all('[data-hi]').map(e=>[e,e.innerText,e.dataset.hi])
all('.maps').forEach(a=>{a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Gaurisha Plywood Hardwares Electronics Patel Chauraha Purkhash Road Saray Ankil Uttar Pradesh 212216');a.target='_blank';a.rel='noopener'})
const dialog=$('#detail')
const slides=[
['hero0','Room doors','कमरे के दरवाज़े',0],
['hero1','Plywood','प्लाईवुड',1],
['b0','Furniture fittings','फर्नीचर का सामान',19],
['b1','Laminates','लैमिनेट',2],
['b3','Bathroom doors','बाथरूम के दरवाज़े',15],
['b4','Entrance gates','मुख्य गेट',16],
['b5','Kitchen doors','किचन के दरवाज़े',17],
['hero2','Door handles','दरवाज़े के हैंडल',3],
['b6','LED bulbs','एलईडी बल्ब',13],
['b7','Ceiling fans','छत के पंखे',9],
['c11','Farrata fans','फर्राटा पंखे',11],
['b8','Electrical wires','बिजली के तार',14],
['b9','Doorbells','डोर बेल',12],
['b14','Table fans','टेबल पंखे',21],
['b12','Toilet seats','टॉयलेट सीट',18],
['b13','Toilet cleaners','टॉयलेट क्लीनर',20]]
const duration=2000
let popupSlide=0,firstRun=true
const titleOf=s=>t(s[1],s[2])
const hero=$('.images')
hero.innerHTML=slides.map((s,i)=>'<img alt="" class="'+(i===0?'on':'')+(['c11','b12','b13','b14'].includes(s[0])?' stand':'')+'" src="'+pic(s[0])+'" '+(i?'fetchpriority="low"':'fetchpriority="high"')+'>').join('')
const zoom=document.createElement('button')
zoom.className='zoom'
zoom.onclick=()=>previewHero(slide)
$('#home').append(zoom)
function schedule(){
 clearTimeout(timer)
 if(!paused&&!document.hidden&&!dialog.open)timer=setTimeout(()=>{firstRun=false;show(slide+1)},duration+(firstRun?1850:0))
}
function show(n){
 slide=(n+slides.length)%slides.length
 const s=slides[slide]
 all('.images img').forEach((e,i)=>e.classList.toggle('on',i===slide))
 $('h1').innerHTML=t('Strength meets<br><em>beauty.</em>','मज़बूती भी,<br><em>खूबसूरती भी।</em>')
 $('#lead').textContent=t('प्लाईवुड, दरवाज़े, फिटिंग्स और बिजली का सामान।','Plywood, doors, fittings & electricals')
 $('#steps').innerHTML='<span>'+String(slide+1).padStart(2,'0')+'</span><div class="meter"><i></i></div><span>'+slides.length+'</span>'
 $('#slideName').textContent=titleOf(s)
 zoom.innerHTML='<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/></svg><span>'+titleOf(s)+'</span>'
 zoom.setAttribute('aria-label',t('Enlarge ','बड़ा देखें ')+titleOf(s))
 $('#pause').textContent=paused?'▶':'Ⅱ'
 $('#pause').setAttribute('aria-label',paused?t('Play','चलाएँ'):t('Pause','रोकें'))
 $('#home').classList.toggle('paused',paused)
 $('.meter i').style.animationDelay=firstRun?'1.85s':'0s'
 schedule()
}
function previewHero(n){
 popupSlide=(n+slides.length)%slides.length
 const s=slides[popupSlide],name=titleOf(s)
 clearTimeout(timer)
 dialog.classList.add('wide')
 openDetail('<div class="display full"><img src="'+pic(s[0])+'" alt="'+name+'"><button aria-label="Previous" class="turn left">‹</button><button aria-label="Next" class="turn right">›</button></div><div class="photoInfo"><div><strong>'+name+'</strong><small>'+t('Illustrative design','उदाहरण के लिए डिज़ाइन')+' · '+(popupSlide+1)+' / '+slides.length+'</small></div><button class="btn gold">'+t('View products','सामान देखें')+' →</button></div>')
 $('.left').onclick=()=>previewHero(popupSlide-1)
 $('.right').onclick=()=>previewHero(popupSlide+1)
 $('.photoInfo button').onclick=()=>{
 dialog.classList.remove('wide')
 product(s[3])
 }
}
dialog.addEventListener('close',()=>{dialog.classList.remove('wide');firstRun=false;show(slide)})
document.addEventListener('visibilitychange',schedule)
$('#home').addEventListener('click',e=>{if(!e.target.closest('a,button,.controls'))previewHero(slide)})
$('#prev').onclick=()=>{firstRun=false;show(slide-1)}
$('#next').onclick=()=>{firstRun=false;show(slide+1)}
$('#pause').onclick=()=>{firstRun=false;paused=!paused;show(slide)}
const products=[
['Room doors','कमरे के दरवाज़े','Decorative, membrane and metal doors','डिज़ाइनर, मेम्ब्रेन और लोहे के दरवाज़े','room darwaza gate darwaje door steel wooden flush पल्ला गेट लोहा',1],
['Plywood','प्लाईवुड','Ply boards and sheet materials','प्लाई बोर्ड और शीट','ply board furniture plai प्लाईवुड बोर्ड शटरिंग',4],
['Laminates','लैमिनेट','Compare four sample finishes','चार रंग और डिज़ाइन देखें','sunmica mica sunmaika सनमाइका माइका walnut oak marble sage'],
['Door handles','दरवाज़े के हैंडल','Lever handles and long pulls','लीवर और लंबे हैंडल','hardware brass kundi handle pull हार्डवेयर कुंडी'],
['Furniture handles','फर्नीचर हैंडल','For drawers, cupboards and kitchens','दराज़, अलमारी और किचन के लिए','cabinet knobs drawer pull fitting hardware अलमारी दराज'],
['Screws','स्क्रू','Wood screws and furniture fixings','लकड़ी और फर्नीचर के पेंच','screw fasteners hardware पेच पेंच keel'],
['Fevicol SH','फेविकोल SH','Wood adhesive in different pack sizes','अलग-अलग वज़न में लकड़ी का गोंद','glue fevicol favicol adhesive फेवीकोल फेविकोल गोंद 250 g 500 g 1 kg 2 kg 5 kg'],
['Metal doors & frames','लोहे के दरवाज़े और चौखट','Metal gate and frame designs','गेट और चौखट के डिज़ाइन','steel iron gate chaukhat loha',2],
null,
["Basic ceiling fans","सादे छत के पंखे","Genuine fans from trusted brands at affordable prices.","भरोसेमंद कंपनियों के असली पंखे किफ़ायती दाम पर।","roof fan fans ceiling basic pankha pankhe chhat छत पंखा पंखे"],
["Premium ceiling fans","प्रीमियम छत के पंखे","Genuine fans from trusted brands at affordable prices.","भरोसेमंद कंपनियों के असली पंखे किफ़ायती दाम पर।","roof fan fans ceiling premium designer pankha pankhe chhat छत पंखा पंखे"],
["Farrata fans","फर्राटा पंखे","Genuine fans from trusted brands at affordable prices.","भरोसेमंद कंपनियों के असली पंखे किफ़ायती दाम पर।","farrata farata pedestal stand fan cooler pankha pankhe पंखा फराटा स्टैंड"],
["Doorbells","डोर बेल","Door chimes and push buttons","दरवाज़े की घंटी और बटन","bell door bell ghanti घंटी डोरबेल"],
["LED bulbs","एलईडी बल्ब","Call to check available wattages and fittings.","वॉट और होल्डर का प्रकार जानने के लिए कॉल करें।","bulb bulbs led lights रोशनी लाइट बल्ब"],
["Electrical wires","बिजली के तार","Ask about wire sizes, colours and coil lengths.","तार के साइज़, रंग और बंडल की लंबाई के लिए पूछें।","wire wires cable taar bijli केबल वायर तार"]]
products.push(
['Bathroom doors','बाथरूम के दरवाज़े','Compare styles for bathrooms and washrooms.','बाथरूम के लिए डिज़ाइन देखें।','washroom bathroom door toilet स्नानघर'],
['Entrance gates','मुख्य गेट','Metal gate designs for your entrance.','घर के लिए लोहे के गेट के डिज़ाइन।','gate entrance steel door लोहे का गेट',2],
['Kitchen doors','किचन के दरवाज़े','Wood and glass design ideas for the kitchen.','रसोई के लिए लकड़ी और काँच के डिज़ाइन।','kitchen door rasoi रसोई'],
['Toilet seats','टॉयलेट सीट','Ask about the right shape and size for your toilet.','अपनी ज़रूरत के अनुसार आकार और साइज़ पूछें।','toiletries sanitaryware toilet seat commode कमोड शौचालय'],
['Furniture fittings','फर्नीचर का सामान','Hinges, handles, screws and wood glue.','कब्ज़े, हैंडल, पेंच और लकड़ी का गोंद।','furniture making manufacturing hardware hinges कब्जा'])
const photo=i=>pic(({15:'b3',16:'b4',17:'b5',18:'b12',19:'b0',20:'b13',21:'b14'})[i]||'c'+i)
products.push(
 ['Toilet cleaners','टॉयलेट क्लीनर','Call for available pack sizes.','पैक का साइज़ जानने के लिए फ़ोन करें।','toiletries cleaner सफाई सफ़ाई क्लीनर'],
 ['Table fans','टेबल पंखे',products[9][2],products[9][3],'desk fan fans table pankha pankhe मेज पंखा'])
const groups=[
 ['Plywood','प्लाईवुड',[1],'hero1'],
 ['Doors','दरवाज़े',[0,15,16,17,7,3],'hero0'],
 ['Electricals & Electronics','बिजली का सामान',[14,13,12],'b8'],
 ['Sanitary ware & cleaners','सैनिटरी सामान और सफ़ाई उत्पाद',[18,20],'b12'],
 ['Fans','पंखे',[11,9,10,21],'b7'],
 ['Furniture making items','फर्नीचर बनाने का सामान',[19,4,5,6,2],'b0']
]
let category=-1
const grid=$('#cards'),query=$('#q')
function browse(n){
 category=n
 query.value=''
 cards()
 $('#products').scrollIntoView({block:'start'})
 const target=n<0?grid.querySelector('button'):$('#backCats')
 target?.focus({preventScroll:true})
}
function cards(){
 const q=query.value.toLowerCase().trim()
 const overview=!q&&category<0
 query.setAttribute('aria-label',t('Search products','सामान खोजें'))
 grid.innerHTML=overview?groups.map(([en,h,ids,image],n)=>
 '<button class="card department" data-group="'+n+'"><div><img loading="lazy" src="'+pic(image)+'" alt=""></div><span><b>↗</b>'+t(en,h)+'<small>'+t(h,en)+'</small></span></button>').join(''):''
 if(overview){
  all('.department').forEach(b=>b.onclick=()=>browse(+b.dataset.group))
  $('#empty').hidden=true
  return
 }
 const ids=q?groups.flatMap(([en,h,items])=>items.filter(i=>q.split(/\s+/).every(w=>(en+' '+h+' '+products[i].join(' ')).toLowerCase().includes(w)))):groups[category][2]
 $('#empty').hidden=!!ids.length
 if(!ids.length)return
 const name=q?t('Search results','खोज के नतीजे'):t(...groups[category])
 grid.innerHTML='<div class="categoryTitle"><button class="choice" id="backCats">← '+t('All categories','सभी श्रेणियाँ')+'</button><h3>'+name+'</h3></div>'+
 (category===4?'<p class="fanNote">'+t(products[9][2],products[9][3])+'</p>':'')+
 ids.map(i=>{const p=products[i];return '<button class="card" data-id="'+i+'"><div><img loading="lazy" src="'+photo(i)+'" alt=""></div><span><b>↗</b>'+t(p[0],p[1])+'<small>'+t(p[1],p[0])+'</small></span></button>'}).join('')
 $('#backCats').onclick=()=>browse(-1)
 all('.card').forEach(b=>b.onclick=()=>product(+b.dataset.id))
}
query.oninput=()=>{category=-1;cards()}
$('#clear').onclick=()=>browse(-1)
function openDetail(html){clearTimeout(timer);$('#inner').innerHTML=html;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
const finishes=['Oak','Marble','Sage','Walnut']
function product(i){
 const p=products[i],options=[
 [t('Decorative','डिज़ाइनर'),t('Metal','लोहा'),t('Packaged','पैक्ड')],
 [],finishes,[t('Lever','लीवर'),t('Long pull','लंबा हैंडल')],[t('Gold finish','सुनहरा'),t('Black finish','काला')],['½″','¾″','1″','1½″','2″'],['250 g','500 g','1 kg','2 kg','5 kg'],[],[t('Switch','स्विच'),t('Socket','सॉकेट')]][i]||[]
 let list=options.map((o,j)=>'<button class="choice" data-n="'+j+'">'+o+'</button>').join('')
 openDetail('<div class="display"><img src="'+photo(i)+'" alt="'+p[0]+'"></div><div class="detailBody"><h3>'+t(p[0],p[1])+'</h3><p>'+t(p[2],p[3])+'</p>'+list+'<p id="question" aria-live="polite"></p>'+(p[5]?'<button id="real" class="btn dark">'+t('See shop photos','दुकान की फोटो देखें')+' →</button>':'')+'<a class="btn gold" href="tel:+919956874402">'+t('Call for price','भाव पूछें')+' · 99568 74402</a></div>')
 if(i===9||i===10){
 const entries=document.createElement('div')
 for(const n of [9,10]){
 const btn=document.createElement('button')
 btn.textContent=t(n===9?'Basic':'Premium',n===9?'सादा':'प्रीमियम')
 btn.className='choice'+(n===i?' on':'')
 btn.setAttribute('aria-pressed',n===i)
 btn.onclick=()=>product(n)
 entries.append(btn)
 }
 $('#question').before(entries)
 }
 let selected=0
 function choose(n){
 selected=n
 all('.choice[data-n]').forEach((b,j)=>{b.classList.toggle('on',j===n);b.setAttribute('aria-pressed',j===n)})
 if(i===2){let im=$('.display img');im.style.objectFit='cover';im.style.objectPosition=['5%','34%','63%','94%'][n]+' center';im.style.width='100%';im.style.height='100%';im.style.transform='scale(3.5)';im.style.transformOrigin=['14%','37%','61%','84%'][n]+' 55%';im.parentNode.style.cssText='overflow:hidden;height:30vh;aspect-ratio:1;max-width:100%;margin:auto';im.alt=finishes[n]}
 $('#question').textContent=(options[n]?options[n]+' · ':'')+t('Sample only. Please confirm the exact design, size and stock by phone.','यह उदाहरण है। सही डिज़ाइन, साइज़ और उपलब्धता फ़ोन पर पूछें।')
 }
 choose(0);all('.choice[data-n]').forEach((b,n)=>b.onclick=()=>choose(n))
 if($('#real'))$('#real').onclick=()=>{dialog.close();setTab(i===0?selected+1:p[5]);$('#gallery').scrollIntoView()}
}
const albums=[['All','सभी'],['Decorative doors','डिज़ाइनर दरवाज़े'],['Metal doors','लोहे के दरवाज़े'],['Packaged doors','पैक्ड दरवाज़े'],['Plywood & sheets','प्लाई और शीट'],['Stockroom','गोदाम'],['Shop','दुकान']]
let photos=[2,5,3,6,6,7].flatMap((n,j)=>Array.from({length:n},(_,k)=>({src:pic('s'+j+(j?k:k+1)),cat:j||6})))
function setTab(n){tab=n;expanded=false;gallery()}
function gallery(){
 filtered=photos.filter(f=>!tab||f.cat===tab)
 $('#tabs').innerHTML=albums.map((a,i)=>'<button aria-pressed="'+(i===tab)+'" class="'+(i===tab?'on':'')+'">'+t(...a)+'</button>').join('')
 all('#tabs button').forEach((b,i)=>b.onclick=()=>setTab(i))
 $('#photos').innerHTML=filtered.slice(0,expanded?29:8).map((f,i)=>'<button><img loading="lazy" src="'+f.src+'" alt="'+t(...albums[f.cat])+' '+(i+1)+'"></button>').join('')
 all('#photos button').forEach((b,i)=>b.onclick=()=>view(i))
 $('#more').hidden=filtered.length<=8
 $('#more').textContent=expanded?t('Show fewer','कम दिखाएँ'):t('View all 29 photos','सभी 29 तस्वीरें देखें')
}
$('#more').onclick=()=>{expanded=!expanded;gallery();if(!expanded)$('#gallery').scrollIntoView()}
let current=0
function view(i){
 current=(i+filtered.length)%filtered.length
 let f=filtered[current],title=t(...albums[f.cat])
 openDetail('<div class="display full"><img src="'+f.src+'" alt="'+title+'"><button aria-label="Previous" class="turn left">‹</button><button aria-label="Next" class="turn right">›</button></div><div class="caption">'+title+' · '+(current+1)+' / '+filtered.length+'</div>')
 $('.left').onclick=()=>view(current-1);$('.right').onclick=()=>view(current+1)
}
dialog.onkeydown=e=>{if(dialog.classList.contains('wide')){if(e.key==='ArrowLeft'||e.key==='ArrowRight')previewHero(popupSlide+(e.key==='ArrowLeft'?-1:1));return}if($('.full')&&['ArrowLeft','ArrowRight'].includes(e.key))view(current+(e.key==='ArrowLeft'?-1:1))}
function render(){
 document.documentElement.lang=hi?'hi':'en'
 copy.forEach(([e,en,h])=>e.textContent=t(en,h))
 $('#lang').textContent=t('हिन्दी','English')
 $('.tools .social').setAttribute('aria-label',t('Gaurisha on Facebook','फ़ेसबुक पर गौरीशा'))
 $('.tools .btn').setAttribute('aria-label',t('Call shop','कॉल करें'))
 show(slide);cards();gallery()
}
$('#lang').onclick=()=>{hi=!hi;try{localStorage.gaurisha=hi?'hi':'en'}catch{}render()}
onScroll();function onScroll(){let active=all('section').filter(s=>s.getBoundingClientRect().top<innerHeight*.45).pop();if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)active=$('#visit');all('nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+active?.id))}
addEventListener('scroll',onScroll,{passive:true});render()

