// ===== الترجمات / Translations =====
const I18N = {
  ar: {
    dir: "rtl",
    htmlLang: "ar",
    toggleLabel: "English",
    title: "✉️ كاتب الرسائل الذكي",
    subtitle: "اكتب رسائل بريد احترافية في ثوانٍ بالذكاء الاصطناعي",
    writeHeading: "اكتب رسالتك",
    typeLabel: "نوع الرسالة",
    typePlaceholder: "-- اختر نوع الرسالة --",
    type_job_application: "طلب وظيفة",
    type_follow_up: "متابعة عميل",
    type_business_proposal: "عرض عمل / شراكة",
    type_complaint: "شكوى احترافية",
    type_thank_you: "رسالة شكر",
    type_sales_pitch: "عرض بيع",
    type_networking: "تواصل احترافي",
    type_resignation: "استقالة احترافية",
    detailsLabel: "التفاصيل",
    detailsPlaceholder:
      "مثال: أريد رسالة طلب وظيفة لشركة 'جوجل' لوظيفة 'مهندس برمجيات'، خبرتي 3 سنوات في تطوير الويب...",
    toneLabel: "النبرة",
    tone_professional: "احترافية",
    tone_formal: "رسمية جداً",
    tone_friendly: "ودية احترافية",
    generateBtn: "📝 إنشاء الرسالة",
    generating: "جارٍ الإنشاء...",
    planFree: "الخطة: مجانية",
    planPro: "✅ الخطة: Pro (غير محدودة)",
    licenseSummary: "لديك مفتاح ترخيص Pro؟ فعّله هنا",
    licensePlaceholder: "أدخل مفتاح الترخيص",
    activateBtn: "تفعيل",
    outputHeading: "النسخ المقترحة",
    plansHeading: "الخطط",
    planFreeName: "مجاني",
    planFreeF1: "عدد محدود يومياً",
    planFreeF2: "3 نسخ لكل رسالة",
    planFreeBtn: "أنت الآن",
    perMonth: "/شهر",
    planProF1: "رسائل غير محدودة",
    planProF2: "حفظ القوالب",
    planProF3: "نصائح التحسين",
    upgradeBtn: "ترقية الآن",
    planPremF1: "كل مميزات Pro",
    planPremF2: "توقيت مثالي للإرسال",
    planPremF3: "دعم أولوية",
    soonBtn: "قريباً",
    footer: "بُني بالذكاء الاصطناعي ❤️",
    copyBtn: "📋 نسخ",
    copiedBtn: "✅ تم النسخ",
    downloadBtn: "⬇️ تحميل",
    fillFields: "يرجى اختيار نوع الرسالة وكتابة التفاصيل",
    connError: "تعذّر الاتصال بالخادم. تأكد أن الخادم يعمل.",
    proUnlimited: "خطة Pro — استخدام غير محدود",
    remaining: (n) => `المتبقي اليوم: ${n} رسالة`,
    noVersions: "لم يتم إنشاء أي نسخة. حاول مرة أخرى.",
    versionLabel: (i, t) => `نسخة ${i}: ${t}`,
    enterKeyFirst: "أدخل المفتاح أولاً",
    checking: "جارٍ التحقق...",
    activated: "✅ تم التفعيل! استمتع بالاستخدام غير المحدود.",
    invalidKey: "❌ مفتاح غير صالح",
    checkFailed: "تعذّر التحقق، حاول لاحقاً",
    checkoutNotSet: "لم يتم إعداد رابط الدفع بعد.",
    copyFailed: "تعذّر النسخ",
  },
  en: {
    dir: "ltr",
    htmlLang: "en",
    toggleLabel: "عربي",
    title: "✉️ Smart Email Writer",
    subtitle: "Write professional emails in seconds with AI",
    writeHeading: "Write your email",
    typeLabel: "Email type",
    typePlaceholder: "-- Select email type --",
    type_job_application: "Job application",
    type_follow_up: "Client follow-up",
    type_business_proposal: "Business proposal",
    type_complaint: "Professional complaint",
    type_thank_you: "Thank-you note",
    type_sales_pitch: "Sales pitch",
    type_networking: "Networking",
    type_resignation: "Resignation",
    detailsLabel: "Details",
    detailsPlaceholder:
      "Example: I want a job application email to 'Google' for a 'Software Engineer' role, I have 3 years of web development experience...",
    toneLabel: "Tone",
    tone_professional: "Professional",
    tone_formal: "Very formal",
    tone_friendly: "Friendly professional",
    generateBtn: "📝 Generate email",
    generating: "Generating...",
    planFree: "Plan: Free",
    planPro: "✅ Plan: Pro (unlimited)",
    licenseSummary: "Have a Pro license key? Activate it here",
    licensePlaceholder: "Enter your license key",
    activateBtn: "Activate",
    outputHeading: "Suggested versions",
    plansHeading: "Plans",
    planFreeName: "Free",
    planFreeF1: "Limited number per day",
    planFreeF2: "3 versions per email",
    planFreeBtn: "Current",
    perMonth: "/mo",
    planProF1: "Unlimited emails",
    planProF2: "Save templates",
    planProF3: "Improvement tips",
    upgradeBtn: "Upgrade now",
    planPremF1: "All Pro features",
    planPremF2: "Optimal send timing",
    planPremF3: "Priority support",
    soonBtn: "Soon",
    footer: "Built with AI ❤️",
    copyBtn: "📋 Copy",
    copiedBtn: "✅ Copied",
    downloadBtn: "⬇️ Download",
    fillFields: "Please select an email type and enter details",
    connError: "Could not reach the server. Make sure it is running.",
    proUnlimited: "Pro plan — unlimited use",
    remaining: (n) => `Remaining today: ${n} emails`,
    noVersions: "No versions were generated. Please try again.",
    versionLabel: (i, t) => `Version ${i}: ${t}`,
    enterKeyFirst: "Enter the key first",
    checking: "Checking...",
    activated: "✅ Activated! Enjoy unlimited use.",
    invalidKey: "❌ Invalid key",
    checkFailed: "Verification failed, try again later",
    checkoutNotSet: "The checkout link is not set up yet.",
    copyFailed: "Copy failed",
  },
};

