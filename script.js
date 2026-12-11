(() => {
  'use strict';
  const WHATSAPP_NUMBER = '213699750743';
  const SERVICES = {
    haircut: { name: 'حلاقة الشعر', price: 1500 }, beard: { name: 'تهذيب اللحية', price: 1000 },
    vip: { name: 'تجربة VIP', price: 3500 }, wash: { name: 'غسل الشعر', price: 700 },
    facial: { name: 'تنظيف ونضارة الوجه', price: 1800 }, styling: { name: 'تصفيف وتسريح', price: 800 },
    kids: { name: 'حلاقة أطفال', price: 1200 }, combo: { name: 'باقة شعر ولحية', price: 2200 }
  };
  const $ = (s, root = document) => root.querySelector(s);
  const form = $('#bookingForm');
  const serviceSelect = $('#serviceSelect');
  const priceValue = $('#priceValue');
  const summary = $('#bookingSummary');
  const dateInput = $('#bookingDate');
  const money = n => `${n.toLocaleString('en-US')} دج`;
  const localDate = () => { const d = new Date(); const offset = d.getTimezoneOffset(); return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10); };
  dateInput.min = localDate();
  $('#year').textContent = new Date().getFullYear();

  serviceSelect.addEventListener('change', () => {
    const item = SERVICES[serviceSelect.value];
    priceValue.textContent = item ? money(item.price) : 'اختر خدمة لعرض السعر';
    updateSummary();
  });
  form.addEventListener('input', updateSummary);
  form.addEventListener('change', updateSummary);

  function updateSummary() {
    const data = new FormData(form);
    const item = SERVICES[data.get('service')];
    const date = data.get('date');
    const time = data.get('time');
    if (!item) { summary.innerHTML = '<span>ملخص طلبك</span><p>سيظهر نوع الخدمة والسعر والموعد هنا بعد إدخال البيانات.</p>'; return; }
    summary.innerHTML = `<span>ملخص طلبك</span><p><b>${item.name}</b> · ${money(item.price)}${date ? ` · ${date}` : ''}${time ? ` · ${time}` : ''}</p>`;
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const service = SERVICES[data.get('service')];
    if (!service) { serviceSelect.focus(); return; }
    const date = data.get('date');
    if (date < localDate()) { alert('يرجى اختيار تاريخ اليوم أو تاريخ لاحق.'); dateInput.focus(); return; }
    const ref = `GB-${Date.now().toString().slice(-8)}`;
    const lines = [
      '💈 *GENTLEMAN BARBER — طلب حجز جديد*', '',
      '👤 *معلومات الزبون*', `الاسم: ${data.get('name').trim()}`,
      `رقم الهاتف: ${data.get('phone').trim()}`, `البريد الإلكتروني: ${data.get('email').trim()}`, '',
      '✂️ *تفاصيل الحجز*', `نوع الخدمة: ${service.name}`, `سعر الخدمة: ${money(service.price)}`,
      `تاريخ الحجز: ${date}`, `وقت الحجز: ${data.get('time')}`,
      `رقم الطلب: ${ref}`, `ملاحظات: ${data.get('notes').trim() || 'لا توجد'}`, '',
      `الاشتراك بالعروض والمسابقات: ${data.get('marketing') ? 'نعم، بموافقة اختيارية' : 'لا'}`, '',
      '📌 حالة الطلب: بانتظار تأكيد الصالون.',
      'شكراً لاختياركم Gentleman Barber 🖤'
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.href = url;
  });

  $('#menuToggle').addEventListener('click', () => $('#mainNav').classList.toggle('open'));
  $('#mainNav').addEventListener('click', event => { if (event.target.closest('a')) $('#mainNav').classList.remove('open'); });

  // Any failed remote image is replaced with a branded local SVG data image; no broken-image gaps.
  const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#080808"/><stop offset="1" stop-color="#292013"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="600" cy="365" r="190" fill="none" stroke="#c9a45c" stroke-width="3"/><text x="600" y="350" text-anchor="middle" fill="#e5c887" font-family="Georgia" font-size="100" font-weight="bold">GB</text><path d="M420 430H780" stroke="#c9a45c" stroke-width="3"/><text x="600" y="500" text-anchor="middle" fill="#f3eee5" font-family="Georgia" font-size="34" letter-spacing="8">GENTLEMAN BARBER</text></svg>`;
  const fallback = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(fallbackSvg)}`;
  document.querySelectorAll('img[data-fallback="true"]').forEach(img => {
    img.addEventListener('error', () => { if (img.dataset.fallbackTried) return; img.dataset.fallbackTried = '1'; img.src = fallback; });
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
  });
})();
