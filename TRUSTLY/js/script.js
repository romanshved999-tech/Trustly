// TRUSTLY — frontend interactions
"use strict";

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// DEMO ONLY: simple keyword-based illustration.
// This is not an AI model, threat-intelligence service, or real security verdict.
const analyzeButton = document.getElementById("analyzeButton");
const messageInput = document.getElementById("messageInput");
const resultPanel = document.getElementById("resultPanel");

const riskPatterns = [
  {
    pattern: /терміново|негайно|протягом\s+\d+\s+хвилин|останнє\s+попередження/i,
    reason: "Повідомлення може створювати штучний тиск і вимагати поспішних дій."
  },
  {
    pattern: /парол|код підтвердження|дані карт|cvv|pin/i,
    reason: "Є згадка пароля, коду або платіжних даних. Не передавайте їх у повідомленнях."
  },
  {
    pattern: /заблок|підтверд(іть|ити) акаунт|відновити доступ/i,
    reason: "Тема блокування або відновлення акаунта часто використовується у фішингових повідомленнях."
  },
  {
    pattern: /виграш|приз|подарунок|отримали виплат/i,
    reason: "Обіцянки несподіваного виграшу або виплати можуть бути приманкою."
  },
  {
    pattern: /bit\.ly|tinyurl|t\.co|goo\.gl/i,
    reason: "Виявлено скорочене посилання. Воно приховує кінцеву адресу."
  }
];

function showResult({ title, level, color, explanation, recommendations, count }) {
  resultPanel.replaceChildren();

  const icon = document.createElement("div");
  icon.className = "result-emoji";
  icon.textContent = "🛡️";

  const label = document.createElement("div");
  label.className = "result-level";
  label.textContent = "ДЕМОНСТРАЦІЙНИЙ РЕЗУЛЬТАТ";

  const heading = document.createElement("h3");
  heading.textContent = title;
  heading.style.color = color;

  const signals = document.createElement("p");
  signals.textContent = `Знайдено можливих сигналів: ${count}`;

  const explanationText = document.createElement("p");
  explanationText.textContent = explanation;

  const advice = document.createElement("p");
  advice.textContent = recommendations;

  const disclaimer = document.createElement("p");
  disclaimer.className = "disclaimer";
  disclaimer.textContent =
    "Це локальна демонстрація за простими ключовими словами, а не AI-аналіз і не справжній висновок про безпеку.";

  resultPanel.append(icon, label, heading, signals, explanationText, advice, disclaimer);
}

if (analyzeButton && messageInput && resultPanel) {
  analyzeButton.addEventListener("click", () => {
    const message = messageInput.value.trim();

    if (!message) {
      resultPanel.innerHTML = `
        <div class="result-emoji">✍️</div>
        <h3>Додайте текст</h3>
        <p>Вставте повідомлення, яке хочете перевірити в демонстрації.</p>
      `;
      messageInput.focus();
      return;
    }

    const matched = riskPatterns.filter((item) => item.pattern.test(message));
    const count = matched.length;
    const reasons = matched.map((item) => item.reason).join(" ");

    if (count >= 2) {
      showResult({
        title: "Високий ризик",
        level: "HIGH",
        color: "#ff8585",
        count,
        explanation: reasons,
        recommendations: "Не переходьте за посиланнями та не передавайте дані. Перевірте інформацію через офіційний застосунок або сайт."
      });
    } else if (count === 1) {
      showResult({
        title: "Потрібна обережність",
        level: "MEDIUM",
        color: "#ffd27a",
        count,
        explanation: reasons,
        recommendations: "Не поспішайте. Перевірте відправника через офіційний канал і не відкривайте сумнівні посилання."
      });
    } else {
      showResult({
        title: "Явних сигналів не знайдено",
        level: "LOW",
        color: "#64dfb1",
        count,
        explanation: "У тексті не знайдено жодного з відомих демонстраційних ключових сигналів.",
        recommendations: "Це не гарантує безпеку. Перевірте адресу відправника та сайт незалежним способом."
      });
    }
  });
}
