const perfumes=[
 {name:'Emaron',ar:'إيمارون',type:'رجالي',line:'انتعاش اليوسفي ودفء الصندل',summary:'كمثرى مسكّرة وتفاح أخضر، يهدأ انتعاشهما مع اللافندر ويترك الصندل أثرًا كريميًا ناعمًا.',notes:['ماندرين منعش، كمثرى مسكّرة، ولمسة تفاح أخضر','لافندر ناعم، فانيليا خفيفة جدًا، وتونكا','صندل كريمي، أمبروكسان، مسك أبيض، وكشميران']},
 {name:'Velora',ar:'فيلورا',type:'نسائي',line:'رقة الياسمين ودفء العنبر',summary:'تلتقي الكمثرى بالفلفل الوردي، ثم يتفتح الياسمين وزهر البرتقال على قاعدة من الفانيليا والعنبر.',notes:['فلفل وردي خفيف، كمثرى، وبرغموت','ياسمين سامباك، زهر البرتقال، وورد ناعم','فانيليا كريمية، عنبر دافئ، مسك أبيض، خشب صندل، لمسة باتشولي، ولمسة جلد ناعمة جدًا']}
]
const price=599,original=849,phone='201027748494'
const $=s=>document.querySelector(s), dialog=$('dialog'), panel=$('#panel')
const photo=(i,box=false)=>'assets/'+perfumes[i].name.toLowerCase()+(box?'-box':'')+'.webp'
const cost='<div class="cost"><strong>'+price+' <small>جنيه</small></strong><del>'+original+' جنيه</del></div>'
const actions=i=>`<div class="actions"><button class="buy" data-add="${i}"><svg><use href="#bag"/></svg>أضف للحقيبة</button><button class="more" data-info="${i}">تفاصيل العطر <span>←</span></button></div>`
let current=0, cart=[0,0]
try{const saved=JSON.parse(localStorage.danala);if(Array.isArray(saved)&&saved.length===2&&saved.every(n=>Number.isInteger(n)&&n>=0&&n<=99))cart=saved}catch{}
function count(){
 $('#count').textContent=cart[0]+cart[1]
 try{localStorage.danala=JSON.stringify(cart)}catch{}
}
function select(i){
 current=i
 const p=perfumes[i]
 $('#hero').classList.toggle('rose',!!i)
 $('#portrait').src=photo(i)
 $('#portrait').alt='زجاجة '+p.ar
 $('#number').textContent='0'+(i+1)
 document.querySelectorAll('[data-select]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.select)===i))
 $('.copy').innerHTML=`<div class="label">عطر ${p.type}　 ·　 100 مل</div><h1>${p.name}</h1><h3>${p.line}</h3><p>${p.summary}</p>${cost}${actions(i)}`
}
$('.grid').innerHTML=perfumes.map((p,i)=>`<article><button class="pack" data-info="${i}"><img loading="lazy" src="${photo(i,true)}" alt="${p.ar} مع العبوة"></button><div class="meta">${p.ar}　·　${p.type}　·　100 مل</div><h3>${p.name}</h3><p>${p.line}</p>${cost}${actions(i)}</article>`).join('')
function show(html){
 panel.innerHTML=html
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function info(i){
 const p=perfumes[i]
 show(`<div class="details"><button class="zoom" data-zoom="${i}" aria-label="عرض صورة العبوة"><img src="${photo(i)}" alt="${p.ar}"><small>تبديل الصورة ⇄</small></button><div><h2 id="heading">${p.name}</h2>${p.ar} · عطر ${p.type} · 100 مل
 ${p.notes.map((n,j)=>'<h4>'+['الافتتاحية','القلب','القاعدة'][j]+'</h4>'+n).join('')}${cost}<button class="buy" data-add="${i}">أضف للحقيبة</button></div></div>`)
}
function basket(){
 let total=cart[0]+cart[1], message=['مرحبًا دانالا، أرغب في طلب']
 let rows=cart.map((n,i)=>{
 if(!n)return ''
 message.push(perfumes[i].name+' 100 مل × '+n+' = '+n*price+' جنيه')
 return `<div class="row"><img src="${photo(i)}" alt=""><div>${perfumes[i].name} · 100 مل<div class="qty"><button aria-label="زيادة" data-plus="${i}" ${n===99?'disabled':''}>+</button>${n}<button aria-label="تقليل" data-minus="${i}">−</button></div></div><div>${n*price} جنيه<br><button data-remove="${i}">حذف</button></div></div>`
 }).join('')
 message.push('إجمالي العطور '+total*price+' جنيه. ممكن تأكيد التوفر وتكلفة الشحن؟')
 show('<h2 id="heading">حقيبة التسوق</h2>'+(total?rows+`<h4>وفّرت ${total*(original-price)} جنيه</h4><h3>الإجمالي قبل الشحن　${total*price} جنيه</h3><p>هنفتح واتساب برسالة جاهزة. ابعتها لتأكيد الطلب ومصاريف الشحن.</p><a class="buy" target="_blank" rel="noopener" href="https://wa.me/${phone}?text=${encodeURIComponent(message.join('\n'))}">متابعة الطلب على واتساب ←</a>`:'<p>حقيبتك فارغة</p>')+'<button class="continue">متابعة التسوق</button>')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b)return
 const d=b.dataset
 $('nav').classList.toggle('open',b.matches('.menu')&&!$('nav').classList.contains('open'))
 $('.menu').setAttribute('aria-expanded',$('nav').classList.contains('open'))
 if('select' in d)select(+d.select)
 if('switch' in d)select(1-current)
 if('info' in d)info(+d.info)
 if('zoom' in d){const img=b.querySelector('img');img.src=photo(+d.zoom,!img.src.includes('-box'))}
 if(b.matches('.close,.continue'))dialog.close()
 if('add' in d||'plus' in d||'minus' in d||'remove' in d||b.matches('.basket')){
 const i=d.add??d.plus??d.minus??d.remove
 if(i!==undefined)cart[i]='remove' in d?0:Math.min(99,cart[i]+('minus' in d?-1:1))
 count();basket()
 }
})
dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()})
count();select(0)
