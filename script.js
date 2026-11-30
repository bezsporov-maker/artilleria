const isEnglish = document.documentElement.lang === "en";
const formCopy = isEnglish ? {
  openMenu: "Open menu", closeMenu: "Close menu",
  required: "Please briefly describe your project.",
  subject: "Project enquiry from the Artilleria website",
  consent: "I consent to Individual Entrepreneur Dmitry Nikolaevich Rusakov processing my personal data to respond to this enquiry (version 1): https://bezsporov-maker.github.io/artilleria/en/consent.html",
  fallback: "If your email app did not open, email d.rusakov@artilleria.ru."
} : {
  openMenu: "Открыть меню", closeMenu: "Закрыть меню",
  required: "Коротко опишите вашу задачу.",
  subject: "Заявка с сайта «Артиллерия»",
  consent: "Даю ИП Русакову Дмитрию Николаевичу согласие на обработку моих персональных данных для ответа на это обращение (редакция 1): https://bezsporov-maker.github.io/artilleria/consent.html",
  fallback: "Если почтовое приложение не открылось, напишите на d.rusakov@artilleria.ru."
};

const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? formCopy.openMenu : formCopy.closeMenu);
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", formCopy.openMenu);
    siteNav.classList.remove("is-open");
  }
});

const contactForm = document.querySelector("#contact-form");
const projectMessage = document.querySelector("#project-message");
const projectConsent = document.querySelector("#project-consent");
const formStatus = document.querySelector("#form-status");

contactForm.querySelector("button").disabled = false;
projectMessage.addEventListener("input", () => projectMessage.setCustomValidity(""));
contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = projectMessage.value.trim();
  projectMessage.setCustomValidity(message ? "" : formCopy.required);
  if (!contactForm.reportValidity() || !projectConsent.checked) return;

  const subject = encodeURIComponent(formCopy.subject);
  const body = encodeURIComponent([
    message,
    formCopy.consent,
  ].join("\r\n\r\n"));

  formStatus.textContent = formCopy.fallback;
  formStatus.hidden = false;
  window.location.href = `mailto:d.rusakov@artilleria.ru?subject=${subject}&body=${body}`;
});

const counterId = 114093905;
const analyticsPreference = "artilleria-analytics-v1";
const preferenceLifetime = 180 * 24 * 60 * 60 * 1000;
const analyticsBanner = document.querySelector("#analytics-banner");
const analyticsSettings = document.querySelector("#analytics-settings");
const rejectAnalytics = document.querySelector("#analytics-reject");
const acceptAnalytics = document.querySelector("#analytics-accept");

let analyticsChoice;
let openedFromSettings = false;
try {
  const saved = JSON.parse(localStorage.getItem(analyticsPreference));
  if (saved && saved.expires > Date.now()) analyticsChoice = saved.choice;
} catch {
  // If storage is unavailable, use the default for this language version.
}

function analyticsEnabled() {
  return analyticsChoice === "allow" || (isEnglish && analyticsChoice !== "reject");
}

function startAnalytics() {
  window[`disableYaCounter${counterId}`] = false;
  if (window.ym) return;

  window.ym = function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://mc.yandex.ru/metrika/tag.js?id=${counterId}`;
  document.head.append(tag);
  window.ym(counterId, "init", {
    clickmap: true,
    webvisor: false,
    accurateTrackBounce: true,
    trackLinks: true,
  });
}

function setAnalyticsChoice(choice) {
  analyticsChoice = choice;
  try {
    localStorage.setItem(analyticsPreference, JSON.stringify({
      choice,
      expires: Date.now() + preferenceLifetime,
    }));
  } catch {
    // The visitor can still choose for the current page.
  }

  analyticsBanner.hidden = true;
  if (openedFromSettings) analyticsSettings.focus({ preventScroll: true });
  openedFromSettings = false;
  if (choice === "allow") {
    startAnalytics();
  } else {
    window[`disableYaCounter${counterId}`] = true;
  }
}

analyticsSettings.hidden = false;
analyticsSettings.addEventListener("click", () => {
  openedFromSettings = true;
  analyticsBanner.hidden = false;
  rejectAnalytics.focus();
});
rejectAnalytics.addEventListener("click", () => setAnalyticsChoice("reject"));
acceptAnalytics.addEventListener("click", () => setAnalyticsChoice("allow"));

if (analyticsEnabled()) startAnalytics();
if (analyticsChoice !== "allow" && analyticsChoice !== "reject") {
  analyticsBanner.hidden = false;
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-goal]");
  if (link && analyticsEnabled() && typeof window.ym === "function") {
    window.ym(counterId, "reachGoal", link.dataset.goal);
  }
});

const caseReturn = document.querySelector(".case-return");
const fromCase = new URLSearchParams(window.location.search).get("from");
const returnLabels = new Map([
  ["saunas", isEnglish ? "Back to bathhouse and sauna case studies" : "Вернуться к кейсам по баням и саунам"],
  ["bathhouses", isEnglish ? "Back to the bathhouse construction case study" : "Вернуться к кейсу по строительству бань"],
  ["home-saunas", isEnglish ? "Back to the home sauna case study" : "Вернуться к кейсу по домашним саунам"],
  ["construction", isEnglish ? "Back to the construction services case study" : "Вернуться к кейсу по строительным работам"],
  ["retail-leasing", isEnglish ? "Back to the retail leasing case study" : "Вернуться к кейсу по аренде торговых мест"],
  ["custom-kitchens", isEnglish ? "Back to the bespoke kitchens case study" : "Вернуться к кейсу по кухням на заказ"],
  ["english-school", isEnglish ? "Back to the English school case study" : "Вернуться к кейсу по школе английского"],
  ["visa-centre", isEnglish ? "Back to the visa centre case study" : "Вернуться к кейсу по визовому центру"],
  ["food-delivery", isEnglish ? "Back to the food delivery case study" : "Вернуться к кейсу по доставке еды"],
  ["beauty-studios", isEnglish ? "Back to the beauty studio case study" : "Вернуться к кейсу по салонам эпиляции"],
  ["window-repair", isEnglish ? "Back to the window repair case study" : "Вернуться к кейсу по ремонту окон"],
]);
if (caseReturn && returnLabels.has(fromCase)) {
  const returnLink = caseReturn.querySelector("a");
  returnLink.href = `cases/${fromCase}/`;
  returnLink.textContent = returnLabels.get(fromCase);
  caseReturn.hidden = false;
  const languageLink = document.querySelector(".language-switch a");
  const alternate = new URL(languageLink.href);
  alternate.searchParams.set("from", fromCase);
  function updateLanguageLink() {
    alternate.hash = window.location.hash;
    languageLink.href = alternate.href;
  }
  updateLanguageLink();
  window.addEventListener("hashchange", updateLanguageLink);
}

const portfolioDisclosure = document.querySelector(".portfolio-disclosure");
function openLinkedPortfolio() {
  if (!portfolioDisclosure) return;
  const target = window.location.hash;
  if (target === "#industry-list" || (target === "#cases" && returnLabels.has(fromCase))) {
    portfolioDisclosure.open = true;
  }
}
openLinkedPortfolio();
window.addEventListener("hashchange", openLinkedPortfolio);
