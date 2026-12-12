
const projectTranslations = {
  en: {
    download_cv: "Download CV",
    navigation: "NAVIGATION",
    nav_about: "About",
    nav_expertise: "Expertise",
    nav_work: "Project",
    nav_contact: "Contact",
    lets_connect: "LET'S CONNECT",
    design_ai_development: "DESIGN · AI · DEVELOPMENT",

    back: "Back to selected projects",
    case_category_text: "UI/UX DESIGN · MOBILE APPLICATION",
    case_title: 'Food <em>Delivery.</em>',
    case_summary: "A mobile food ordering experience designed to make discovering, selecting, and ordering meals simple and convenient.",
    explore: 'View project <span>↗</span>',
    process: 'Explore Overview <span>↓</span>',
    hero_meta: "DESIGN ✳ TECHNOLOGY ✳ INTELLIGENCE",
    cover_caption: "PROJECT OVERVIEW / VISUAL PREVIEW",

    overview_kicker: "01 / OVERVIEW",
    overview_label: "THE BIG PICTURE",
    overview_heading: 'Making food ordering <em>simple and convenient.</em>',
    overview_description: "This project focuses on designing a mobile food delivery application that makes ordering food more convenient, efficient, and accessible.",
    overview_extra: "The idea came from several common challenges in the food ordering experience, including long waiting times, difficulty finding meals that match users' budgets and preferences, and additional delivery costs. These issues can make the ordering process less enjoyable, especially for people with limited break times.",
    "overview-extra-2": "To address these challenges, I designed an application that helps users discover restaurants and food options based on categories, prices, and location. Key features include automatic location detection, food categories, price-based filters, order notes, and a shopping basket.",
    "overview-extra-3": "The application also considers delivery flexibility by allowing sellers to use their own couriers, providing an alternative that can help reduce delivery costs.",

    my_role: "MY ROLE",
    category: "CATEGORY",
    tools: "TOOLS & TECHNOLOGIES",
    duration: "DURATION",
    fact_role: "UI/UX Designer | Mobile Design",
    fact_category: "Mobile Application",
    fact_duration: "Personal Project | Study Case",

    final_result: "END",
    next_project: "NEXT PROJECT",
    next_project_title: 'UI Design <em>Cracker Website.</em>',
    all_projects: 'View all projects <span>↗</span>',
    back_top: "BACK TO TOP ↑"
  },

  "zh-TW": {
    download_cv: "下載履歷",
    navigation: "導覽選單",
    nav_about: "關於我",
    nav_expertise: "專業技能",
    nav_work: "專案作品",
    nav_contact: "聯絡我",
    lets_connect: "保持聯繫",
    design_ai_development: "設計 · 人工智慧 · 開發",

    back: "返回精選專案",
    case_category_text: "UI/UX 設計 · 行動應用程式",
    case_title: '美食<em>外送服務。</em>',
    case_summary: "打造簡單便利的美食訂購體驗，讓使用者輕鬆探索、挑選並訂購喜愛的餐點。",
    explore: '查看專案 <span>↗</span>',
    process: '探索專案概覽 <span>↓</span>',
    hero_meta: "設計 ✳ 科技 ✳ 智慧",
    cover_caption: "專案概覽 / 視覺預覽",

    overview_kicker: "01 / 專案概覽",
    overview_label: "專案全貌",
    overview_heading: '讓美食訂購變得<em>簡單又便利。</em>',
    overview_description: "本專案旨在設計一款行動美食外送應用程式，讓使用者能夠以更便利、高效率的方式搜尋及訂購餐點。",
    overview_extra: "這項設計的出發點來自日常點餐時常見的問題，例如訂單等待時間過長、難以找到符合預算與個人喜好的餐點，以及額外的外送費用。對於休息時間有限的上班族或學生而言，這些問題可能讓點餐過程變得更加不便。",
    "overview-extra-2": "為了解決這些問題，我設計了一款能依照餐點類別、價格及餐廳位置尋找美食的應用程式。主要功能包含自動定位、餐點分類、價格篩選、訂單備註及購物車，讓使用者能更輕鬆地找到並選擇想要的餐點。",
    "overview-extra-3": "此外，系統也提供店家使用自有外送人員的選項，增加配送方式的彈性，並協助降低使用者的外送成本。",

    my_role: "我的角色",
    category: "專案類別",
    tools: "使用工具與技術",
    duration: "專案期間",
    fact_role: "UI/UX 設計師｜行動應用程式設計",
    fact_category: "行動應用程式",
    fact_duration: "個人專案｜案例研究",

    final_result: "結束",
    next_project: "下一個專案",
    next_project_title: 'UI 設計 <em>餅乾品牌網站。</em>',
    all_projects: '查看所有專案 <span>↗</span>',
    back_top: "回到頂部 ↑"
  }
};

function setProjectLanguage(language) {
  const translations = projectTranslations[language];
  if (!translations) return;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(translations, key)) {
      element.innerHTML = translations[key];
    }
  });

  const projectIndex = document.getElementById("case-index");
  if (projectIndex) {
    projectIndex.textContent =
      language === "zh-TW" ? "專案 / 03" : "PROJECT / 03";
  }

  document.documentElement.lang =
    language === "zh-TW" ? "zh-Hant-TW" : "en";

  const languageSwitch = document.querySelector(".language-switch");
  if (languageSwitch) {
    languageSwitch.setAttribute(
      "aria-label",
      language === "zh-TW" ? "語言選擇" : "Language selector"
    );
  }

  const menuButton = document.querySelector(".menu-toggle");
  if (menuButton) {
    menuButton.setAttribute(
      "aria-label",
      language === "zh-TW" ? "開啟選單" : "Open menu"
    );
  }

  const navigation = document.querySelector("#site-navigation");
  if (navigation) {
    navigation.setAttribute(
      "aria-label",
      language === "zh-TW" ? "主導覽選單" : "Main navigation"
    );
  }

  document.querySelectorAll(".language-option").forEach((button) => {
    const isActive = button.dataset.lang === language;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("portfolio-language", language);
}

function initializeProjectLanguage() {
  document.querySelectorAll(".language-option").forEach((button) => {
    button.addEventListener("click", () => {
      setProjectLanguage(button.dataset.lang);
    });
  });

  const savedLanguage =
    localStorage.getItem("portfolio-language") || "en";

  setProjectLanguage(savedLanguage);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeProjectLanguage);
} else {
  initializeProjectLanguage();
}
