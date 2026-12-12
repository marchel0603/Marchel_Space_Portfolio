
/* =========================================================
   PROJECT PAGE LANGUAGE — ENGLISH / TRADITIONAL CHINESE
   Language codes: en and zh-TW
   ========================================================= */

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
    explore: 'View project <span aria-hidden="true">↗</span>',
    process: 'Explore Overview <span aria-hidden="true">↓</span>',
    cover_caption: "PROJECT OVERVIEW / VISUAL PREVIEW",

    case_category_text: "AI ENGINEERING · MULTIMODAL RAG",
    case_title: 'University <em>AI Assistant.</em>',
    case_summary: "A knowledge-based assistant designed to make university information easier to discover and understand.",

    overview_kicker: "01 / OVERVIEW",
    overview_label: "THE BIG PICTURE",
    overview_heading: 'Making complex information feel <em>simple and accessible.</em>',
    overview_description: "This project began as an initiative to develop an AI Assistant for Yuan Ze University, designed to help students access university-related information more efficiently. It was later expanded and developed into my Master's thesis, focusing on a Multimodal Retrieval-Augmented Generation (RAG) based Question and Answer System.",
    overview_extra: "Throughout the project, I was involved in the entire development process, from designing the system framework and defining its architecture to developing the AI chatbot, designing the user interface, and implementing the system through programming.",

    my_role: "MY ROLE",
    category: "CATEGORY",
    tools: "TOOLS & TECHNOLOGIES",
    duration: "DURATION",
    fact_role: "AI Engineer, Web Development & UI/UX Designer",
    fact_category: "AI Assistant System",
    fact_duration: "Project-based",

    challenge_kicker: "02 / RESPONSIBILITIES & WORK EXPERIENCE",
    challenge_label: "MY CONTRIBUTIONS",
    challenge_title: 'Every meaningful contribution <em>starts with a clear purpose.</em>',
    challenge_description_1: "I was involved throughout the development process, from the initial concept to the final implementation. My responsibilities included designing the system framework and architecture, developing the AI chatbot and its core functionalities, designing the user interface and user experience (UI/UX), and implementing the system through programming.",
    challenge_description_2: "Alongside my academic studies, I gained 1 year and 10 months of part-time work experience in system development. During this period, I contributed to the development and improvement of existing systems, enhancing functionality and supporting ongoing system development in a professional working environment.",
    challenge_goal: "The goal: create an experience that is useful, understandable, and easy to navigate.",

    final_result: "END",
    next_project: "NEXT PROJECT",
    next_project_title: 'Hosting & Domain <em>Platform.</em>',
    all_projects: 'View all projects <span aria-hidden="true">↗</span>',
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
    explore: '查看專案 <span aria-hidden="true">↗</span>',
    process: '探索專案概覽 <span aria-hidden="true">↓</span>',
    cover_caption: "專案概覽 / 視覺預覽",

    case_category_text: "AI 工程 · 多模態 RAG",
    case_title: '元智大學 <em>AI 助理系統。</em>',
    case_summary: "以知識檢索為基礎的智慧助理，協助使用者更輕鬆地搜尋、理解與取得校園資訊。",

    overview_kicker: "01 / 專案概覽",
    overview_label: "專案全貌",
    overview_heading: '讓複雜的資訊變得<em>簡單且容易理解。</em>',
    overview_description: "本專案最初是為元智大學開發 AI 助理的計畫，目的是協助學生更有效率地取得校園相關資訊。之後，專案進一步擴展並發展為我的碩士論文，研究重點為以多模態檢索增強生成（RAG）為基礎的問答系統。",
    overview_extra: "在整個專案中，我參與了完整的開發流程，從系統框架規劃與架構設計，到 AI 聊天機器人的開發、使用者介面設計，以及系統程式實作。",

    my_role: "我的角色",
    category: "專案類別",
    tools: "使用工具與技術",
    duration: "專案期間",
    fact_role: "AI 工程師、網頁開發與 UI/UX 設計師",
    fact_category: "AI 助理系統",
    fact_duration: "依專案時程",

    challenge_kicker: "02 / 職責與工作經驗",
    challenge_label: "我的貢獻",
    challenge_title: '每一項有意義的貢獻，<em>都始於明確的目標。</em>',
    challenge_description_1: "我參與了從最初構想到最終實作的整個開發流程。我的工作包括規劃系統框架與架構、開發 AI 聊天機器人及其核心功能、設計使用者介面與使用者體驗（UI/UX），並透過程式開發完成系統實作。",
    challenge_description_2: "在學期間，我另外累積了一年十個月的兼職系統開發工作經驗。這段期間，我參與既有系統的開發與改善，提升系統功能，並在專業工作環境中支援持續性的系統開發。",
    challenge_goal: "目標：打造實用、容易理解且方便操作的使用體驗。",

    final_result: "結束",
    next_project: "下一個專案",
    next_project_title: '主機與網域<em>管理平台。</em>',
    all_projects: '查看所有專案 <span aria-hidden="true">↗</span>',
    back_top: "回到頂部 ↑"
  }
};


