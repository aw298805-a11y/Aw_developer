// ===== TRANSLATIONS =====
const translations = {
  en: {
    // Navbar
    nav_about: 'About',
    nav_skills: 'Skills',
    nav_projects: 'Projects',
    nav_home: '🏠 Home',
    nav_casestudy: 'Case Study',
    nav_blog: 'Blog',
    nav_contact: 'Contact',
    nav_hire: 'Hire Me',
    nav_theme: '🌙 Dark / Light Mode',

    // Hero
    hero_badge: '● WEB DEVELOPER',
    hero_h1: 'Building <span class="highlight">modern,<br></span> powerful <span class="highlight">websites</span>',
    hero_p: 'I design and develop fast, clean, and professional websites that help businesses grow and stand out online.',
    hero_btn1: 'View Projects →',
    hero_btn2: "Let's Talk 💬",
    hero_stat1_label: 'Projects Completed',
    hero_stat2_label: 'Years Experience',
    hero_stat3: 'Available for work',

    // Services
    svc1_title: 'Web Development',
    svc1_p: 'Full-stack websites built from scratch with clean code and modern technologies.',
    svc2_title: 'UI / UX Design',
    svc2_p: 'Beautiful, user-friendly interfaces designed to convert visitors into clients.',
    svc3_title: 'Frontend Development',
    svc3_p: 'Responsive and pixel-perfect frontends using React, HTML, CSS, and JavaScript.',
    svc4_title: 'Backend & APIs',
    svc4_p: 'Robust backends with Laravel, Node.js, and MySQL to power your application.',

    // Tech
    tech_title: 'Technologies I Work With',

    // Contact
    contact_h3: "Let's build something great",
    contact_p: "Have a project in mind or just want to connect?<br/>I'd love to hear from you.",
    contact_btn: 'Send Message →',
    footer_copy: '© 2024 Ahmed Wael. All rights reserved.',
    footer_privacy: 'Privacy Policy',
    footer_terms: 'Terms of Use',

    // Projects page
    proj_label: 'MY WORK',
    proj_h1: 'Project<span class="highlight">s</span>',
    proj_p: "A collection of websites and apps I've built with passion and precision.",
    proj_empty: 'No projects yet. Check back soon!',
    proj_cta: 'View Project',

    // Lang button
    lang_btn: 'عربي',
  },

  ar: {
    // Navbar
    nav_about: 'عنا',
    nav_skills: 'المهارات المستخدمة',
    nav_projects: 'المشاريع',
    nav_home: '🏠 الرئيسية',
    nav_casestudy: 'دراسة حالة',
    nav_blog: 'المدونة',
    nav_contact: 'تواصل',
    nav_hire: 'للتوظيف',
    nav_theme: '🌙 داكن / فاتح',

    // Hero
    hero_badge: '● مطور ويب',
    hero_h1: 'أبني <span class="highlight">مواقع<br></span> احترافية <span class="highlight">متميزة</span>',
    hero_p: 'أصمم وأطور مواقع إلكترونية سريعة وأنيقة تساعد الشركات على النمو والتميز على الإنترنت.',
    hero_btn1: 'عرض المشاريع →',
    hero_btn2: 'تحدث معنا 💬',
    hero_stat1_label: 'مشروع منجز',
    hero_stat2_label: 'سنوات خبرة',
    hero_stat3: 'متاح للعمل',

    // Services
    svc1_title: 'تطوير المواقع',
    svc1_p: 'مواقع متكاملة من الصفر بكود نظيف وتقنيات حديثة.',
    svc2_title: 'تصميم UI / UX',
    svc2_p: 'واجهات جميلة وسهلة الاستخدام مصممة لتحويل الزوار إلى عملاء.',
    svc3_title: 'تطوير الفرونت إند',
    svc3_p: 'واجهات متجاوبة ودقيقة باستخدام React وHTML وCSS وJavaScript.',
    svc4_title: 'الباك إند والـ APIs',
    svc4_p: 'خوادم قوية باستخدام Laravel وNode.js وMySQL لتشغيل تطبيقك.',

    // Tech
    tech_title: 'التقنيات التي أعمل بها',

    // Contact
    contact_h3: 'لنبني شيئاً رائعاً معاً',
    contact_p: 'هل لديك مشروع في ذهنك أو تريد التواصل فقط؟<br/>يسعدني سماعك.',
    contact_btn: 'أرسل رسالة →',
    footer_copy: '© 2024 أحمد وائل. جميع الحقوق محفوظة.',
    footer_privacy: 'سياسة الخصوصية',
    footer_terms: 'شروط الاستخدام',

    // Projects page
    proj_label: 'أعمالي',
    proj_h1: 'المشاريع<span class="highlight"></span>',
    proj_p: 'مجموعة من المواقع والتطبيقات التي طورتها بشغف ودقة.',
    proj_empty: 'لا توجد مشاريع بعد. تابعنا قريباً!',
    proj_cta: 'عرض المشروع',

    // Lang button
    lang_btn: 'English',
  }
};

// ===== LANG LOGIC =====
function getLang() {
  return localStorage.getItem('aw_lang') || 'en';
}

function setLang(lang) {
  localStorage.setItem('aw_lang', lang);
  applyLang(lang);
}

function applyLang(lang) {
  const t = translations[lang];
  const isAr = lang === 'ar';

  document.documentElement.lang = lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', isAr);
  document.body.dir = isAr ? 'rtl' : 'ltr';

  // update all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // update placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // update lang toggle buttons
  document.querySelectorAll('.lang-toggle').forEach(btn => {
    btn.textContent = t.lang_btn;
  });

  // update page title direction
  const isProjectsPage = window.location.pathname.includes('projects');
  if (isProjectsPage) {
    document.title = isAr
      ? 'المشاريع | أحمد وائل – مطور ويب'
      : 'Projects | Ahmed Wael – Full-Stack Web Developer Portfolio';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isAr
      ? 'استعرض مشاريع أحمد وائل في تطوير المواقع – مواقع حديثة وتطبيقات ويب مبنية بـ React وLaravel وNode.js.'
      : "Explore Ahmed Wael's portfolio of web development projects built with React, Laravel, and Node.js.");
  } else {
    document.title = isAr
      ? 'أحمد وائل | مطور ويب متكامل – React وLaravel وNode.js'
      : 'Ahmed Wael | Full-Stack Web Developer – React, Laravel, Node.js';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', isAr
      ? 'أحمد وائل مطور ويب محترف متخصص في React وLaravel وNode.js وتصميم UI/UX. يبني مواقع سريعة وحديثة تساعد الشركات على النمو.'
      : 'Ahmed Wael is a professional full-stack web developer specializing in React, Laravel, Node.js, and UI/UX design. Building fast, modern, and scalable websites.');
  }

  // update html lang attribute for SEO
  document.documentElement.setAttribute('lang', lang);
}

function toggleLang() {
  const current = getLang();
  setLang(current === 'en' ? 'ar' : 'en');
}

// Auto-apply on load
document.addEventListener('DOMContentLoaded', () => {
  applyLang(getLang());
});
