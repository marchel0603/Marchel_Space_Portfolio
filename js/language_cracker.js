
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
    case_category_text: "WEBSITE DESIGN",
    case_title: 'Cracker <em>Website.</em>',
    case_summary: "A promotional website designed to showcase cracker products, strengthen brand identity, and attract potential customers through an engaging digital experience.",
    explore: 'View project <span>↗</span>',
    process: 'Explore Overview <span>↓</span>',
    hero_meta: "DESIGN ✳ TECHNOLOGY ✳ INTELLIGENCE",
    cover_caption: "PROJECT OVERVIEW / VISUAL PREVIEW",

    overview_kicker: "01 / OVERVIEW",
    overview_label: "THE BIG PICTURE",
    overview_heading: 'Bringing the brand to life through <em>a delightful digital experience.</em>',
    overview_description: "This project focuses on designing a promotional website for a cracker brand, with the goal of introducing its products, building brand awareness, and attracting potential customers.",
    overview_extra: "The website is designed to present the brand in a fun, appealing, and memorable way. Through vibrant colors, playful typography, and eye-catching product visuals, the design creates a consistent brand identity while highlighting the variety of cracker products.",
    "overview-extra-2": "The website also provides clear navigation to help visitors explore the product catalog, learn more about the brand, and get in touch. Overall, the goal is to create an engaging online presence that helps the business promote its products and reach a wider audience.",

    my_role: "MY ROLE",
    category: "CATEGORY",
    tools: "TOOLS & TECHNOLOGIES",
    duration: "DURATION",
    fact_role: "Web Designer",
    fact_category: "Website",
    fact_duration: "Personal Project | Study Case",

    final_result: "END",
    next_project: "NEXT PROJECT",
    next_project_title: 'University <em>AI Assistant.</em>',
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
    case_category_text: "網站設計",
    case_title: '脆餅品牌<em>形象網站。</em>',
    case_summary: "打造具有吸引力的產品宣傳網站，展示脆餅產品、強化品牌形象，並吸引潛在客戶。",
    explore: '查看專案 <span>↗</span>',
    process: '探索專案概覽 <span>↓</span>',
    hero_meta: "設計 ✳ 科技 ✳ 智慧",
    cover_caption: "專案概覽 / 視覺預覽",

    overview_kicker: "01 / 專案概覽",
    overview_label: "專案全貌",
    overview_heading: '透過<em>充滿魅力的數位體驗</em>展現品牌特色。',
    overview_description: "本專案旨在為脆餅品牌設計一個產品宣傳網站，透過網站介紹產品、提升品牌知名度，並吸引潛在客戶。",
    overview_extra: "網站以活潑、有趣且令人印象深刻的方式呈現品牌特色。透過鮮明的色彩、趣味的字體設計及吸引目光的產品圖片，建立一致的品牌形象，同時展示多樣化的脆餅產品。",
    "overview-extra-2": "網站也提供清楚的導覽方式，讓訪客能夠瀏覽產品目錄、了解品牌資訊，並與商家聯繫。整體設計希望打造更具吸引力的線上形象，協助品牌推廣產品並拓展潛在客群。",

    my_role: "我的角色",
    category: "專案類別",
    tools: "使用工具與技術",
    duration: "專案期間",
    fact_role: "網頁設計師",
    fact_category: "網站設計",
    fact_duration: "個人專案｜案例研究",

    final_result: "最終成果",
    next_project: "下一個專案",
    next_project_title: '大學<em>AI 智慧助理。</em>',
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
      language === "zh-TW" ? "專案 / 04" : "PROJECT / 04";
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
