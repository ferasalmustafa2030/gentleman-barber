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
  const referralCode=localStorage.getItem("gb_active_referral")||"";
  const orderId="GB-"+Date.now().toString().slice(-8);
  const bookingRecord={id:orderId,name:f.get("name"),phone:f.get("phone"),email:f.get("email"),service:s.name,price:s.price,date:f.get("date"),time:f.get("time"),referralCode,status:"بانتظار تأكيد الصالون"};
  const allBookings=JSON.parse(localStorage.getItem("gb_demo_bookings")||"[]");allBookings.push(bookingRecord);localStorage.setItem("gb_demo_bookings",JSON.stringify(allBookings));
  const lines=[
    "طلب حجز جديد — Gentleman Barber",`رقم الطلب: ${orderId}`,"",
    `الاسم: ${f.get("name")}`,`رقم الهاتف: ${f.get("phone")}`,
    `البريد الإلكتروني: ${f.get("email")}`,`الخدمة: ${s.name}`,
    `سعر الخدمة: ${money(s.price)}`,`التاريخ: ${f.get("date")}`,
    `الوقت: ${f.get("time")}`,`رمز الإحالة: ${referralCode||"حجز مباشر"}`,`ملاحظات: ${f.get("notes")||"لا يوجد"}`,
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


// Referral / partner demo experience. Production tracking requires a shared backend.
(()=>{
  const STORE="gb_demo_partners";
  const read=key=>{try{return JSON.parse(localStorage.getItem(key)||"[]")}catch{return []}};
  const write=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
  const makeCode=name=>name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,5).padEnd(3,"GB")+Math.random().toString(36).slice(2,6).toUpperCase();
  const params=new URLSearchParams(location.search),incoming=params.get("ref");
  if(incoming){localStorage.setItem("gb_active_referral",incoming);const clicks=read("gb_demo_clicks");if(!sessionStorage.getItem("gb_ref_visit_"+incoming)){clicks.push({code:incoming,at:new Date().toISOString()});write("gb_demo_clicks",clicks);sessionStorage.setItem("gb_ref_visit_"+incoming,"1");}}
  const form=document.getElementById("partner-form"),dash=document.getElementById("partner-dashboard");if(!form||!dash)return;
  let current=localStorage.getItem("gb_demo_current_partner")||"";
  const partners=()=>read(STORE);
  const active=()=>partners().find(p=>p.code===current);
  const show=()=>{const p=active();if(!p){dash.hidden=true;return;}dash.hidden=false;document.getElementById("partner-welcome").textContent="مرحباً "+p.name+" — هذه لوحة تجريبية على هذا الجهاز.";
    const link=location.origin+location.pathname+"?ref="+encodeURIComponent(p.code)+"#booking";document.getElementById("partner-link").textContent=link;
    document.getElementById("partner-qr").src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data="+encodeURIComponent(link);
    const clicks=read("gb_demo_clicks").filter(x=>x.code===p.code).length;
    const bookings=read("gb_demo_bookings").filter(x=>x.referralCode===p.code);
    document.getElementById("stat-clicks").textContent=clicks;document.getElementById("stat-bookings").textContent=bookings.length;
    document.getElementById("stat-approved").textContent=bookings.filter(x=>x.status==="معتمد").length;
    document.getElementById("stat-earnings").textContent=bookings.filter(x=>x.status==="معتمد").reduce((n,x)=>n+(x.commission||0),0).toLocaleString("fr-FR")+" دج";
    const rows=document.getElementById("partner-booking-rows");rows.innerHTML=bookings.length?bookings.map(b=>`<tr><td>${b.id}</td><td>${b.date}</td><td>${b.service}</td><td>${b.status}</td></tr>`).join(""):'<tr><td colspan="4">لا توجد إحالات مسجلة بعد.</td></tr>';
  };
  form.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(form);if(!f.get("partnerAgree"))return;
    const list=partners();let p=list.find(x=>x.email.toLowerCase()===String(f.get("partnerEmail")).toLowerCase());
    if(!p){p={name:f.get("partnerName"),phone:f.get("partnerPhone"),email:f.get("partnerEmail"),code:makeCode(f.get("partnerName")),createdAt:new Date().toISOString()};list.push(p);write(STORE,list);}
    current=p.code;localStorage.setItem("gb_demo_current_partner",current);document.getElementById("partner-status").textContent="تم إنشاء حسابك التجريبي ورابطك الخاص.";show();dash.scrollIntoView({behavior:"smooth",block:"start"});
  });
  const copy=()=>{const p=active();if(!p)return;const link=location.origin+location.pathname+"?ref="+p.code+"#booking";navigator.clipboard?.writeText(link).then(()=>alert("تم نسخ رابط الإحالة"),()=>prompt("انسخ رابط الإحالة:",link));};
  document.getElementById("partner-copy")?.addEventListener("click",copy);
  document.getElementById("partner-share")?.addEventListener("click",()=>{const p=active();if(!p)return;const url=location.origin+location.pathname+"?ref="+p.code+"#booking";if(navigator.share)navigator.share({title:"Gentleman Barber",text:"احجز تجربتك لدى Gentleman Barber عبر رابط الدعوة الخاص بي",url}).catch(()=>{});else copy();});
  if(current)show();
})();
