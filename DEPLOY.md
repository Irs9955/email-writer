# دليل النشر على Render

الهدف: الحصول على رابط عام (مثل `https://email-writer.onrender.com`) لتضعه في Lemon Squeezy ويستخدمه عملاؤك.

## قبل البدء — تحقّق سريع
تأكد أن `backend/package.json` **لا يحتوي** على سطر `itqan`.
هذا السطر قد يُضاف تلقائياً عند تشغيل `npm install` محلياً، وسيكسر النشر.
افتح الملف وتأكد أن قسم dependencies فيه 4 حزم فقط (anthropic, cors, dotenv, express).

---

## الخطوة 1: ارفع الكود إلى GitHub

```powershell
cd C:\Users\إبراهيم\OneDrive\Desktop\email-writer

git init
git add .
git commit -m "Initial commit"

# أنشئ مستودعاً فارغاً على github.com ثم:
git remote add origin https://github.com/USERNAME/email-writer.git
git branch -M main
git push -u origin main
```

> ملف `.env` لن يُرفع (محمي بـ `.gitignore`) — وهذا صحيح، الأسرار تُوضع في Render مباشرة.

## الخطوة 2: أنشئ الخدمة على Render

1. سجّل في [render.com](https://render.com) (مجاني، يمكن الدخول بحساب GitHub).
2. اضغط **New +** ← **Blueprint**.
3. اختر مستودع `email-writer` — سيقرأ Render ملف `render.yaml` تلقائياً.
4. سيظهر لك أنه سينشئ خدمة باسم `email-writer`. اضغط **Apply**.

## الخطوة 3: أضف الأسرار (مهم جداً)

في صفحة الخدمة ← **Environment**، أضف:

| المفتاح | القيمة |
|---------|--------|
| `ANTHROPIC_API_KEY` | مفتاحك من console.anthropic.com |
| `LEMONSQUEEZY_CHECKOUT_URL` | رابط الدفع من Lemon Squeezy (أضفه لاحقاً) |

> بدون `ANTHROPIC_API_KEY` لن يقلع الخادم. هذه الخطوة إلزامية.

اضغط **Save** — سيعيد Render النشر تلقائياً.

## الخطوة 4: احصل على الرابط

بعد اكتمال النشر (دقيقتان تقريباً) سيظهر رابط أعلى الصفحة مثل:
```
https://email-writer.onrender.com
```
افتحه للتأكد أن الموقع يعمل.

## الخطوة 5: أكمل Lemon Squeezy

- ضع هذا الرابط في خانة **Your website** التي ظهرت لك.
- بعد إنشاء منتج Pro والحصول على رابط الدفع، أضفه في Render كمتغير `LEMONSQUEEZY_CHECKOUT_URL`.

---

## ملاحظات الخطة المجانية في Render
- الخدمة **تنام بعد ~15 دقيقة** من عدم الاستخدام؛ أول طلب بعد النوم يستغرق ~50 ثانية ثم تعود سريعة. مقبول للبداية.
- العدّاد اليومي وذاكرة التراخيص في الذاكرة، تُصفّر عند إعادة التشغيل — كافٍ لـ MVP؛ للإنتاج استخدم قاعدة بيانات.
