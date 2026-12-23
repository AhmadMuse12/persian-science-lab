# 🔬 آزمایشگاه علوم فارسی | Persian Science Lab

یک وب‌اپلیکیشن تعاملی علوم به زبان فارسی (راست‌به‌چپ) با HTML، CSS و JavaScript خالص؛
بدون نیاز به نصب، سرور یا مرحلهٔ ساخت (Build). مستقیم روی **GitHub Pages** منتشر می‌شود.

## ✨ امکانات

- 🧮 **حل‌گر معادلهٔ درجهٔ دو** — حل گام‌به‌گام با دلتا (Δ)، ریشه‌های x₁ و x₂ و نمادهای یونیکد (√ Δ ² ⁻¹)؛ حالت‌های جواب مضاعف، مختلط، خطی و همانی هم پشتیبانی می‌شوند.
- ⚛️ **جدول تناوبی تعاملی** — ۳۶ عنصر اول با رنگ‌بندی دسته‌ها؛ با کلیک روی هر عنصر، نام فارسی، عدد اتمی، جرم اتمی، گروه و دوره نمایش داده می‌شود.
- 🔁 **مبدل واحد** — طول، جرم، دما و سرعت (حتی سرعت نور!) با دکمهٔ جابه‌جایی ⇄.
- 🧪 **ماشین‌حساب جرم مولی** — فرمول‌هایی مثل `H2SO4` و `Ca(OH)2` را با پرانتز تجزیه می‌کند و سهم هر عنصر را جدول‌وار نشان می‌دهد؛ خروجی با زیروند واقعی است: H₂SO₄.
- 🌌 **ثابت‌های فیزیک و شیمی** — کارت‌های شیشه‌ای برای c، h، ℏ، G، N_A، R، e و…
- 🏆 **آزمون علمی** — ۱۰ سؤال فارسی از ریاضی، فیزیک، شیمی، زیست‌شناسی و زمین‌شناسی با بازخورد فوری، توضیح پاسخ، نوار پیشرفت و امتیاز نهایی.

## 🎨 طراحی

- تم تیره با شیشه‌ای‌نمایی (Glassmorphism) و گرادیان‌های رنگی
- رابط کاملاً فارسی و راست‌به‌چپ (RTL)
- واکنش‌گرا (Responsive) برای موبایل و دسکتاپ
- بدون فونت یا کتابخانهٔ خارجی؛ فقط فونت‌های سیستمی

## 🚀 اجرا

فایل `index.html` را در مرورگر باز کن؛ همین!

برای انتشار روی GitHub Pages:

1. این پوشه را در یک ریپازیتوری گیت‌هاب قرار بده.
2. در تنظیمات ریپازیتوری، بخش **Pages** را روی شاخهٔ `main` و پوشهٔ ریشه (`/`) تنظیم کن.
3. چند لحظه بعد سایتت روی آدرس `https://<username>.github.io/<repo>/` در دسترس است.

## 🧪 تست‌ها

منطق خالص برنامه (حل معادله، مبدل واحد، جرم مولی و…) با تست‌های Node بررسی می‌شود:

```bash
node --test test.mjs
```

## 📁 ساختار پروژه

```
persian-science-lab/
├── index.html   # ساختار صفحه (فارسی، RTL)
├── styles.css   # تم شیشه‌ای تیره و واکنش‌گرا
├── app.js       # منطق برنامه + داده‌ها (قابل تست با Node)
├── test.mjs     # تست‌های واحد با node:test
├── README.md
└── LICENSE      # MIT
```

## 📄 مجوز

MIT — آزادانه استفاده، تغییر و منتشر کن.

---

## English Summary

**Persian Science Lab** is a single-page, RTL Persian interactive science web app
built with pure HTML/CSS/JS — no build step, no dependencies, GitHub Pages ready.

Features:

- **Quadratic equation solver** with full Δ steps and Unicode symbols (√ Δ x₁ x₂),
  including double, complex, linear and identity cases.
- **Interactive mini periodic table** — first 36 elements, color-coded by category;
  click any element for its Persian name, atomic number, mass, group and period.
- **Unit converter** for length, mass, temperature and speed.
- **Molar mass calculator** for formulas like `H2SO4` and `Ca(OH)2`, with a
  per-element breakdown and real subscript rendering (H₂SO₄).
- **Physics constants cards** (c, h, ℏ, G, N_A, R, e, …).
- **Science quiz** — 10 Persian questions across math, physics, chemistry,
  biology and geology, with instant feedback, explanations and a final score.

Design: dark glassmorphism with colorful gradient accents, fully responsive,
system font stack only (no external fonts or CDNs).

Run it by opening `index.html`, or deploy the folder to GitHub Pages.
Tests: `node --test test.mjs`. License: MIT.
