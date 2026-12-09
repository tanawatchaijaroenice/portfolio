# Projects — ผลงาน

> ใช้สำหรับ section: **projects**
> เรียงตามความสำคัญ: PMS (เด่นสุด) > Ecommerce > Side project

---

## 1. 🏨 Hotel Property Management System (PMS) — Angular

**ประเภท:** งานบริษัท (ลูกค้าคือโรงแรม) | **Role:** Frontend / UI Developer | **Stack:** Angular, TypeScript, RxJS, Signals, SCSS | **รูปภาพประกอบ:** `public/images/project-pms.png`

### ภาพรวม / Overview
**TH:** ระบบจัดการโรงแรมสำหรับงานจองห้องพัก ตั้งเรตราคา จัดการแพ็กเกจ และออกใบกำกับภาษี

**EN:** A property management system for hotel reservations, room rates, packages, and tax invoicing.

**TH (การ์ดผลงาน):** พัฒนาการลงรายการค่าห้องตามเรตที่ตั้งไว้ รวมถึงตอนเปลี่ยนวันเข้าพัก และทำฟอร์มใบกำกับภาษีที่คำนวณ VAT และค่าบริการจากข้อมูล API

**EN (Project card):** Implemented room-charge posting from configured rates, including changes to stay dates, and built invoice forms that calculate VAT and service charges from API data.

### สิ่งที่รับผิดชอบ / What I built (Frontend)
- หน้า **Booking** — สร้าง/แก้ไขการจอง, calendar แบบ drag & drop, table/list
- **Gen posting** — ดึงข้อมูลจาก API มาวนลูปสร้าง posting ตาม rate ที่ตั้งไว้ของแต่ละ room type; handle เคสลูกค้า extend (เพิ่ม/ลดวัน)
- หน้า **Cashier** — post / pay, กรอก amount, เพิ่ม/ลบ row transaction
- หน้า **Tax Invoice** — ออกใบกำกับภาษี, จัดการฟอร์มคำนวณ tax / VAT / service
- หน้า **Setup** — UI เพิ่ม/ลบ/แก้ไข ค่าต่างๆ
- หน้า **Package & Voucher** — จองผ่าน package, สร้าง QR scan สำหรับ redeem voucher, เพิ่ม/ลดจำนวน redeem (responsive)

### ผลงานที่ภูมิใจ / Highlights
1. **Tax Invoice calculation logic** — แก้/ออกแบบ logic การคำนวณ tax, VAT, service และยอดรวม โดยดึง amount + vat rate + service rate + tax rate จาก API มา bind และจัดการ state ต่อบน UI
2. **Room charge calculation (Booking)** — ตอน gen posting คำนวณค่าห้องเอง: rate, ABF, include, weekend, holiday และแปรผันตามจำนวน guest ที่เลือก
3. **Package card + Voucher redeem** — สร้างหน้าใหม่ทั้งหน้า รองรับ QR scan redeem และ responsive

### ความท้าทาย & วิธีแก้ / Challenge & Approach
**TH:** ปัญหาที่เจอบ่อยคือยอดคำนวณผิด (เช่น tax ผิด หรือ room charge ติดลบ) วิธีของผมคือ **ไล่หาต้นตอก่อนเสมอ** ว่าผิดที่ data จาก API (เช่น ลืมส่ง weekend) หรือผิดที่ UI logic เอง (เช่น ตกหล่น field, logic หักลบ include/weekend ผิด) ถ้าผิดที่ API ก็แจ้งทีม API แก้ ถ้าผิดที่ UI ก็แก้ที่ต้นเหตุตาม best practice — ไม่ได้แก้แค่จุดที่ error แดง แต่แก้ให้ยั่งยืน
**EN:** A recurring challenge was incorrect calculations (wrong tax, or negative room charge). My approach is to **trace the root cause first** — is it bad API data (e.g. a missing weekend flag) or a UI logic gap (e.g. a dropped field, wrong include/weekend math)? I coordinate with the API team when it's data-side, and fix the UI at its source following best practices — fixing the cause, not just the red error.

### ทีม / Team
3–5 คนต่อโปรเจค; ผมดูแล UI ทั้งหมด และ mentor junior 1 คน

---

## 2. 🛒 Water Park Ticketing Platform — React

**ประเภท:** งานบริษัท | **Role:** Frontend Developer | **Stack:** React, TypeScript | **รูปภาพประกอบ:** `public/images/project-ecommerce.png`

