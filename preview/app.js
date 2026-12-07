const PRODUCTS=[{"id": "sage", "name": "إسدال سيج", "desc": "شيك للخروج", "price": 950}, {"id": "cream", "name": "إسدال كريمي", "desc": "خفيف للصيف", "price": 890}, {"id": "olive", "name": "إسدال زيتي", "desc": "قماش كريب فاخر", "price": 1100}, {"id": "sand", "name": "إسدال رملي", "desc": "مناسب للشغل والخروج", "price": 980}, {"id": "mocha", "name": "إسدال موكا", "desc": "تفصيل واسع مريح", "price": 1050}, {"id": "night", "name": "إسدال ليلي", "desc": "للمناسبات", "price": 1200}];
const WA="201501509094";
const cart=()=>{let c={};try{c=JSON.parse(localStorage.getItem("ruh-cart")||"{}")}catch(e){}
return Object.fromEntries(Object.entries(c).filter(([k,q])=>{const [id,z]=k.split("|");return z==="one"&&q>0&&PRODUCTS.some(p=>p.id===id)}))};
const save=c=>{localStorage.setItem("ruh-cart",JSON.stringify(c));badge()};
function badge(){const n=Object.values(cart()).reduce((a,b)=>a+b,0);document.querySelectorAll(".cb").forEach(e=>e.textContent=n)}
function toast(html){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";t.setAttribute("role","status");document.body.appendChild(t)}t.innerHTML=html;clearTimeout(t.h);t.h=setTimeout(()=>t.remove(),4000)}
function add(id){const c=cart(),k=id+"|one";c[k]=(c[k]||0)+1;save(c);toast('تمت الإضافة <a href="cart.html">روحي للسلة</a>')}
function qty(k,d){const c=cart();c[k]=d?(c[k]||0)+d:0;if(c[k]<=0)delete c[k];save(c);renderCart()}
const lines=()=>Object.entries(cart()).map(([k,q])=>{const [id,z]=k.split("|");const p=PRODUCTS.find(x=>x.id===id);return {k,id,z,q,p,sum:p.price*q}});
const card=p=>`<a class="card" href="product.html?id=${p.id}"><img src="img/${p.id}.svg" alt=""><h3>${p.name}</h3><p>${p.desc}</p><b>${p.price} ج.م</b></a>`;
function renderGrid(el,list){document.getElementById(el).innerHTML=list.map(card).join("")}
function renderProduct(){const id=new URLSearchParams(location.search).get("id")||"sage";const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0];
document.getElementById("pd").innerHTML=`<img src="img/${p.id}.svg" alt=""><div><h1>${p.name}</h1><p class="price">${p.price} ج.م</p><p>${p.desc}. قماش مريح، تفصيل أنيق، مناسب للصلاة والخروج.</p><p>مقاس واحد</p><button class="btn" onclick="add('${p.id}')">أضف للسلة</button></div>`}
function renderCart(){const L=lines();
document.getElementById("cart").innerHTML=L.map(l=>`<div class="row"><img src="img/${l.id}.svg" alt=""><span>${l.p.name}<br><button onclick="qty('${l.k}',-1)" aria-label="تقليل">−</button> ${l.q} <button onclick="qty('${l.k}',1)" aria-label="زيادة">+</button> <button onclick="qty('${l.k}',0)">حذف</button></span><b>${l.sum} ج.م</b></div>`).join("")||"<p>السلة فاضية.</p>";
document.getElementById("total").textContent=L.reduce((a,l)=>a+l.sum,0)}
function order(e){e.preventDefault();const L=lines(),f=e.target;if(!L.length)return toast("السلة فاضية");
const m=["طلب جديد من موقع روح",...L.map(l=>`- ${l.p.name} × ${l.q} = ${l.sum} ج.م`),`الإجمالي: ${L.reduce((a,l)=>a+l.sum,0)} ج.م`,`الاسم: ${f.n.value}`,`العنوان: ${f.a.value}`,"الدفع: عند الاستلام أو إنستاباي"].join("\n");
location.href=`https://wa.me/${WA}?text=${encodeURIComponent(m)}`}
badge();
