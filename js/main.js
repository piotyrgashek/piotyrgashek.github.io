/* ============================================================
   Petro Hashenko — portfolio
   Language toggle (EN/UA), scroll reveals, stat counters,
   particle hero, sticky nav. No dependencies.
   ============================================================ */
(function () {
  "use strict";

  /* ---------------- i18n ---------------- */

  var I18N = {
    en: {
      "meta.title": "Petro Hashenko — Engineering Manager · Telecom & Cloud Platforms",
      "meta.desc": "Engineering Manager with 14+ years of experience shipping telecom and cloud messaging platforms. Delivery leadership, distributed-systems architecture, applied AI in engineering.",
      "nav.name": "Petro Hashenko",
      "nav.about": "About",
      "nav.experience": "Experience",
      "nav.work": "Work",
      "nav.skills": "Skills",
      "nav.references": "References",
      "nav.contact": "Contact",
      "nav.cta": "Get in touch",
      "hero.eyebrow": "Engineering Manager · 14+ years",
      "name.h1": "Petro Hashenko",
      "hero.pitch": "I turn complex systems and business requirements into reliable production platforms.",
      "hero.sub": "Delivery leadership · Telecom & cloud messaging · Distributed-systems architecture · Applied AI in engineering",
      "hero.loc": "Kyiv, Ukraine",
      "hero.remote": "open to remote — US / UK / Canada",
      "hero.email": "Email me",
      "stat.years.label": "years in engineering",
      "stat.team.label": "engineers led, 6+ years",
      "stat.msgs.label": "messages routed per month",
      "stat.attrition.label": "team attrition, 3+ years",
      "about.title": "About",
      "about.p1": "Engineering Manager with 14+ years of experience building and scaling products across enterprise IT and telecommunications — from a consumer texting app to the message-routing core that carries all of a company's SMS/MMS traffic. My work combines engineering leadership, technical architecture, and delivery management: keeping the roadmap current and the product and engineering sides in sync.",
      "about.p2": "Six plus years as a Tech Lead and Engineering Manager, including 4+ years of formal people management: remote teams, hiring, onboarding, talent development, 9-Box performance management, capacity planning and forecasting. Zero team attrition for 3+ years — including through a two-year organizational transition — with predictable delivery and stable release cadences driven by delivery metrics.",
      "about.p3": "I bring AI into engineering the way it should be measured — by delivery impact, not tool usage: Spec-Driven Development, coding agents integrated into delivery workflows, risk-based review of AI-generated code. Hands-on: a self-hosted inference stack (NInfer, C++/CUDA, Anthropic-compatible API) runs coding agents against local open-weight LLMs, keeping code and context in a controlled environment.",
      "exp.title": "Experience",
      "exp.a1.co": "Alianza Inc.",
      "exp.a1.role": "Engineering Manager (team of 8)",
      "exp.a1.date": "2022 — present",
      "exp.a1.loc": "Utah, US / Remote",
      "exp.a1.b1": "Message routing platform (high-throughput event-driven pipeline for all company SMS/MMS traffic): architecture → production in 11 months; 11+ months in production with zero downtime, 320,000+ messages/month, new carriers onboarded without service interruption",
      "exp.a1.b2": "Campaign Registry (A2P/10DLC brand and campaign registration for US carriers): standalone core service with an OpenAPI contract; 2025 migration to the carriers' new API specification with E2E coverage",
      "exp.a1.b3": "Alianza Connect (consumer texting app): real-time presence, cross-device conversation history, MMS media processing with 18-month retention",
      "exp.a1.b4": "Team and delivery: hiring, onboarding, 9-Box, capacity planning and forecasting, delivery metrics and dashboards; zero team attrition through a 2-year organizational transition",
      "exp.a2.co": "Alianza Inc.",
      "exp.a2.role": "Tech Lead, BTM (two teams of 11)",
      "exp.a2.date": "2020 — 2021",
      "exp.a2.loc": "Utah, US",
      "exp.a2.b1": "Migrated the messaging platform from a Perl monolith to Java microservices on AWS; Terraform IaC and CI/CD",
      "exp.a2.b2": "Shipped campaign automation for business customers: chatbots, smart auto-replies, per-campaign traffic analytics",
      "exp.a2.b3": "Integrated US carrier APIs (Bandwidth, SignalWire) for SMS/MMS delivery",
      "exp.a3.co": "Telecom Carrier (Belgium)",
      "exp.a3.role": "Senior Lead Software Engineer",
      "exp.a3.date": "2018 — 2020",
      "exp.a3.loc": "Brussels",
      "exp.a3.b1": "Reverse engineering of monolithic media galleries; API gateways and REST facades for SMSHub/Titan",
      "exp.a3.b2": "Introduction of microservice architecture and cluster deployment",
      "exp.a3.b3": "Swagger-based API contracts; data analytics on Elastic Stack",
      "exp.a4.co": "Ajax Systems",
      "exp.a4.role": "Senior Java Developer",
      "exp.a4.date": "2016 — 2018",
      "exp.a4.loc": "Kyiv, Ukraine",
      "exp.a4.b1": "High-load IoT security platform: architecture and performance optimization, scalable backend services",
      "exp.a4.b2": "Code review and team collaboration",
      "exp.a5.co": "SoftServe",
      "exp.a5.role": "Mid-level Java Developer",
      "exp.a5.date": "2015 — 2016",
      "exp.a5.loc": "Kyiv, Ukraine",
      "exp.a5.b1": "Secure file sharing and mobile ecosystem services; requirements analysis and refactoring",
      "exp.a6.co": "Infopulse",
      "exp.a6.role": "Java Developer",
      "exp.a6.date": "2012 — 2015",
      "exp.a6.loc": "Kyiv, Ukraine",
      "exp.a6.b1": "Business process management systems; API development and integration for banking and enterprise backends",
      "exp.a7.co": "Freelance",
      "exp.a7.role": "C# Developer",
      "exp.a7.date": "2011 — 2012",
      "exp.a7.loc": "Remote",
      "exp.a7.b1": "Custom desktop and backend application development",
      "work.title": "Selected work",
      "case.badge": "personal project",
      "case.r1.t": "Message routing platform",
      "case.r1.d": "High-throughput event-driven pipeline routing 100% of the company's SMS/MMS traffic. Led from architecture to production in 11 months — then 11+ months in production with zero downtime, 320,000+ messages routed monthly, and new carrier integrations shipped without service interruption.",
      "case.r2.t": "A2P / 10DLC Campaign Registry",
      "case.r2.d": "Standalone core service for US-carrier brand and campaign registration (A2P/10DLC compliance), exposed as a clean OpenAPI contract. Migrated to the carriers' new API specification in 2025 with full end-to-end coverage.",
      "case.r3.t": "NInfer — local AI engineering stack",
      "case.r3.d": "Self-hosted C++/CUDA inference server with an Anthropic-compatible API, running coding agents (Claude Code) against local open-weight LLMs. Data residency, zero token egress, cost control — the hands-on proof behind how I bring AI into delivery.",
      "case.r4.t": "Perl → microservices migration",
      "case.r4.d": "Took the BTM messaging platform from a Perl monolith to Java microservices on AWS while it stayed in production — Terraform IaC, CI/CD, US carrier integrations (Bandwidth, SignalWire) — from MVP to a stable release cycle.",
      "skills.title": "Skills",
      "skill.g1": "Programming & technologies",
      "skill.g2": "Architecture",
      "skill.g3": "Methodologies",
      "skill.g4": "DevOps & infrastructure",
      "skill.g5": "Databases",
      "skill.g6": "Tooling",
      "skill.g7": "Testing",
      "skill.g8": "AI / GenAI",
      "ref.title": "References",
      "ref.r1.role": "Senior Product Manager",
      "ref.r2.role": "Software Architect",
      "ref.r3.role": "Senior Software Engineer",
      "ref.note": "Letters of recommendation available on request.",
      "contact.title": "Contact",
      "contact.lead": "Open to Engineering Manager and Director-track roles — remote, US / UK / Canada time zones.",
      "contact.email": "Email",
      "footer.built": "Built with plain HTML, CSS and JavaScript — no frameworks, no trackers.",
      "name.footer": "Petro Hashenko"
    },
    uk: {
      "meta.title": "Петро Гашенко — Інженерний менеджер · Телеком та хмарні платформи",
      "meta.desc": "Інженерний менеджер з 14+ роками досвіду в телекомунікаціях та хмарних месенджинг-платформах. Delivery-лідерство, архітектура розподілених систем, застосований AI в інженерії.",
      "nav.name": "Петро Гашенко",
      "nav.about": "Про мене",
      "nav.experience": "Досвід",
      "nav.work": "Проєкти",
      "nav.skills": "Навички",
      "nav.references": "Рекомендації",
      "nav.contact": "Контакт",
      "nav.cta": "Зв'язатися",
      "hero.eyebrow": "Інженерний менеджер · 14+ років",
      "name.h1": "Петро Гашенко",
      "hero.pitch": "Перетворюю складні системи та бізнес-вимоги на надійні production-платформи.",
      "hero.sub": "Delivery-лідерство · Телеком і хмарний месенджинг · Архітектура розподілених систем · Застосований AI в інженерії",
      "hero.loc": "Київ, Україна",
      "hero.remote": "відкритий до віддаленої роботи — США / UK / Канада",
      "hero.email": "Написати мені",
      "stat.years.label": "років в інженерії",
      "stat.team.label": "інженерів під керівництвом, 6+ років",
      "stat.msgs.label": "повідомлень, маршрутизованих щомісяця",
      "stat.attrition.label": "плинність команди, 3+ роки",
      "about.title": "Про мене",
      "about.p1": "Інженерний менеджер із понад 14-річним досвідом побудови та масштабування продуктів у корпоративному IT та телекомунікаціях — від консюмерського месенджинг-додатка до core-платформи маршрутизації, що несе весь SMS/MMS-трафік компанії. Поєдную інженерне лідерство, технічну архітектуру та delivery-менеджмент: актуальна roadmap і синхронізація продукту з інженерією.",
      "about.p2": "Понад 6 років інженерного лідерства в ролі Tech Lead та Engineering Manager, включно з понад 4 роками формального управління людьми: віддалені команди, найм, onboarding, розвиток талантів, 9-Box, capacity-планування, прогнозування. Нульова плинність команди понад 3 роки — включно з двома роками організаційної трансформації — та передбачуваний delivery на основі delivery-метрик.",
      "about.p3": "Впроваджую AI в інженерії так, як його слід вимірювати — за впливом на delivery, а не за використанням інструментів: spec-driven development (SDD), coding-агенти в delivery-процесах, ризик-орієнтований code review AI-кодів. Практика: self-hosted inference-стек (NInfer, C++/CUDA, Anthropic-сумісний API), на якому coding-агенти працюють на локальних open-weight LLM — код і контекст залишаються в контрольованому середовищі.",
      "exp.title": "Досвід роботи",
      "exp.a1.co": "Alianza Inc.",
      "exp.a1.role": "Інженерний менеджер (команда з 8 людей)",
      "exp.a1.date": "2022 — нині",
      "exp.a1.loc": "Юта, США / віддалено",
      "exp.a1.b1": "Платформа маршрутизації повідомлень (event-driven pipeline всього SMS/MMS-трафіку компанії): від архітектури до production за 11 місяців; 11+ місяців у production без збоїв, 320 000+ повідомлень/міс., підключення нових операторів без зупинки сервісу",
      "exp.a1.b2": "Campaign Registry (реєстрація брендів і кампаній US-операторів, A2P/10DLC-комплаєнс): окремий core-сервіс із OpenAPI-контрактом; у 2025 — міграція на нову API-специфікацію операторів із E2E-покриттям",
      "exp.a1.b3": "Alianza Connect (консюмерський додаток): real-time presence, історія розмов між пристроями, обробка MMS-медіа зі зберіганням 18 місяців",
      "exp.a1.b4": "Команда та delivery: найм, onboarding, 9-Box, capacity-планування, прогнозування, delivery-метрики та дашборди; нульова плинність команди протягом 2 років організаційних змін",
      "exp.a2.co": "Alianza Inc.",
      "exp.a2.role": "Tech Lead, BTM (дві команди по 11)",
      "exp.a2.date": "2020 — 2021",
      "exp.a2.loc": "Юта, США",
      "exp.a2.b1": "Міграція месенджинг-платформи з Perl-моноліту на Java-мікросервіси (AWS); IaC (Terraform), CI/CD",
      "exp.a2.b2": "Автоматизація кампаній для бізнес-клієнтів: чат-боти, smart auto-replies, аналітика трафіку по кампаніях",
      "exp.a2.b3": "Інтеграція US-API операторів зв'язку (Bandwidth, SignalWire) для доставки SMS/MMS",
      "exp.a3.co": "Телекомунікаційний оператор (Бельгія)",
      "exp.a3.role": "Старший ведучий інженер ПЗ",
      "exp.a3.date": "2018 — 2020",
      "exp.a3.loc": "Брюссель",
      "exp.a3.b1": "Зворотний інжиніринг монолітних медіагалерей; API-шлюзи та REST-фасади для SMSHub/Titan",
      "exp.a3.b2": "Впровадження мікросервісної архітектури та кластерного розгортання",
      "exp.a3.b3": "API-контракти на основі Swagger; аналітика даних на Elastic Stack",
      "exp.a4.co": "Ajax Systems",
      "exp.a4.role": "Старший розробник Java",
      "exp.a4.date": "2016 — 2018",
      "exp.a4.loc": "Київ, Україна",
      "exp.a4.b1": "Високонавантажена IoT-платформа безпеки: оптимізація архітектури та продуктивності, масштабовані backend-сервіси",
      "exp.a4.b2": "Code review та командна співпраця",
      "exp.a5.co": "SoftServe",
      "exp.a5.role": "Розробник Java (middle)",
      "exp.a5.date": "2015 — 2016",
      "exp.a5.loc": "Київ, Україна",
      "exp.a5.b1": "Secure file sharing і сервіси мобільної екосистеми; аналіз вимог та рефакторинг",
      "exp.a6.co": "Infopulse",
      "exp.a6.role": "Розробник Java",
      "exp.a6.date": "2012 — 2015",
      "exp.a6.loc": "Київ, Україна",
      "exp.a6.b1": "Системи управління бізнес-процесами; API-розробка та інтеграції для банківських і enterprise-backend рішень",
      "exp.a7.co": "Фріланс",
      "exp.a7.role": "Розробник C#",
      "exp.a7.date": "2011 — 2012",
      "exp.a7.loc": "Віддалено",
      "exp.a7.b1": "Розробка десктопних та backend-застосунків",
      "work.title": "Вибрані проєкти",
      "case.badge": "особистий проєкт",
      "case.r1.t": "Платформа маршрутизації повідомлень",
      "case.r1.d": "Event-driven pipeline високої пропускної здатності, що маршрутизує 100% SMS/MMS-трафіку компанії. Від архітектури до production за 11 місяців — далі 11+ місяців у production без збоїв, 320 000+ повідомлень щомісяця та інтеграції нових операторів без зупинки сервісу.",
      "case.r2.t": "Campaign Registry — A2P / 10DLC",
      "case.r2.d": "Окремий core-сервіс реєстрації брендів і кампаній US-операторів (A2P/10DLC-комплаєнс) із чистим OpenAPI-контрактом. У 2025 — міграція на нову API-специфікацію операторів з повним E2E-покриттям.",
      "case.r3.t": "NInfer — локальний AI-стек",
      "case.r3.d": "Self-hosted inference-сервер на C++/CUDA з Anthropic-сумісним API, на якому coding-агенти (Claude Code) працюють на локальних open-weight LLM. Резиденція даних, нульовий вихід токенів назовні, контроль витрат — практичний доказ того, як я впроваджую AI в delivery.",
      "case.r4.t": "Міграція з Perl на мікросервіси",
      "case.r4.d": "Переніс месенджинг-платформу BTM з Perl-моноліту на Java-мікросервіси в AWS, не зупиняючи production — Terraform IaC, CI/CD, інтеграції US-операторів (Bandwidth, SignalWire) — від MVP до стабільного release-циклу.",
      "skills.title": "Навички",
      "skill.g1": "Програмування / технології",
      "skill.g2": "Архітектура",
      "skill.g3": "Методології",
      "skill.g4": "DevOps / інфраструктура",
      "skill.g5": "Бази даних",
      "skill.g6": "Інструменти",
      "skill.g7": "Тестування",
      "skill.g8": "AI / GenAI",
      "ref.title": "Рекомендації",
      "ref.r1.role": "Старший продуктовий менеджер",
      "ref.r2.role": "Архітектор ПЗ",
      "ref.r3.role": "Старший інженер ПЗ",
      "ref.note": "Рекомендаційні листи — за запитом.",
      "contact.title": "Контакт",
      "contact.lead": "Відкритий до ролей Engineering Manager та Director-track — віддалено, часові пояси США / UK / Канада.",
      "contact.email": "Пошта",
      "footer.built": "Зроблено на чистих HTML, CSS і JavaScript — без фреймворків і трекерів.",
      "name.footer": "Петро Гашенко"
    }
  };

  var LANG_KEY = "ph_lang";
  var lang = "en";
  try {
    var saved = localStorage.getItem(LANG_KEY);
    if (saved && I18N[saved]) lang = saved;
  } catch (e) { /* private mode */ }

  function applyLang(next) {
    lang = I18N[next] ? next : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode */ }
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict["meta.title"];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict["meta.desc"]);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (key === "meta.title" || key === "meta.desc") return;
      if (dict[key] !== undefined) el.textContent = dict[key];
    });
    var enBtn = document.getElementById("langEn");
    var ukBtn = document.getElementById("langUk");
    enBtn.classList.toggle("is-active", lang === "en");
    ukBtn.classList.toggle("is-active", lang === "uk");
    enBtn.setAttribute("aria-pressed", String(lang === "en"));
    ukBtn.setAttribute("aria-pressed", String(lang === "uk"));
  }

  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var reducedMotion = motionQuery.matches;
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener("change", function (e) { reducedMotion = e.matches; });
  }

  /* ---------------- stat counters ---------------- */

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reducedMotion || target <= 0) {
      el.textContent = String(target) + suffix;
      return;
    }
    var duration = 1400;
    var start = performance.now();
    function tick(now) {
      var p = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- reveals + counters ---------------- */

  var revealEls = document.querySelectorAll(".reveal");
  var useIO = "IntersectionObserver" in window;

  if (reducedMotion || !useIO) {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
    document.querySelectorAll(".stat-value[data-count]").forEach(animateCounter);
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        entry.target.querySelectorAll(".stat-value[data-count]").forEach(function (el) {
          if (!el.dataset.done) {
            el.dataset.done = "1";
            animateCounter(el);
          }
        });
        revealIO.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------------- particle hero ---------------- */

  (function initParticles() {
    var canvas = document.getElementById("particles");
    if (reducedMotion || !canvas) return;
    var ctx = canvas.getContext("2d");
    var width = 0, height = 0, dpr = 1;
    var nodes = [];
    var raf = null, running = false, heroVisible = true;
    var LINK_DIST = 110;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      var rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function seed() {
      nodes = [];
      var desired = Math.round((width * height) / 22000);
      var count = Math.max(30, Math.min(70, desired));
      for (var i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.8
        });
      }
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      var i, j, n, a, b, dx, dy, d2, alpha;
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -10) n.x = width + 10; else if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10; else if (n.y > height + 10) n.y = -10;
      }
      ctx.lineWidth = 1;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j];
          dx = a.x - b.x;
          dy = a.y - b.y;
          d2 = dx * dx + dy * dy;
          if (d2 < LINK_DIST * LINK_DIST) {
            alpha = (1 - Math.sqrt(d2) / LINK_DIST) * 0.28;
            ctx.strokeStyle = "rgba(77, 163, 255," + alpha.toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = "rgba(34, 211, 238, 0.55)";
      for (i = 0; i < nodes.length; i++) {
        n = nodes[i];
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }
    function stop() {
      if (running) {
        running = false;
        cancelAnimationFrame(raf);
        raf = null;
      }
    }
    function sync() {
      if (heroVisible && !document.hidden) start(); else stop();
    }

    resize();
    seed();

    var resizeTimer = null;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); seed(); }, 150);
    });

    if (useIO) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { heroVisible = e.isIntersecting; });
        sync();
      }, { threshold: 0.02 }).observe(canvas.parentElement);
    } else {
      start();
    }

    document.addEventListener("visibilitychange", sync);
  })();

  /* ---------------- sticky nav ---------------- */

  var nav = document.querySelector(".nav");
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------- scrollspy ---------------- */

  var spyLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-links a[href^='#']"));
  var spyTargets = spyLinks
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);
  if (useIO && spyTargets.length) {
    var spyIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        spyLinks.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spyTargets.forEach(function (s) { spyIO.observe(s); });
  }

  /* ---------------- mobile menu ---------------- */

  var burger = document.getElementById("navBurger");
  var navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.closest("a")) {
      navLinks.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------------- misc ---------------- */

  document.getElementById("year").textContent = String(new Date().getFullYear());

  document.getElementById("langEn").addEventListener("click", function () { applyLang("en"); });
  document.getElementById("langUk").addEventListener("click", function () { applyLang("uk"); });
  applyLang(lang);
})();
