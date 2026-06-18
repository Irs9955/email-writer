let checkoutUrl = "";

document.addEventListener("DOMContentLoaded", async () => {
  document.getElementById("generateBtn").addEventListener("click", generateEmail);
  document.getElementById("activateBtn").addEventListener("click", activateLicense);
  document.getElementById("upgradeBtn").addEventListener("click", openCheckout);

  // حمّل رابط الدفع من الخادم
  try {
    const cfg = await (await fetch("/api/config")).json();
    checkoutUrl = cfg.checkoutUrl || "";
  } catch {}

  // استعد مفتاح الترخيص المحفوظ
  const saved = localStorage.getItem("licenseKey");
  if (saved) {
    document.getElementById("licenseInput").value = saved;
    refreshPlanStatus(true);
  }
});

function getLicenseKey() {
  return localStorage.getItem("licenseKey") || "";
}

function refreshPlanStatus(isPro) {
  const el = document.getElementById("planStatus");
  el.textContent = isPro ? "✅ الخطة: Pro (غير محدودة)" : "الخطة: مجانية";
  el.style.color = isPro ? "#10b981" : "";
}

function openCheckout() {
  if (!checkoutUrl) {
    alert("لم يتم إعداد رابط الدفع بعد. أضف LEMONSQUEEZY_CHECKOUT_URL في ملف .env");
    return;
  }
  window.open(checkoutUrl, "_blank");
}

async function activateLicense() {
  const key = document.getElementById("licenseInput").value.trim();
  const msg = document.getElementById("licenseMsg");
  if (!key) {
    msg.textContent = "أدخل المفتاح أولاً";
    return;
  }
  msg.textContent = "جارٍ التحقق...";
  try {
    const res = await fetch("/api/activate-license", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ licenseKey: key }),
    });
    const data = await res.json();
    if (data.valid) {
      localStorage.setItem("licenseKey", key);
      msg.textContent = "✅ تم التفعيل! استمتع بالاستخدام غير المحدود.";
      refreshPlanStatus(true);
    } else {
      localStorage.removeItem("licenseKey");
      msg.textContent = "❌ مفتاح غير صالح";
      refreshPlanStatus(false);
    }
  } catch {
    msg.textContent = "تعذّر التحقق، حاول لاحقاً";
  }
}

async function generateEmail() {
  const emailType = document.getElementById("emailType").value;
  const userInput = document.getElementById("userInput").value.trim();
  const style = document.getElementById("style").value;

  if (!emailType || !userInput) {
    alert("يرجى اختيار نوع الرسالة وكتابة التفاصيل");
    return;
  }

  const btn = document.getElementById("generateBtn");
  const original = btn.innerHTML;
  btn.innerHTML = '<span class="loading"></span> جارٍ الإنشاء...';
  btn.disabled = true;

  try {
    const response = await fetch("/api/generate-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: emailType, userInput, style, licenseKey: getLicenseKey() }),
    });

    const data = await response.json();

    if (data.success) {
      displayVersions(data.versions);
      refreshPlanStatus(!!data.pro);
      const rem = document.getElementById("remaining");
      rem.textContent = data.pro
        ? "خطة Pro — استخدام غير محدود"
        : typeof data.remaining === "number"
        ? `المتبقي اليوم: ${data.remaining} رسالة`
        : "";
    } else {
      alert(data.error || "حدث خطأ");
    }
  } catch (err) {
    console.error(err);
    alert("تعذّر الاتصال بالخادم. تأكد أن الخادم يعمل.");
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
    container.innerHTML = "<p>لم يتم إنشاء أي نسخة. حاول مرة أخرى.</p>";
    section.style.display = "block";
    return;
  }

  versions.forEach((version, index) => {
    const div = document.createElement("div");
    div.className = "email-version";

    const title = document.createElement("div");
    title.className = "version-title";
    title.textContent = `نسخة ${index + 1}: ${version.title || ""}`;

    const content = document.createElement("div");
    content.className = "version-content";
    content.textContent = version.content || "";

    const actions = document.createElement("div");
    actions.className = "version-actions";

    const copyBtn = document.createElement("button");
    copyBtn.className = "btn-secondary";
    copyBtn.textContent = "📋 نسخ";
    copyBtn.addEventListener("click", () => copyText(version.content, copyBtn));

    const dlBtn = document.createElement("button");
    dlBtn.className = "btn-secondary";
    dlBtn.textContent = "⬇️ تحميل";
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
    btn.textContent = "✅ تم النسخ";
    setTimeout(() => (btn.textContent = old), 1500);
  } catch {
    alert("تعذّر النسخ");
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
