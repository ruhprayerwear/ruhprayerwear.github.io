const PRODUCTS=[{"id": "sage", "name": "إسدال سيج", "desc": "شيك للخروج", "price": 950}, {"id": "cream", "name": "إسدال كريمي", "desc": "خفيف للصيف", "price": 890}, {"id": "olive", "name": "إسدال زيتي", "desc": "قماش كريب فاخر", "price": 1100}, {"id": "sand", "name": "إسدال رملي", "desc": "مناسب للشغل والخروج", "price": 980}, {"id": "mocha", "name": "إسدال موكا", "desc": "تفصيل واسع مريح", "price": 1050}, {"id": "night", "name": "إسدال ليلي", "desc": "للمناسبات", "price": 1200}];
const WA="201501509094";
const cart=()=>JSON.parse(localStorage.getItem("ruh-cart")||"{}");
const save=c=>{localStorage.setItem("ruh-cart",JSON.stringify(c));badge()};
function badge(){const n=Object.values(cart()).reduce((a,b)=>a+b,0);document.querySelectorAll(".cb").forEach(e=>e.textContent=n)}
function add(id){const c=cart();c[id]=(c[id]||0)+1;save(c);alert("تمت الإضافة للسلة")}
const card=p=>`<a class="card" href="product.html?id=${p.id}"><img src="img/${p.id}.svg" alt=""><h3>${p.name}</h3><p>${p.desc}</p><b>${p.price} ج.م</b></a>`;
function renderGrid(el,list){document.getElementById(el).innerHTML=list.map(card).join("")}
function renderProduct(){const id=new URLSearchParams(location.search).get("id")||"sage";const p=PRODUCTS.find(x=>x.id===id)||PRODUCTS[0];
document.getElementById("pd").innerHTML=`<img src="img/${p.id}.svg" alt=""><div><h1>${p.name}</h1><p class="price">${p.price} ج.م</p><p>${p.desc}. قماش مريح، تفصيل أنيق، مناسب للصلاة والخروج.</p><div class="sizes"><span>S</span><span>M</span><span class="on">L</span><span>XL</span></div><button class="btn" onclick="add('${p.id}')">أضف للسلة</button></div>`}
function renderCart(){const c=cart();let t=0;const rows=Object.entries(c).map(([id,q])=>{const p=PRODUCTS.find(x=>x.id==id);t+=p.price*q;return `<div class="row"><img src="img/${id}.svg" alt=""><span>${p.name} × ${q}</span><b>${p.price*q} ج.م</b></div>`}).join("");
document.getElementById("cart").innerHTML=rows||"<p>السلة فاضية.</p>";document.getElementById("total").textContent=t;}
function order(e){e.preventDefault();const c=cart();const f=e.target;let m="طلب جديد من موقع روح%0A";Object.entries(c).forEach(([id,q])=>{const p=PRODUCTS.find(x=>x.id==id);m+=`- ${p.name} × ${q}%0A`});
m+=`الاسم: ${f.n.value}%0Aالعنوان: ${f.a.value}%0Aالدفع: عند الاستلام أو إنستاباي`;location.href=`https://wa.me/${WA}?text=${m}`}
badge();