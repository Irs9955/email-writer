import express from "express";
import cors from "cors";
import Anthropic from "@anthropic-ai/sdk";
import path from "node:path";
import { fileURLToPath } from "node:url";
import "dotenv/config";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json({ limit: "100kb" }));
// نخدم ملفات الواجهة من مجلد frontend المجاور
app.use(express.static(path.join(__dirname, "..", "frontend")));

// ينشئ العميل تلقائياً من متغير البيئة ANTHROPIC_API_KEY
const client = new Anthropic();

// النموذج: Opus 4.8 هو الأحدث والأقوى. للتوفير في التكلفة يمكن استبداله بـ
// "claude-sonnet-4-6" (أرخص ~3 أضعاف) أو "claude-haiku-4-5" (الأرخص).
const MODEL = process.env.MODEL || "claude-opus-4-8";

// ---- حماية بسيطة من الاستهلاك المفرط (لحماية فاتورتك) ----
// عدّاد في الذاكرة لكل IP يومياً. للإنتاج استبدله بقاعدة بيانات.
const FREE_DAILY_LIMIT = Number(process.env.FREE_DAILY_LIMIT || 20);
const usage = new Map(); // ip -> { count, day }

function checkRateLimit(ip) {
  const today = new Date().toISOString().slice(0, 10);
  const rec = usage.get(ip);
  if (!rec || rec.day !== today) {
    usage.set(ip, { count: 1, day: today });
    return { allowed: true, remaining: FREE_DAILY_LIMIT - 1 };
  }
  if (rec.count >= FREE_DAILY_LIMIT) {
    return { allowed: false, remaining: 0 };
  }
  rec.count += 1;
  return { allowed: true, remaining: FREE_DAILY_LIMIT - rec.count };
}

// ---- تفعيل Pro عبر مفاتيح ترخيص Lemon Squeezy ----
// رابط صفحة الدفع لمنتج Pro (من لوحة تحكم Lemon Squeezy)
const LEMON_CHECKOUT_URL = process.env.LEMONSQUEEZY_CHECKOUT_URL || "";

// ذاكرة مؤقتة للمفاتيح المتحقق منها (لتجنب استدعاء API في كل طلب)
const licenseCache = new Map(); // key -> { valid, checkedAt }
const LICENSE_TTL = 1000 * 60 * 60; // ساعة واحدة

async function validateLicense(key) {
  if (!key || typeof key !== "string") return false;
  const cached = licenseCache.get(key);
  if (cached && Date.now() - cached.checkedAt < LICENSE_TTL) return cached.valid;
  try {
    const resp = await fetch("https://api.lemonsqueezy.com/v1/licenses/validate", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({ license_key: key }),
    });
    const data = await resp.json();
    const valid = data.valid === true;
    licenseCache.set(key, { valid, checkedAt: Date.now() });
    return valid;
  } catch (e) {
    console.error("License validate error:", e);
    return cached?.valid ?? false;
  }
}

// ---- أنواع الرسائل وتوجيهاتها ----
const EMAIL_TYPES = {
  job_application: { ar: "رسالة طلب وظيفة احترافية وجذابة تبرز مؤهلات المرسل", en: "a professional, compelling job application email that highlights the sender's qualifications" },
  follow_up: { ar: "رسالة متابعة مهذبة مع عميل أو جهة دون أن تبدو ملحّة", en: "a polite follow-up email to a client without sounding pushy" },
  business_proposal: { ar: "عرض عمل/شراكة واضح يبرز القيمة المقدمة", en: "a clear business/partnership proposal email that highlights the value offered" },
  complaint: { ar: "شكوى احترافية حازمة ومهذبة تطلب حلاً واضحاً", en: "a firm yet polite professional complaint email requesting a clear resolution" },
  thank_you: { ar: "رسالة شكر صادقة ومحترفة", en: "a sincere, professional thank-you email" },
  sales_pitch: { ar: "عرض بيع مقنع يركز على فائدة العميل", en: "a persuasive sales pitch email focused on the customer's benefit" },
  networking: { ar: "رسالة تواصل احترافي لبناء علاقة مهنية", en: "a professional networking email to build a business relationship" },
  resignation: { ar: "رسالة استقالة احترافية تحافظ على العلاقة الطيبة", en: "a professional resignation email that preserves a good relationship" },
};

const STYLES = {
  formal: { ar: "رسمية جداً", en: "very formal" },
  professional: { ar: "احترافية", en: "professional" },
  friendly: { ar: "ودية احترافية", en: "friendly professional" },
};