/* =========================================================
   LANGUAGE SWITCH FUNCTION
   ========================================================= */

function setProjectLanguage(language) {
  const translations = projectTranslations[language];

  if (!translations) return;

  // Translate elements with data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;

    if (Object.prototype.hasOwnProperty.call(translations, key)) {
      element.innerHTML = translations[key];
    }
  });

  // Translate dynamic project content
  const directTargets = [
    ["#case-category", "case_category_text"],
    ["#case-title", "case_title"],
    ["#case-summary", "case_summary"],
    ["#overview-heading", "overview_heading"],
    ["#overview-description", "overview_description"],
    ["#overview-extra", "overview_extra"],
    ["#fact-role", "fact_role"],
    ["#fact-category", "fact_category"],
    ["#fact-duration", "fact_duration"],
    ["#challenge-goal", "challenge_goal"],
    ["#next-project-title", "next_project_title"]
  ];

  directTargets.forEach(([selector, key]) => {
    const element = document.querySelector(selector);

    if (
      element &&
      Object.prototype.hasOwnProperty.call(translations, key)
    ) {
      element.innerHTML = translations[key];
    }
  });

  // Translate both contribution paragraphs
  document.querySelectorAll(".challenge-description").forEach((element, index) => {
    const key = index === 0
      ? "challenge_description_1"
      : "challenge_description_2";

    if (translations[key]) {
      element.textContent = translations[key];
    }
  });

  // Update document language
  document.documentElement.lang =
    language === "zh-TW" ? "zh-Hant-TW" : "en";

  // Update accessibility labels
  document.querySelector(".language-switch")?.setAttribute(
    "aria-label",
    language === "zh-TW" ? "語言選擇" : "Language selector"
  );

  document.querySelector(".menu-toggle")?.setAttribute(
    "aria-label",
    language === "zh-TW" ? "開啟選單" : "Open menu"
  );

  document.querySelector("#site-navigation")?.setAttribute(
    "aria-label",
    language === "zh-TW" ? "主導覽選單" : "Main navigation"
  );

  // Save selected language
  localStorage.setItem("portfolio-language", language);

  // Update language button states
  document.querySelectorAll(".language-option").forEach((button) => {
    const active = button.dataset.lang === language;

    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
}


/* =========================================================
   INITIALIZE LANGUAGE SWITCH
   ========================================================= */

function initializeProjectLanguage() {

  document.querySelectorAll(".language-option").forEach((button) => {
    button.addEventListener("click", () => {
      setProjectLanguage(button.dataset.lang);
    });
  });

  // Restore saved language
  const savedLanguage =
    localStorage.getItem("portfolio-language") || "en";

  setProjectLanguage(savedLanguage);
}


// Wait until HTML is loaded before attaching events
if (document.readyState === "loading") {
  document.addEventListener(
    "DOMContentLoaded",
    initializeProjectLanguage
  );
} else {
  initializeProjectLanguage();
}
