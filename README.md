# Steinpan — Nantoris (WhatsApp-like) + Gemini Proxy (Vercel)
كل شيء في مشروع واحد:
- واجهة دردشة شبيهة بواتساب (index.html + style.css + app.js)
- بروكسي آمن على Vercel: `/api/gemini/chat`

## النشر
1) ارفع المشروع على Vercel (من GitHub أو رفع يدوي).
2) من Settings → Environment Variables أضف:
   - `GEMINI_API_KEY` = مفتاحك من Google AI Studio (يبدأ بـ AIza…).
   - (اختياري) `CLIENT_SHARED_SECRET` = سر مشترك لمنع الاستهلاك غير المصرح.
3) Deploy. افتح الرابط الأساسي لتجربة الشات.

## تعديل الواجهة
- لتفعيل السر المشترك من الواجهة: افتح `app.js` وأضف قيمة الرأس `X-Client-Secret`.