// مخطط المخرجات — يضمن أن يعيد النموذج JSON صالحاً دائماً
const OUTPUT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    versions: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          content: { type: "string" },
        },
        required: ["title", "content"],
      },
    },
  },
  required: ["versions"],
};

app.post("/api/generate-email", async (req, res) => {
  try {
    const { type, userInput, style, licenseKey } = req.body || {};
    const lang = req.body?.lang === "en" ? "en" : "ar";
    const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";

    // مشتركو Pro (مفتاح ترخيص صالح) بلا حدود؛ غيرهم يخضع للحد اليومي
    const isPro = await validateLicense(licenseKey);
    let remaining = null;
    if (!isPro) {
      const limit = checkRateLimit(ip);
      if (!limit.allowed) {
        return res.status(429).json({
          success: false,
          error: `لقد وصلت للحد اليومي (${FREE_DAILY_LIMIT} رسالة). فعّل خطة Pro للاستخدام غير المحدود.`,
        });
      }
      remaining = limit.remaining;
    }
    const typeEntry = EMAIL_TYPES[type];
    if (!typeEntry) {
      return res.status(400).json({ success: false, error: lang === "en" ? "Invalid email type" : "نوع رسالة غير صحيح" });
    }
    if (!userInput || typeof userInput !== "string" || userInput.trim().length < 3) {
      return res.status(400).json({ success: false, error: lang === "en" ? "Please enter the email details" : "يرجى كتابة تفاصيل الرسالة" });
    }
    const typeDesc = typeEntry[lang];
    const styleDesc = (STYLES[style] || STYLES.professional)[lang];

    const prompt =
      lang === "en"
        ? `You are an expert email writer. Write 3 different versions of ${typeDesc}.
Tone: ${styleDesc}.

User details:
"""${userInput.trim()}"""

Instructions:
- Each version should take a slightly different angle (e.g. direct, warm, concise).
- Write ready-to-send emails (a subject line + body).
- Give each version a short title describing its style in the "title" field.
- Write everything in English. Do not add any explanation outside the emails.`
        : `أنت خبير في كتابة رسائل البريد الإلكتروني باللغة العربية.
اكتب 3 نسخ مختلفة من ${typeDesc}.
نبرة الرسالة: ${styleDesc}.

تفاصيل المستخدم:
"""${userInput.trim()}"""

تعليمات:
- كل نسخة بأسلوب وزاوية مختلفة (مثلاً: مباشرة، دافئة، موجزة).
- اكتب رسائل جاهزة للإرسال (سطر موضوع + جسم الرسالة).
- أعطِ كل نسخة عنواناً قصيراً يصف أسلوبها في حقل title.
- لا تضع أي شروحات خارج الرسائل.`;

    const message = await client.messages.create({
      model: MODEL,
      max_tokens: 4000,
      thinking: { type: "disabled" },
      output_config: {
        effort: "low",
        format: { type: "json_schema", schema: OUTPUT_SCHEMA },
      },
      messages: [{ role: "user", content: prompt }],
    });

    const text = message.content.find((b) => b.type === "text")?.text || "{}";
    const data = JSON.parse(text);

    res.json({
      success: true,
      versions: data.versions || [],
      remaining,
      pro: isPro,
    });
  } catch (error) {
    console.error("Generate error:", error);
    if (error instanceof Anthropic.AuthenticationError) {
      return res.status(500).json({ success: false, error: "مفتاح API غير صحيح. تحقق من ملف .env" });
    }
    if (error instanceof Anthropic.RateLimitError) {
      return res.status(429).json({ success: false, error: "ضغط مرتفع على الخدمة، حاول بعد قليل." });
    }
    res.status(500).json({ success: false, error: "حدث خطأ أثناء إنشاء الرسالة." });
  }
});

// إعدادات عامة للواجهة (رابط الدفع)
app.get("/api/config", (_req, res) => res.json({ checkoutUrl: LEMON_CHECKOUT_URL }));

// تفعيل/التحقق من مفتاح الترخيص
app.post("/api/activate-license", async (req, res) => {
  const valid = await validateLicense(req.body?.licenseKey);
  res.json({ valid });
});

app.get("/api/health", (_req, res) => res.json({ ok: true, model: MODEL }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ الخادم يعمل على http://localhost:${PORT}`);
  console.log(`   النموذج: ${MODEL}`);
});
