function login() {
  let email = document.getElementById("email").value;

  if (email) {
    document.getElementById("msg").innerText = "Welcome " + email + " 👋";
  } else {
    document.getElementById("msg").innerText = "Enter email first";
  }
}

/* CV ANALYSIS */
function analyzeCV() {
  let text = document.getElementById("cvText").value;
  let result = document.getElementById("result");

  if (!text) {
    result.innerText = "اكتب حاجة الأول 👀";
    return;
  }

  let score = text.length > 50 ? 85 : 40;

  if (score > 70) {
    result.innerText = "🔥 CV قوي جدًا!";
  } else {
    result.innerText = "⚠️ محتاج تفاصيل أكتر";
  }
}