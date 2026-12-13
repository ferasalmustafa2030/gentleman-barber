GENTLEMAN BARBER — UPDATED WEBSITE PACKAGE

Files:
- index.html : full Arabic landing page, services, gallery, booking, contact and partner/referral area.
- style.css  : responsive classic-modern dark and silver/gold styling.
- script.js  : service prices, booking message to WhatsApp, referral link generation and demo partner dashboard.

Existing business details retained:
WhatsApp: +213 699 750 743
Email: gentlemanbarber.dz@gmail.com
Working hours: daily 09:00–18:00
Social: Instagram @gentlemanbarber.dz; Facebook page ID 61597274138719
Services/prices: haircut 1500 DZD; beard 1000; VIP 3500; hair wash 700; facial 1800; styling 800; kids 1200; hair+beard 2200.

PUBLISH:
1. Extract the ZIP.
2. Open the gentleman-barber folder.
3. Upload index.html, style.css and script.js to the root of your GitHub repository named gentleman-barber.
4. Commit changes. GitHub Pages will publish the update at:
   https://ferasalmustafa2030.github.io/gentleman-barber/

IMPORTANT — REFERRAL DEMO VS LIVE COMMISSION SYSTEM:
This version is a static GitHub Pages site. It creates referral codes and links, stores demo partner registrations/clicks/bookings in the visitor's browser localStorage, passes a referral code into booking requests, and displays a local demo dashboard. Browser storage is NOT shared across visitors/devices and is not secure; it cannot verify appointments or issue real commissions. Do not pay commissions based on this demo dashboard.

For a real affiliate programme, connect a secure backend such as Supabase/Firebase or a custom server. Required production tables: partners, referral_clicks, bookings, commission_ledger, reward_catalog and payouts. Store referral attribution server-side, authenticate partners, let salon admin approve completed visits, calculate commission from an admin-defined rate, and keep payout/audit records. Never store passwords or commission balances only in browser JavaScript.

Images currently use the existing external Unsplash image URLs from the previous website. Replace these URLs with your original salon photographs/logo assets when available. The original ZIP did not contain separate logo image files, so the text GB mark is retained as the logo placeholder.
