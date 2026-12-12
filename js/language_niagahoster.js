
/* =====================================================
   NIAGAHOSTER PROJECT PAGE
   English / Traditional Chinese
   ===================================================== */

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
    case_category_text: "UI/UX DESIGN · REDESIGN",
    case_title: 'Hosting & Domain Platform <em>Niagahoster.</em>',
    case_summary: "Simplifying the hosting experience through intuitive design and a seamless checkout journey.",
    explore: 'View project <span>↗</span>',
    process: 'Explore Overview <span>↓</span>',
    cover_caption: "PROJECT OVERVIEW / VISUAL PREVIEW",

    overview_kicker: "01 / OVERVIEW",
    overview_label: "THE BIG PICTURE",
    overview_heading: 'Making hosting purchases <em> simple and intuitive.</em>',
    overview_description: "Niagahoster is a web hosting platform that aims to improve its checkout conversion rate by making the purchasing experience simpler and more intuitive.",
    overview_extra: "Based on my research and exploration of the existing website, I identified several usability issues that could make users feel confused when selecting hosting plans and additional services. The checkout process also involved unnecessary steps, requiring users to navigate through a cart page before proceeding to payment.",
    overview_extra_2: "This UI/UX redesign focuses on simplifying hosting package selection, improving content organization, reducing unnecessary advertisements, and creating a more direct checkout flow to help users complete their purchases with greater ease.",

    my_role: "MY ROLE",
    category: "CATEGORY",
    tools: "TOOLS & TECHNOLOGIES",
    duration: "DURATION",
    fact_role: "UI/UX Designer | Web Design",
    fact_category: "Website",
    fact_duration: "Personal Project | Study Case",

    final_result: "END",
    next_project: "NEXT PROJECT",
    next_project_title: 'Food Delivery <em>App.</em>',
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
    case_category_text: "UI/UX 設計 · 網站改版",
    case_title: '主機與網域服務平台 <em>Niagahoster。</em>',
    case_summary: "透過直覺化的設計簡化主機服務選擇，打造更流暢的結帳體驗。",
    explore: '查看專案 <span>↗</span>',
    process: '探索專案概覽 <span>↓</span>',
    cover_caption: "專案概覽 / 視覺預覽",

    overview_kicker: "01 / 專案概覽",
    overview_label: "專案全貌",
    overview_heading: '購買主機服務<em>簡單直覺。</em>',
    overview_description: "Niagahoster 是一個網頁主機服務平台。本專案旨在透過簡化購買體驗，讓使用者更輕鬆且直覺地選擇服務，進而提升結帳完成率。",
    overview_extra: "透過研究與實際操作現有網站，我發現使用者在選擇主機方案及附加服務時，可能會因為選項過多、資訊不夠清楚而感到困惑。此外，原有的結帳流程需要使用者先前往購物車頁面，再繼續進行付款，增加了不必要的操作步驟。",
    overview_extra_2: "本次 UI/UX 改版著重於簡化主機方案的選擇、改善資訊呈現方式、減少不必要的廣告，並建立更直接的結帳流程，讓使用者能夠更輕鬆、順暢地完成購買。",

    my_role: "我的角色",
    category: "專案類別",
    tools: "使用工具與技術",
    duration: "專案期間",
    fact_role: "UI/UX 設計師 | 網頁設計",
    fact_category: "網站設計",
    fact_duration: "個人專案｜案例研究",

    final_result: "結束",
    next_project: "下一個專案",
    next_project_title: '美食外送 <em>應用程式。</em>',
    all_projects: '查看所有專案 <span>↗</span>',
    back_top: "回到頂部 ↑"
  }
};


/* =====================================================
   LANGUAGE SWITCH FUNCTION
   ===================================================== */

function setProjectLanguage(language) {
  const translations = projectTranslations[language];

  if (!translations) return;

  // Translate all elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(translations, key)) {
      element.innerHTML = translations[key];
    }
  });

  // Update project index
  const projectIndex = document.getElementById("case-index");

  if (projectIndex) {
    projectIndex.textContent =
      language === "zh-TW" ? "專案 / 02" : "PROJECT / 02";
  }

  // Update language attribute
  document.documentElement.lang =
    language === "zh-TW" ? "zh-Hant-TW" : "en";

  // Update accessibility labels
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

  // Update language button states
  document.querySelectorAll(".language-option").forEach((button) => {
    const isActive = button.dataset.lang === language;

    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  // Save selected language
  localStorage.setItem("portfolio-language", language);
}


/* =====================================================
   INITIALIZE LANGUAGE SWITCH
   ===================================================== */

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


// Wait until HTML is ready
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeProjectLanguage
  );
} else {
  initializeProjectLanguage();
}