### ภาพรวม / Overview
**TH:** เว็บไซต์ซื้อตั๋วสวนน้ำสำหรับเลือกแพ็กเกจ ใส่ตะกร้า และชำระเงินออนไลน์

**EN:** A water park ticketing site where customers select packages, add them to a cart, and pay online.

**TH (การ์ดผลงาน):** พัฒนาตะกร้าและ checkout คำนวณยอดหลังใช้โค้ดส่วนลด เชื่อมต่อ 2C2P และแสดงสถานะหลังชำระเงิน

**EN (Project card):** Built the cart and checkout, applied discount codes to order totals, and integrated 2C2P to accept payments and display the result.

### สิ่งที่รับผิดชอบ / What I built
- Product/package page, Cart, Checkout, User login
- จัดการตะกร้าด้วย session storage (เพิ่ม/ลดสินค้า)
- เชื่อมโค้ดส่วนลดและจัดการการคำนวณราคา / Integrated discount codes and handled pricing calculations
- เชื่อมต่อ payment gateway **2C2P** และ handle สถานะหลังชำระเงิน

### ความท้าทาย / Challenge
**TH:** โปรเจคนี้กดดันเรื่อง **เวลา** เป็นหลัก (งานสั่งวันนี้เอาวันนี้) เวลามีบั๊ก UI หรือข้อมูลผิดต้องแก้ด่วน วิธีของผมคือหา solution ที่เร็วที่สุดเพื่อแก้ให้ทัน และถ้าไม่ทันจริงๆ ก็ **สื่อสาร/เจรจากับทีม** ตรงไปตรงมาว่างานจะเสร็จเมื่อไหร่
**EN:** This project was mostly about **time pressure** (same-day requests). When UI bugs or wrong data appeared, I found the fastest viable fix to meet the deadline — and when it wasn't feasible, I communicated transparently with the team about realistic timing.

---

## 3. 🏢 Business & Venue Websites — Next.js

**ประเภท:** งานบริษัท (Smart Finder Co., Ltd.) | **Role:** Frontend Developer | **Stack:** Next.js, TypeScript | **รูปภาพประกอบ:** `public/images/project-corporate.png`

### ภาพรวม / Overview
**TH:** เว็บไซต์ Next.js สองแห่ง แห่งหนึ่งสำหรับห้องพักและสถานที่จัดสัมมนา อีกแห่งสำหรับบริการและผลิตภัณฑ์ของบริษัท

**EN:** One Next.js website presents accommodation and seminar venues. The other showcases company services and products.

**TH (การ์ดผลงาน):** พัฒนาหน้าเว็บ responsive และฟีเจอร์จองห้องประชุมหรือสัมมนา เชื่อมต่อ API และดูแล SEO พื้นฐาน

**EN (Project card):** Built responsive pages and meeting room booking features, integrated APIs, and handled basic SEO.

### สิ่งที่รับผิดชอบ / What I built
- พัฒนา UI/หน้าเว็บด้วย Next.js, จัด layout นำเสนอเนื้อหา/รูปภาพ
- พัฒนาหน้า responsive โดยใช้ SSR/SSG ตามลักษณะของหน้า
- พัฒนาฟีเจอร์จองห้องประชุมหรือสัมมนา เชื่อมต่อ API และดูแล SEO พื้นฐาน

> หมายเหตุ: บนเว็บ portfolio สาธารณะให้เลี่ยงชื่อบริษัท/ลูกค้าตามที่เจ้าของสั่ง

---

## 4. 🧪 LifeOS — Personal Productivity App (Side Project)

**ประเภท:** โปรเจคส่วนตัว | **Stack:** Next.js | **สร้างร่วมกับ AI** | **รูปภาพประกอบ:** `public/images/project-lifeos.png`

### ภาพรวม / Overview
**TH:** แอปส่วนตัวสำหรับติดตามกิจวัตรและจัดการค่าใช้จ่าย

**EN:** A personal app for tracking daily routines and managing expenses.

**TH (การ์ดผลงาน):** พัฒนาด้วย Next.js เพื่อฝึกสร้างแอปของตัวเอง โดยใช้ AI ช่วยร่างและปรับโค้ด

**EN (Project card):** Built with Next.js as a hands-on project, using AI to help draft and refine code.

---

## รายการ TODO (เจ้าของช่วยเติม)
- [ ] ลิงก์ demo / repo ของแต่ละโปรเจกต์ (ถ้าเปิดเผยได้)
- [x] รูป screenshot / mockup สำหรับ project card
- [ ] ตัวเลข impact (จำนวนโรงแรม, ยอดขายตั๋ว, user ฯลฯ) ถ้ามี
