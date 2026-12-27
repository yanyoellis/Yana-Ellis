const commercialProjects = [
  { id: "on-off", name: "ON/OFF", industry: "Lighting Design & Custom Manufacturing", location: "Warsaw, Poland", type: "Custom neon signage studio · Product configurator · Commercial website", role: "Brand Strategy · Naming & Visual Identity · Art Direction · UX/UI · Product Customization · Creative Frontend", link: "https://on-off.best", cover: "https://on-off.best/media/cafe.webp", tone: "neon", overview: "An in-development public website for an independent custom LED-neon studio, combining studio presentation, product discovery, interior concepts and a working neon configurator.", details: ["Business context: the studio creates made-to-order LED neon signs for homes, venues, businesses, weddings and events.", "Design focus: connect brand expression, visual inspiration and product configuration in one clear journey.", "Status: the public frontend and configurator are available; the case study describes the implemented experience without claiming completed production outcomes."] },
  { id: "3345", name: "33 & 45", industry: "Music & Retail", location: "Berlin, Germany", type: "Independent record store · Digital catalogue · Listening Room", role: "Brand Strategy · UX/UI · Creative Frontend", link: "https://3345.store", cover: "assets/commercial-cases/3345/hero.webp?v=9c281115", tone: "paper", overview: "An in-development digital record store for an independent Berlin music business.", details: ["Focus: brand strategy, visual identity, tactile catalogue discovery and listening experience.", "Features: catalogue browsing, genre discovery, record detail pages, favourites, reservation preview, editorial content and an interactive Listening Room.", "Status: the public site is an in-development concept; online payments, binding orders and server-side reservations are not presented as finished services."] },
  { id: "seve-deve", name: "SÈVE D’ÈVE", industry: "Luxury Fragrance / Digital Boutique", location: "Barbizon, France", type: "Interactive fragrance boutique · Brand experience", role: "Brand Strategy · Art Direction · UX/UI · Creative Frontend", link: "https://sevedeve.shop", cover: "assets/commercial-cases/seve-deve/collection-les-huit-essences.webp", tone: "warm", overview: "An interactive digital boutique for a French fragrance house, connecting identity, olfactory discovery and sensory interaction.", details: ["Status: in development with a public visual website.", "Focus: brand strategy, product storytelling, collection discovery and sensory interface design.", "Commercial infrastructure, online sales and server-side form processing are not presented as connected."] },
  { id: "maria", name: "MARIA APARTMENTS", industry: "Hospitality / Property Management", location: "Ternopil, Ukraine", type: "Website · Booking Platform · Business Automation", role: "UX/UI · Web Design · Brand Identity · Operations", link: "https://www.bymariaapartments.com", cover: "assets/commercial-covers/maria-apartments.png", tone: "warm", overview: "A complete digital transformation for a 19-apartment rental business, connecting brand identity, booking, online payments, guest communication and operational workflows.", details: ["Business context: a multi-property accommodation business needed one clear system for guests and day-to-day operations.", "My role: UX/UI, web design, brand identity, booking flows, automation planning, SMM and guest experience.", "Deliverables: website, booking experience, payment flow, administrative processes, Telegram communication and branded materials."] },
  { id: "arced", name: "ARCED", industry: "Construction / Home Improvement", location: "Winnipeg, Canada", type: "Two commercial websites · Digital presence", role: "UX/UI · Web Design · Development · Brand Identity", cover: "assets/commercial-covers/arced-construction.png", coverSecond: "assets/commercial-covers/arced-tile.png", links: [{ label: "ARCED Construction", href: "https://arcedconstruction.ca" }, { label: "ARCED Tile", href: "https://arcedtile.ca" }], tone: "stone", overview: "One commercial case covering two connected but independent websites for construction and specialist interior finishing services.", details: ["Challenge: two related businesses needed a coherent family resemblance without becoming duplicate websites.", "Approach: separate service architectures, clearer enquiry paths and a shared digital language adapted to each audience.", "Deliverables: information architecture, responsive UX/UI, visual direction, service presentation and implementation."] },
  { id: "vanta", name: "Monday Balance", industry: "FinTech", location: "New York, USA", type: "iOS / Android · Personal finance", role: "UX/UI Designer · Product Designer", cover: "assets/commercial-cases/vanta/monday-cover.png", tone: "violet", overview: "A mobile finance product for budgeting, expense tracking, saving goals and financial analytics.", details: ["Focus: mobile UX, information architecture and interaction design.", "Key solution: make complex financial data understandable through calm navigation and clear visual hierarchy.", "Deliverables: product flows, mobile interface system and data visualisation direction."] },
  { id: "vetra", name: "Willow Practice", industry: "Veterinary Healthcare / SaaS", location: "Utrecht, Netherlands", type: "Responsive web application · B2B SaaS", role: "UX/UI Designer · Product Designer", cover: "assets/commercial-cases/vetra/willow-cover.png", tone: "green", overview: "A clinic management system for appointments, animal records, treatment history, staff schedules and administration.", details: ["Focus: complex dashboards, role-based interfaces and healthcare UX.", "Key solution: organise high-density information around the real tasks of clinicians and administrators.", "Deliverables: responsive product flows, dashboard structure and interface patterns."] },
];

