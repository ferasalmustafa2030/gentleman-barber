const services = [
  {name:"حلاقة الشعر",price:1500},{name:"تحديد وتهذيب اللحية",price:1000},
  {name:"حلاقة VIP",price:3500},{name:"غسل الشعر",price:700},
  {name:"تنظيف ونضارة الوجه",price:1800},{name:"تصفيف وتسريح",price:800},
  {name:"حلاقة أطفال",price:1200},{name:"باقة شعر ولحية",price:2200}
];
const money = n => new Intl.NumberFormat("fr-FR").format(n) + " دج";
const serviceList = document.getElementById("service-list");
const select = document.getElementById("service-select");
services.forEach((s,i)=>{
  const card=document.createElement("article"); card.className="service-card";
  card.innerHTML=`<span class="number">0${i+1}</span><h3>${s.name}</h3><span class="price">${money(s.price)}</span>`;
  serviceList.appendChild(card);
  const option=document.createElement("option"); option.value=s.name; option.textContent=`${s.name} — ${money(s.price)}`; select.appendChild(option);
});
const priceLabel=document.getElementById("selected-price");
select.addEventListener("change",()=>{const s=services.find(x=>x.name===select.value);priceLabel.textContent=s?`السعر: ${money(s.price)}`:"السعر: —";});
document.getElementById("booking-form").addEventListener("submit",e=>{
  e.preventDefault();
  const f=new FormData(e.currentTarget), s=services.find(x=>x.name===f.get("service"));
  if(!s){priceLabel.textContent="يرجى اختيار الخدمة أولاً.";return;}
  const lines=[
    "طلب حجز جديد — Gentleman Barber","",
    `الاسم: ${f.get("name")}`,`رقم الهاتف: ${f.get("phone")}`,
    `البريد الإلكتروني: ${f.get("email")}`,`الخدمة: ${s.name}`,
    `سعر الخدمة: ${money(s.price)}`,`التاريخ: ${f.get("date")}`,
    `الوقت: ${f.get("time")}`,`ملاحظات: ${f.get("notes")||"لا يوجد"}`,
    `الاشتراك بالعروض والمسابقات: ${f.get("offers")?"نعم، بموافقة اختيارية":"لا"}`,"",
    "يرجى تأكيد توفر الموعد."
  ];
  document.getElementById("form-status").textContent="سيتم فتح واتساب برسالة الحجز الجاهزة.";
  window.open("https://wa.me/213699750743?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener");
});
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
document.querySelectorAll("img").forEach(img=>img.addEventListener("error",()=>{img.src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80";},{once:true}));