let lang = localStorage.getItem("lang") || "ar";
let checkoutUrl = "";

function t(key, ...args) {
  const v = I18N[lang][key];
  return typeof v === "function" ? v(...args) : v;
}

function applyLanguage() {
  const dict = I18N[lang];
  document.documentElement.lang = dict.htmlLang;
  document.documentElement.dir = dict.dir;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    const key = el.getAttribute("data-i18n-ph");
    if (dict[key] != null) el.setAttribute("placeholder", dict[key]);
  });
  document.getElementById("langToggle").textContent = dict.toggleLabel;
  refreshPlanStatus(!!getLicenseKey() && planIsPro);
}

let planIsPro = false;

function toggleLanguage() {
  lang = lang === "ar" ? "en" : "ar";
  localStorage.setItem("lang", lang);
  applyLanguage();
}

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("generateBtn").addEventListener("click", generateEmail);
  document.getElementById("activateBtn").addEventListener("click", activateLicense);
  document.getElementById("upgradeBtn").addEventListener("click", openCheckout);
  document.getElementById("langToggle").addEventListener("click", toggleLanguage);

  applyLanguage();

  try {
    const cfg = await (await fetch("/api/config")).json();
    checkoutUrl = cfg.checkoutUrl || "";
  } catch {}

  const saved = localStorage.getItem("licenseKey");
  if (saved) {
    document.getElementById("licenseInput").value = saved;
    planIsPro = true;
    refreshPlanStatus(true);
  }
});

function getLicenseKey() {
  return localStorage.getItem("licenseKey") || "";
}

function refreshPlanStatus(isPro) {
  planIsPro = isPro;
  const el = document.getElementById("planStatus");
  el.textContent = isPro ? t("planPro") : t("planFree");
  el.style.color = isPro ? "#10b981" : "";
}

function openCheckout() {
  if (!checkoutUrl) {
    alert(t("checkoutNotSet"));
    return;
  }
  window.open(checkoutUrl, "_blank");
}

async function generateEmail() {
  const emailType = document.getElementById("emailType").value;
  const userInput = document.getElementById("userInput").value.trim();
  const style = document.getElementById("style").value;

  if (!emailType || !userInput) {
    alert(t("fillFields"));
    return;
  }

  const btn = document.getElementById("generateBtn");
  const original = btn.innerHTML;
  btn.innerHTML = `<span class="loading"></span> ${t("generating")}`;
  btn.disabled = true;

  try {
    const response = await fetch("/api/generate-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: emailType, userInput, style, lang, licenseKey: getLicenseKey() }),
    });

    const data = await response.json();

    if (data.success) {
      displayVersions(data.versions);
      refreshPlanStatus(!!data.pro);
      const rem = document.getElementById("remaining");
      rem.textContent = data.pro
        ? t("proUnlimited")
        : typeof data.remaining === "number"
        ? t("remaining", data.remaining)
        : "";
    } else {
      alert(data.error || "Error");
    }
  } catch (err) {
    console.error(err);
    alert(t("connError"));
  } finally {
    btn.innerHTML = original;
    btn.disabled = false;
  }
}

function displayVersions(versions) {
  const section = document.getElementById("outputSection");
  const container = document.getElementById("versions");
  container.innerHTML = "";

  if (!versions || versions.length === 0) {
    container.innerHTML = `<p>${t("noVersions")}</p>`;
    section.style.display = "block";
    return;
  }

  versions.forEach((version, index) => {
    const div = document.createElement("div");
    div.className = "email-version";

    const title = document.createElement("div");
    title.className = "version-title";
    title.textContent = t("versionLabel", index + 1, version.title || "");

    const content = document.createElement("div");
    content.className = "version-content";
    content.textContent = version.content || "";

    const actions = document.createElement("div");
    actions.className = "version-actions";

    const copyBtn = document.createElement("button");
    copyBtn.className = "btn-secondary";
    copyBtn.textContent = t("copyBtn");
    copyBtn.addEventListener("click", () => copyText(version.content, copyBtn));

    const dlBtn = document.createElement("button");
    dlBtn.className = "btn-secondary";
    dlBtn.textContent = t("downloadBtn");
    dlBtn.addEventListener("click", () => downloadText(version.content, index + 1));

    actions.append(copyBtn, dlBtn);
    div.append(title, content, actions);
    container.appendChild(div);
  });

  section.style.display = "block";
  section.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
    const old = btn.textContent;
    btn.textContent = t("copiedBtn");
    setTimeout(() => (btn.textContent = old), 1500);
  } catch {
    alert(t("copyFailed"));
  }
}

function downloadText(text, n) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `email-${n}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

async function activateLicense() {
  const key = document.getElementById("licenseInput").value.trim();
  const msg = document.getElementById("licenseMsg");
  if (!key) {
    msg.textContent = t("enterKeyFirst");
    return;
  }
  msg.textContent = t("checking");
  try {
    const res = await fetch("/api/activate-license", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ licenseKey: key }),
    });
    const data = await res.json();
    if (data.valid) {
      localStorage.setItem("licenseKey", key);
      msg.textContent = t("activated");
      refreshPlanStatus(true);
    } else {
      localStorage.removeItem("licenseKey");
      msg.textContent = t("invalidKey");
      refreshPlanStatus(false);
    }
  } catch {
    msg.textContent = t("checkFailed");
  }
}