const commercialCopy = {
  en: { kicker: "SELECTED COMMERCIAL WORK", title: "Real projects, designed for real business contexts.", intro: "Commercial websites, digital products and operational systems created for hospitality, bars and beverage, construction, finance, healthcare, fragrance and music retail.", open: "View case", close: "Close", role: "My role", links: "Visit websites", previous: "Previous commercial projects", next: "Next commercial projects" },
  uk: { kicker: "ОБРАНІ КОМЕРЦІЙНІ ПРОЄКТИ", title: "Реальні проєкти для реальних бізнес-контекстів.", intro: "Комерційні сайти, цифрові продукти й операційні системи для сфер гостинності, барів і напоїв, будівництва, фінансів, охорони здоров’я, парфумерії та музичного ритейлу.", open: "Відкрити кейс", close: "Закрити", role: "Моя роль", links: "Відвідати сайти", previous: "Попередні комерційні проєкти", next: "Наступні комерційні проєкти" },
  pl: { kicker: "WYBRANE PROJEKTY KOMERCYJNE", title: "Realne projekty zaprojektowane dla realnego biznesu.", intro: "Komercyjne strony, produkty cyfrowe i systemy operacyjne dla hotelarstwa, barów i napojów, budownictwa, finansów, ochrony zdrowia, perfumerii oraz handlu muzycznego.", open: "Zobacz case", close: "Zamknij", role: "Moja rola", links: "Odwiedź strony", previous: "Poprzednie projekty komercyjne", next: "Następne projekty komercyjne" },
  ru: { kicker: "ИЗБРАННЫЕ КОММЕРЧЕСКИЕ ПРОЕКТЫ", title: "Реальные проекты для реальных бизнес-задач.", intro: "Коммерческие сайты, цифровые продукты и операционные системы для сфер гостеприимства, баров и напитков, строительства, финансов, здравоохранения, парфюмерии и музыкального ритейла.", open: "Открыть кейс", close: "Закрыть", role: "Моя роль", links: "Открыть сайты", previous: "Предыдущие коммерческие проекты", next: "Следующие коммерческие проекты" },
  de: { kicker: "AUSGEWÄHLTE KOMMERZIELLE PROJEKTE", title: "Reale Projekte für reale geschäftliche Anforderungen.", intro: "Kommerzielle Websites, digitale Produkte und operative Systeme für Hotellerie, Bars und Getränke, Bauwesen, Finanzen, Gesundheitswesen, Parfümerie und Musikhandel.", open: "Case öffnen", close: "Schließen", role: "Meine Rolle", links: "Websites öffnen", previous: "Vorherige kommerzielle Projekte", next: "Nächste kommerzielle Projekte" }
};

function renderCommercialWork(language = document.documentElement.lang || "en") {
  const copy = commercialCopy[language] || commercialCopy.en;
  document.querySelectorAll("[data-commercial-i18n]").forEach((node) => { const key = node.dataset.commercialI18n; if (copy[key]) node.textContent = copy[key]; });
  document.querySelectorAll("[data-commercial-aria]").forEach((node) => { const key = node.dataset.commercialAria; if (copy[key]) node.setAttribute("aria-label", copy[key]); });
  const grid = document.getElementById("commercialGrid");
  if (!grid) return;
  grid.innerHTML = commercialProjects.map((project, index) => `<article class="commercial-card tone-${project.tone}">
    <a class="commercial-card-visual" href="commercial-case.html?id=${project.id}" aria-label="${copy.open}: ${project.name}">${project.cover ? `<img class="commercial-cover-image" src="${project.cover}" alt="${project.name} website preview" loading="${index === 0 ? "eager" : "lazy"}" fetchpriority="${index === 0 ? "high" : "auto"}" decoding="async" onerror="this.hidden=true">${project.coverSecond ? `<img class="commercial-cover-image commercial-cover-secondary" src="${project.coverSecond}" alt="${project.name} second website preview" loading="lazy" decoding="async" onerror="this.hidden=true">` : ""}` : ""}<span class="commercial-number">0${index + 1}</span><span class="commercial-mark">${project.name}</span><span class="commercial-industry">${project.industry}</span></a>
    <div class="commercial-card-body"><p class="commercial-location">${project.location}</p><h3>${project.name}</h3><p class="commercial-type">${project.type}</p><p class="commercial-role"><span>${copy.role}</span>${project.role}</p><a class="commercial-open" href="commercial-case.html?id=${project.id}">${copy.open} <span aria-hidden="true">↗</span></a></div>
  </article>`).join("");
}
function setupCommercialCarousel() {
  const viewport = document.querySelector("#commercialViewport");
  const grid = document.querySelector("#commercialGrid");
  const previous = document.querySelector("#commercialPrevious");
  const next = document.querySelector("#commercialNext");
  if (!viewport || !grid || !previous || !next) return;
  const getStep = () => {
    const card = grid.querySelector(".commercial-card");
    if (!card) return 0;
    const gap = Number.parseFloat(getComputedStyle(grid).columnGap) || 0;
    return card.getBoundingClientRect().width + gap;
  };
  const update = () => {
    const maximum = viewport.scrollWidth - viewport.clientWidth;
    previous.disabled = viewport.scrollLeft <= 2;
    next.disabled = viewport.scrollLeft >= maximum - 2;
  };
  const move = (direction) => viewport.scrollBy({ left: getStep() * direction, behavior: "smooth" });
  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  viewport.addEventListener("scroll", update, { passive: true });
  viewport.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  window.addEventListener("resize", update);
  update();
}

document.addEventListener("DOMContentLoaded", () => { renderCommercialWork(); setupCommercialCarousel(); document.querySelectorAll(".language-button").forEach((button) => button.addEventListener("click", () => setTimeout(() => renderCommercialWork(button.dataset.lang), 0))); });

