/* ==========================================================================
   devang.tank — Portfolio App (Vanilla ES6, Hash Router, IST Clock, Reel)
   Rebuilt strictly from verified public details fetched from arena.site
   and tankdev4's public GitHub repositories.
   ========================================================================== */

(() => {
  'use strict';

  const PROFILE = {
    name: 'Devang Tank',
    handle: 'devang.tank',
    role: 'Product & UI/UX Designer',
    location: 'Vadodara, India',
    availability: 'Available for full-time, remote & freelance',
    portrait: 'assets/images/devang-portrait.webp',
    portraitAlt: 'Black-and-white portrait of Devang Tank, Product Designer based in Vadodara, India',
    links: {
      upwork: 'https://www.upwork.com/freelancers/~01b8d69b4a021e845b',
      fiverr: 'https://www.fiverr.com/tankdev',
      linkedin: 'https://www.linkedin.com/in/devang-tank/',
      github: 'https://github.com/tankdev4',
      linkedinPost: 'https://www.linkedin.com/posts/devang-tank_opentowork-remotejobs-remotework-activity-7538445299225300993-R6_y',
    },
  };

  const EXPERTISE = [
    {
      num: '01.',
      title: 'SaaS & dashboards',
      copy: 'I turn complex SaaS, healthcare, and CRM workflows into calm, scalable interfaces — cutting cognitive load across dense tables, analytics, and admin panels.',
      tags: ['B2B SaaS', 'Healthcare UX', 'CRM & Admin'],
    },
    {
      num: '02.',
      title: 'Web design',
      copy: 'I design responsive, clarity-first websites and landing pages where visual hierarchy and intuitive structure guide visitors effortlessly toward action.',
      tags: ['Landing Pages', 'Corporate Web', 'WordPress'],
    },
    {
      num: '03.',
      title: 'Mobile & app UI',
      copy: 'I craft focused web and mobile app experiences — grounded in user personas, wireframes, and interactive prototypes built around how people actually work.',
      tags: ['UX Research', 'User Flows', 'Prototyping'],
    },
    {
      num: '04.',
      title: 'Design systems & code',
      copy: 'I build reusable Figma component libraries and back them with clean HTML5, CSS3, SASS, and Bootstrap 5 — bridging design intent and developer handoff.',
      tags: ['Figma Systems', 'HTML5 / CSS3', 'Bootstrap 5'],
    },
    {
      num: '05.',
      title: 'AI-augmented design',
      copy: 'I integrate AI across research, ideation, and prototyping to move faster from concept to working UI — while keeping human empathy, trust, and craft at the center.',
      tags: ['Claude & ChatGPT', 'Rapid Prototyping', 'Agentic UX'],
    },
  ];

  const PROJECTS = [
    {
      slug: 'healthcare-saas',
      num: '01',
      featured: true,
      title: 'Healthcare SaaS Platform',
      subtitle: 'Patient, Practice & Pharmacy Management',
      category: 'SaaS & Dashboards',
      eyebrow: 'Healthcare · B2B SaaS',
      badgeLeft: '5 screens',
      badgeRight: '4 weeks',
      metaRight: '4 weeks',
      image: 'assets/images/healthcare-saas.jpg',
      imageAlt: 'Healthcare SaaS super admin dashboard displayed on an aluminum studio monitor',
      summary: 'Multi-organization admin platform bringing practices, providers, prescription orders, pharmacy dispensing, and invoicing into one calm, scannable workspace.',
      tags: ['Information Architecture', 'Dashboard & Data Tables', 'Multi-Screen UI Design'],
      role: 'Product & UI/UX Designer',
      scope: '5 core admin screens · 4 weeks',
      sourceNote: 'Rebuilt preview visual — replace assets/images/healthcare-saas.jpg with your original Figma mockup when uploading source files.',
      highlights: [
        'Unified multi-organization workspace connecting practices, providers, and partner pharmacies.',
        'Clear hierarchy across dense prescription order tables, dispensing statuses, and invoicing views.',
        'Calm visual system engineered to reduce cognitive load for daily operations teams.',
      ],
      externalLinks: [],
    },
    {
      slug: 'digifix',
      num: '02',
      featured: true,
      title: 'DigiFix',
      subtitle: 'Electricity Services Website & HTML Template',
      category: 'Front-End',
      eyebrow: 'Bootstrap 5 · HTML Template',
      badgeLeft: '24 HTML pages',
      badgeRight: 'Featured on LinkedIn',
      metaRight: '24 HTML pages',
      type: 'digifix',
      image: 'assets/images/digifix-hero.jpg',
      imageAlt: 'Electrician working on a circuit breaker panel from DigiFix',
      summary: 'Modern, responsive electricity services website and multi-page HTML template featuring 3 homepage layouts, services, online booking, shop, and blog built with Bootstrap 5.',
      tags: ['Bootstrap 5', 'Responsive HTML5', '3 Home Layouts'],
      role: 'UI/UX Design & Front-End Development',
      scope: '24 HTML pages · Services, Booking, Shop & Blog',
      sourceNote: 'Uses the authentic DigiFix logo SVG and hero photograph from tankdev4/digifix.',
      highlights: [
        'Built with Bootstrap 5 for responsive residential, commercial, and industrial electrical service businesses.',
        'Includes 3 homepage variations alongside dedicated Services, Projects, Appointment Booking, Shop, Team, and Blog templates.',
        'Live deployment hosted on GitHub Pages with full source code publicly available on GitHub.',
      ],
      externalLinks: [
        { label: 'Live site', href: 'https://tankdev4.github.io/digifix/' },
        { label: 'GitHub repo', href: 'https://github.com/tankdev4/digifix' },
      ],
    },
    {
      slug: 'carepulse',
      num: '03',
      featured: true,
      title: 'CarePulse',
      subtitle: 'Patient Health & Vitals Dashboard',
      category: 'SaaS & Dashboards',
      eyebrow: 'Healthcare · Patient Portal',
      badgeLeft: 'Dashboard UI',
      badgeRight: '',
      metaRight: 'Patient UX',
      image: 'assets/images/carepulse.jpg',
      imageAlt: 'CarePulse patient health dashboard displayed on a laptop screen showing vitals and medications',
      summary: 'Patient-facing health and vitals dashboard organizing daily vitals trends, blood pressure, heart rate, and upcoming medications into an approachable, high-trust interface.',
      tags: ['Health Vitals UI', 'Data Visualization', 'Patient Experience'],
      role: 'Product & UI/UX Designer',
      scope: 'Web dashboard UI · Vitals & Medications',
      sourceNote: 'Rebuilt preview visual — replace assets/images/carepulse.jpg with your original CarePulse screenshot when uploading source files.',
      highlights: [
        'Clear vitals overview prioritizing heart rate, blood pressure, SpO₂, and temperature at a glance.',
        'Time-series trend charts designed for readability without clinical clutter.',
        'Structured medication schedule checklist supporting everyday patient adherence.',
      ],
      externalLinks: [],
    },
    {
      slug: 'robotics-industrial',
      num: '04',
      featured: true,
      title: 'Robotics & Industrial',
      subtitle: 'Automation & Robotic Welding Website',
      category: 'Web Design',
      eyebrow: 'Industrial · Dark Web UI',
      badgeLeft: 'Web Concept',
      badgeRight: '',
      metaRight: 'Corporate Web',
      image: 'assets/images/robotics-industrial.jpg',
      imageAlt: 'Dark industrial robotics website mockup on a laptop resting on textured dark stone',
      summary: 'Dark-mode industrial automation and robotic welding website balancing precision engineering photography with structured technical navigation and bold typographic contrast.',
      tags: ['Dark Mode Web', 'Industrial UX', 'Visual Hierarchy'],
      role: 'UI/UX & Web Designer',
      scope: 'Responsive corporate landing experience',
      sourceNote: 'Rebuilt preview visual — replace assets/images/robotics-industrial.jpg with your original mockup when uploading source files.',
      highlights: [
        'High-contrast dark aesthetic tailored to automated welding and industrial robotics machinery.',
        'Editorial grid rhythm guiding B2B engineering buyers toward core systems and specifications.',
        'Clear typographic hierarchy built for crisp legibility across desktop and tablet displays.',
      ],
      externalLinks: [],
    },
    {
      slug: 'camex-machinery',
      num: '05',
      featured: false,
      title: 'Camex — Machinery & Robotics',
      subtitle: 'Interactive Industrial Automation Prototype',
      category: 'Figma Prototypes',
      eyebrow: 'Figma · Web UI',
      posterTone: 'dark',
      posterLabel: 'Figma Prototype · Industrial',
      metaRight: 'Figma',
      summary: 'Interactive website prototype for an industrial automation and robotics brand, publicly accessible on Figma.',
      tags: ['Figma', 'Web UI', 'Interactive Prototype'],
      role: 'UI/UX Designer',
      scope: 'Clickable desktop prototype',
      sourceNote: 'Linked directly from the Prototypes & front-end lab section of the source portfolio.',
      highlights: [
        'Structured B2B product presentation for machinery and robotics lines.',
        'Interactive navigation and section flow ready for stakeholder walkthroughs in Figma.',
      ],
      externalLinks: [
        { label: 'Open Figma prototype', href: 'https://www.figma.com/proto/zchvIfWjsoqGfj8b6q3saW/camex?node-id=45-2566&t=m8KBQOMGXIY3GEgG-0&scaling=scale-down-width&content-scaling=fixed&page-id=1%253A2&starting-point-node-id=45%253A2566&show-proto-sidebar=1' },
      ],
    },
    {
      slug: 'zanuzzi',
      num: '06',
      featured: false,
      title: 'Zanuzzi',
      subtitle: 'Creative Agency Website UI/UX',
      category: 'Figma Prototypes',
      eyebrow: 'Figma · Agency Web',
      posterTone: 'light',
      posterLabel: 'Figma Prototype · Agency',
      metaRight: 'Figma',
      summary: 'Creative agency website UI/UX design and clickable desktop prototype focused on expressive layout pacing and clean typography.',
      tags: ['Figma', 'Agency Web', 'Prototyping'],
      role: 'UI/UX Designer',
      scope: 'Clickable desktop prototype',
      sourceNote: 'Linked directly from the Prototypes & front-end lab section of the source portfolio.',
      highlights: [
        'Editorial layout crafted to let agency work and visual storytelling lead the page.',
        'Publicly shareable Figma prototype with linked page flows.',
      ],
      externalLinks: [
        { label: 'Open Figma prototype', href: 'https://www.figma.com/proto/iGZbZj99EeAUHxcddSgbtd/zanuzzi?node-id=8-63&t=ALtB694fhPkX36nY-0&scaling=scale-down-width&content-scaling=fixed&page-id=1%253A3&starting-point-node-id=8%253A63&show-proto-sidebar=1' },
      ],
    },
    {
      slug: 'pet-perk',
      num: '07',
      featured: false,
      title: 'Pet Perk',
      subtitle: 'E-commerce Storefront & Design System',
      category: 'Figma Prototypes',
      eyebrow: 'Figma · eCommerce',
      posterTone: 'light',
      posterLabel: 'Figma File · Design System',
      metaRight: 'Figma',
      summary: 'E-commerce storefront UI/UX design system and product browsing layouts built in Figma for scalable catalog expansion.',
      tags: ['Figma', 'eCommerce', 'Design System'],
      role: 'UI/UX Designer',
      scope: 'Storefront UI & reusable component file',
      sourceNote: 'Linked directly from the Prototypes & front-end lab section of the source portfolio.',
      highlights: [
        'Reusable component system supporting product cards, navigation, and browsing filters.',
        'Consistent spacing, typography, and surface tokens designed for clean developer handoff.',
      ],
      externalLinks: [
        { label: 'Open Figma file', href: 'https://www.figma.com/design/tTMXUqG2DnMWFC0ebwscPC/Pet-Perk?node-id=4735-17841&p=f&t=MNt7GtWcioa5EcGs-0' },
      ],
    },
    {
      slug: 'clude',
      num: '08',
      featured: false,
      title: 'Clude',
      subtitle: 'AI Workflows & Agentic UI Sandbox',
      category: 'AI & Experiments',
      eyebrow: 'HTML · CSS · JS · AI APIs',
      posterTone: 'dark',
      posterLabel: 'Open Source · AI Lab',
      metaRight: 'GitHub',
      summary: 'Experimental open-source sandbox exploring AI-powered workflows, agent-based systems, automation ideas, and practical UI/UX for AI-driven tools.',
      tags: ['HTML / CSS / JS', 'AI APIs', 'Agentic UX'],
      role: 'Creator · Design & Front-End',
      scope: 'Open-source repository (early stage)',
      sourceNote: 'Details sourced directly from the public tankdev4/clude README on GitHub.',
      highlights: [
        'Explores practical AI workflows using Claude, OpenAI, and lightweight web tooling.',
        'Focuses on human-centered UI patterns for chat, memory-based interactions, and automation.',
      ],
      externalLinks: [
        { label: 'GitHub repo', href: 'https://github.com/tankdev4/clude' },
      ],
    },
  ];

  const REEL_ITEMS = [
    PROJECTS[0],
    PROJECTS[1],
    PROJECTS[2],
    PROJECTS[3],
    {
      slug: 'lab-gsap',
      title: 'GSAP Animation Lab',
      subtitle: 'Eight Browser Motion Studies',
      eyebrow: 'GSAP · HTML · CSS',
      image: 'assets/images/robotics-industrial.jpg',
      imageAlt: 'Motion and dark-mode front-end lab preview',
      summary: 'Eight browser motion studies exploring ScrollTrigger, elastic physics, SVG path animation, custom cursors, animated navbars, text reveals, and timelines.',
      tags: ['ScrollTrigger', 'SVG Motion', 'Timelines'],
      externalUrl: 'https://tankdev4.github.io/gsap_animation/',
      externalLabel: 'Open live lab',
    },
  ];

  const PROCESS = [
    {
      num: '01.',
      title: 'Research & Strategy.',
      copy: 'Understand the business, target audience, and project goals first. Research and strategic planning shape a clear roadmap before a single high-fidelity screen is drawn.',
      output: 'Goals, personas & roadmap',
    },
    {
      num: '02.',
      title: 'Concept & Ideation.',
      copy: 'Explore concepts aligned with user needs and product vision. Early sketches and flows are refined into tangible wireframes that set structure and interaction direction.',
      output: 'User flows & wireframes',
    },
    {
      num: '03.',
      title: 'Feedback & Refinement.',
      copy: 'Review iterations closely with founders, stakeholders, and developers — incorporating feedback early so design decisions stay grounded in real constraints.',
      output: 'Interactive prototypes & UI',
    },
    {
      num: '04.',
      title: 'Testing & Optimization.',
      copy: 'Check usability, edge cases, and responsiveness across devices. Resolve friction points so users can understand actions and complete tasks with confidence.',
      output: 'Validated, responsive states',
    },
    {
      num: '05.',
      title: 'Launch & Delivery.',
      copy: 'Deliver organized Figma systems, documentation, and clean HTML/CSS support where needed — plus ongoing guidance for smooth implementation and maintenance.',
      output: 'Design system & dev handoff',
    },
  ];

  const LAB_ITEMS = [
    {
      num: '01.',
      title: 'Camex — Machinery & Robotics',
      stack: 'Figma · Web UI',
      desc: 'Interactive website prototype for an industrial automation and robotics brand.',
      links: [{ label: 'Prototype', href: PROJECTS[4].externalLinks[0].href }],
    },
    {
      num: '02.',
      title: 'Zanuzzi',
      stack: 'Figma · Agency Web',
      desc: 'Creative agency website UI/UX design and clickable desktop prototype.',
      links: [{ label: 'Prototype', href: PROJECTS[5].externalLinks[0].href }],
    },
    {
      num: '03.',
      title: 'Pet Perk',
      stack: 'Figma · eCommerce',
      desc: 'E-commerce storefront UI/UX design system and product browsing layouts.',
      links: [{ label: 'Figma', href: PROJECTS[6].externalLinks[0].href }],
    },
    {
      num: '04.',
      title: 'Clude',
      stack: 'HTML · CSS · JS · AI APIs',
      desc: 'Experimental open-source sandbox exploring AI-powered workflows, agents, and UI/UX for AI tools.',
      links: [{ label: 'GitHub', href: 'https://github.com/tankdev4/clude' }],
    },
    {
      num: '05.',
      title: 'GSAP Animation Lab',
      stack: 'GSAP · HTML · CSS',
      desc: 'Eight browser motion studies: ScrollTrigger, elastic, SVG, custom cursor, navbar, text, and timelines.',
      links: [
        { label: 'Live', href: 'https://tankdev4.github.io/gsap_animation/' },
        { label: 'GitHub', href: 'https://github.com/tankdev4/gsap_animation' },
      ],
    },
    {
      num: '06.',
      title: 'Owl Carousel Patterns',
      stack: 'HTML · CSS · JS',
      desc: 'Responsive team showcase and client testimonial slider components built for web production.',
      links: [
        { label: 'Live', href: 'https://tankdev4.github.io/owl_carousel/' },
        { label: 'GitHub', href: 'https://github.com/tankdev4/owl_carousel' },
      ],
    },
  ];

  const EXPERIENCE = [
    { dates: 'Nov 2024 — Present', role: 'UI/UX Designer', company: 'Consumer Sketch · Vadodara' },
    { dates: '2021 — 2024', role: 'UI/UX Designer & HTML Front-End Developer', company: 'Atliq Technologies · Vadodara' },
    { dates: '2019 — 2021', role: 'Web Designer', company: 'Brevity Software Solutions · Rajkot' },
    { dates: '2016 — 2018', role: 'Web Designer', company: 'MakeMyOnlineshop · Rajkot' },
    { dates: 'Jun 2015 — Oct 2015', role: 'Web Designer', company: 'Sukhadaam Infotech Pvt. Ltd. · Rajkot' },
  ];

  const app = document.getElementById('app');
  let activeReel = 0;
  let activeFilter = 'All';
  let revealObserver = null;

  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[ch]);

  function arrowIcon() {
    return `<svg class="icon-arrow" width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H6M11.5 4.5V10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
  }

  function formatIST() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      return `${parts} IST`;
    } catch {
      return 'IST';
    }
  }

  function updateClocks() {
    const label = formatIST();
    document.querySelectorAll('[data-ist-clock]').forEach((el) => {
      el.textContent = label;
    });
  }

  function renderDigiFixVisual() {
    return `
      <div class="digifix-preview">
        <div class="digifix-chrome">
          <span class="chrome-dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span>tankdev4.github.io/digifix</span>
          <span>24 pages</span>
        </div>
        <div class="digifix-site">
          <img class="digifix-bg-img" src="assets/images/digifix-hero.jpg" alt="Electrician working on a circuit breaker panel from DigiFix" loading="lazy" />
          <div class="digifix-scrim" aria-hidden="true"></div>
          <div class="digifix-nav">
            <img src="assets/images/digifix-logo.svg" alt="DigiFix logo" />
            <div class="digifix-nav-links" aria-hidden="true">
              <span>Home</span><span>Services</span><span>Projects</span><span>Shop</span><span>Blog</span>
            </div>
            <span class="digifix-nav-cta">Book online</span>
          </div>
          <div class="digifix-hero-copy">
            <p class="digifix-kicker">Trusted Electrical Service</p>
            <h4 class="digifix-title">Powering Your World Safely, Efficiently &amp; Reliably</h4>
            <p class="digifix-text">Residential, commercial &amp; industrial installation, wiring, generator setup, and safety audits.</p>
            <div class="digifix-btns" aria-hidden="true">
              <span class="digifix-btn-primary">Book An Appointment</span>
              <span class="digifix-btn-ghost">Learn More</span>
            </div>
          </div>
          <div class="digifix-foot">
            <span>3 Home Layouts · Bootstrap 5</span>
            <span>Services, Booking, Shop &amp; Blog</span>
          </div>
        </div>
      </div>`;
  }

  function renderWorkCard(project) {
    let mediaHtml = '';
    if (project.type === 'digifix') {
      mediaHtml = renderDigiFixVisual();
    } else if (project.image) {
      mediaHtml = `
        ${project.badgeLeft ? `<span class="media-badge">${esc(project.badgeLeft)}</span>` : ''}
        <img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" loading="lazy" />`;
    } else {
      const toneClass = project.posterTone === 'light' ? 'poster-light' : '';
      mediaHtml = `
        <div class="work-poster ${toneClass}">
          <span class="work-poster-label">${esc(project.posterLabel || project.eyebrow)}</span>
          <p class="work-poster-title">${esc(project.title)}</p>
          <span class="work-poster-foot">${esc(project.eyebrow)}</span>
        </div>`;
    }

    return `
      <a class="work-card reveal" href="#/work/${esc(project.slug)}">
        <div class="work-card-media">${mediaHtml}</div>
        <div class="work-card-body">
          <h3 class="work-card-title">
            <span>${esc(project.title)}</span>
            ${arrowIcon()}
          </h3>
          <p class="work-card-sub">${esc(project.subtitle)}</p>
          <div class="work-card-meta">
            <span>${esc(project.category)}</span>
            <span>${esc(project.metaRight || project.badgeRight || '')}</span>
          </div>
        </div>
      </a>`;
  }

  function renderReelBody(index) {
    const item = REEL_ITEMS[index];
    const total = String(REEL_ITEMS.length).padStart(2, '0');
    const current = String(index + 1).padStart(2, '0');
    const primaryHref = item.externalUrl || `#/work/${item.slug}`;
    const externalAttrs = item.externalUrl ? 'target="_blank" rel="noopener noreferrer"' : '';
    const primaryLabel = item.externalLabel || 'View case study';

    return `
      <div class="reel-media">
        <img src="${esc(item.image)}" alt="${esc(item.imageAlt)}" />
      </div>
      <div class="reel-body">
        <div>
          <div class="reel-meta-top">
            <span>Selected Reel · ${current} / ${total}</span>
            <span>${esc(item.badgeRight || '')}</span>
          </div>
          <p class="reel-category">${esc(item.eyebrow)}</p>
          <h3 class="reel-title">${esc(item.title)}</h3>
          <p class="reel-sub">${esc(item.subtitle)}</p>
          <p class="reel-desc">${esc(item.summary)}</p>
          <div class="tag-row">
            ${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
          </div>
        </div>
        <div class="reel-footer">
          <a class="btn btn-primary btn-sm" href="${esc(primaryHref)}" ${externalAttrs}>
            ${esc(primaryLabel)} ${arrowIcon()}
          </a>
          <div class="reel-controls">
            <button type="button" class="icon-btn" data-reel-prev aria-label="Previous highlight">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <button type="button" class="icon-btn" data-reel-next aria-label="Next highlight">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div class="reel-dots" role="tablist" aria-label="Reel slides">
              ${REEL_ITEMS.map((r, i) => `
                <button
                  type="button"
                  class="reel-dot ${i === index ? 'is-active' : ''}"
                  data-reel-dot="${i}"
                  role="tab"
                  aria-selected="${i === index ? 'true' : 'false'}"
                  aria-label="Show ${esc(r.title)} (${i + 1} of ${REEL_ITEMS.length})"></button>
              `).join('')}
            </div>
          </div>
        </div>
      </div>`;
  }

  function renderHomeView() {
    const featured = PROJECTS.filter((p) => p.featured);
    return `
      <section class="hero">
        <div class="container">
          <div class="hero-grid">
            <div>
              <div class="availability-row">
                <span class="status-pill">
                  <span class="status-dot" aria-hidden="true"></span>
                  ${esc(PROFILE.availability)}
                </span>
                <span class="hero-location">${esc(PROFILE.location)}</span>
              </div>

              <h1 class="hero-title">I design <em>clear</em> interfaces.</h1>

              <p class="hero-lead">
                I'm Devang Tank — crafting clean, user-friendly SaaS dashboards, healthcare platforms, websites, and scalable design systems, backed by responsive HTML &amp; CSS.
              </p>

              <div class="hero-actions">
                <a class="btn btn-primary" href="#/work">Explore work</a>
                <a class="btn btn-secondary" href="${esc(PROFILE.links.upwork)}" target="_blank" rel="noopener noreferrer">Upwork ${arrowIcon()}</a>
                <a class="btn btn-secondary" href="${esc(PROFILE.links.fiverr)}" target="_blank" rel="noopener noreferrer">Fiverr ${arrowIcon()}</a>
                <a class="btn btn-ghost" href="#/resume">Resume →</a>
              </div>
            </div>

            <figure class="portrait-card">
              <img src="${esc(PROFILE.portrait)}" alt="${esc(PROFILE.portraitAlt)}" />
              <figcaption class="portrait-caption">
                <div>
                  <p class="portrait-name">${esc(PROFILE.name)}</p>
                  <p class="portrait-role">${esc(PROFILE.role)}</p>
                </div>
                <span class="portrait-clock" data-ist-clock>${esc(formatIST())}</span>
              </figcaption>
            </figure>
          </div>

          <div class="proof-strip reveal">
            <div class="proof-item">
              <p class="proof-value">9+ years</p>
              <p class="proof-label">of design experience</p>
            </div>
            <div class="proof-item">
              <p class="proof-value">15.3K</p>
              <p class="proof-label">LinkedIn followers</p>
            </div>
            <div class="proof-item">
              <p class="proof-value">UI systems</p>
              <p class="proof-label">Web · App · SaaS</p>
            </div>
            <div class="proof-item">
              <p class="proof-value">Design → Code</p>
              <p class="proof-label">Figma · HTML · CSS</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-tight" aria-label="Selected highlight reel">
        <div class="container">
          <div class="reel-card reveal" data-reel tabindex="0">
            ${renderReelBody(activeReel)}
          </div>
        </div>
      </section>

      <section class="section" id="expertise">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <p class="section-kicker">Capabilities</p>
              <h2 class="section-title">Expertise.</h2>
              <p class="section-subtitle">Five disciplines honed over 9+ years — from early UX research to production-ready HTML &amp; CSS.</p>
            </div>
          </div>

          <div class="expertise-list">
            ${EXPERTISE.map((item) => `
              <article class="expertise-row reveal">
                <span class="expertise-num">${esc(item.num)}</span>
                <h3 class="expertise-name">${esc(item.title)}</h3>
                <p class="expertise-copy">${esc(item.copy)}</p>
                <div class="expertise-tags">
                  ${item.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="selected-work">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <p class="section-kicker">Selected Work · 01 — 04 of 08</p>
              <h2 class="section-title">From blurred ideas to <em>defined</em> products.</h2>
            </div>
            <a class="section-link" href="#/work">View all 8 projects ${arrowIcon()}</a>
          </div>

          <div class="work-grid">
            ${featured.map(renderWorkCard).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="hire">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <p class="section-kicker">Freelance &amp; Remote Contracts</p>
              <h2 class="section-title">Hire me directly on <em>Upwork</em> or <em>Fiverr</em>.</h2>
              <p class="section-subtitle">Prefer milestone escrow, structured contracts, or a scoped package? Start a project directly on either profile.</p>
            </div>
          </div>

          <div class="hire-grid">
            <a class="hire-card reveal" href="${esc(PROFILE.links.upwork)}" target="_blank" rel="noopener noreferrer">
              <div class="hire-top">
                <h3 class="hire-name">Upwork</h3>
                <span class="hire-type">Hourly &amp; Fixed-Price</span>
              </div>
              <p class="hire-url">upwork.com/freelancers/~01b8d69b4a021e845b</p>
              <p class="hire-desc">Best for ongoing product design, SaaS dashboards, healthcare &amp; CRM platforms, scalable Figma design systems, and responsive HTML/CSS implementation.</p>
              <div class="tag-row" style="margin-top:0;margin-bottom:20px;">
                <span class="tag">SaaS &amp; Dashboards</span>
                <span class="tag">Design Systems</span>
                <span class="tag">Web &amp; Mobile UI</span>
                <span class="tag">HTML / CSS</span>
              </div>
              <div class="hire-cta">
                <span>Hire on Upwork</span>
                <span>Opens in new tab ↗</span>
              </div>
            </a>

            <a class="hire-card reveal" href="${esc(PROFILE.links.fiverr)}" target="_blank" rel="noopener noreferrer">
              <div class="hire-top">
                <h3 class="hire-name">Fiverr</h3>
                <span class="hire-type">Project-Based Gigs</span>
              </div>
              <p class="hire-url">fiverr.com/tankdev</p>
              <p class="hire-desc">Best for focused, scoped deliverables — responsive website UI/UX, landing pages, interactive Figma prototypes, HTML email templates, and ad or social creatives.</p>
              <div class="tag-row" style="margin-top:0;margin-bottom:20px;">
                <span class="tag">Website UI/UX</span>
                <span class="tag">Figma Prototypes</span>
                <span class="tag">HTML Emails</span>
                <span class="tag">Ad &amp; Social Design</span>
              </div>
              <div class="hire-cta">
                <span>Hire on Fiverr</span>
                <span>Opens in new tab ↗</span>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section class="section" id="process">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <p class="section-kicker">How I Work</p>
              <h2 class="section-title">Process.</h2>
              <p class="section-subtitle">Structured from first question to developer handoff — combining early research, clear wireframes, and iterative craft so products ship with fewer surprises.</p>
            </div>
          </div>

          <div class="process-grid reveal">
            ${PROCESS.map((step) => `
              <article class="process-step">
                <span class="process-num">${esc(step.num)}</span>
                <h3 class="process-title">${esc(step.title)}</h3>
                <p class="process-copy">${esc(step.copy)}</p>
                <div class="process-output">
                  <strong>Output</strong>
                  ${esc(step.output)}
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="lab">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <p class="section-kicker">Archive &amp; Experiments</p>
              <h2 class="section-title">Prototypes &amp; <em>front-end lab</em>.</h2>
              <p class="section-subtitle">Direct links to public Figma files, live motion demos, and open-source GitHub repositories.</p>
            </div>
          </div>

          <div class="lab-list">
            ${LAB_ITEMS.map((item) => `
              <div class="lab-row reveal">
                <span class="lab-num">${esc(item.num)}</span>
                <div>
                  <h3 class="lab-title">${esc(item.title)}</h3>
                  <p class="lab-stack">${esc(item.stack)}</p>
                </div>
                <p class="lab-desc">${esc(item.desc)}</p>
                <div class="lab-links">
                  ${item.links.map((l) => `
                    <a class="btn btn-secondary btn-sm" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">
                      ${esc(l.label)} ${arrowIcon()}
                    </a>
                  `).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <section class="section" id="notes">
        <div class="container">
          <div class="section-header reveal">
            <div>
              <p class="section-kicker">Notes from LinkedIn · 15,299 followers</p>
              <h2 class="section-title">Thoughts on <em>UX &amp; AI</em>.</h2>
            </div>
            <a class="section-link" href="${esc(PROFILE.links.linkedin)}" target="_blank" rel="noopener noreferrer">Follow on LinkedIn ${arrowIcon()}</a>
          </div>

          <article class="note-card reveal">
            <div>
              <div class="note-meta">
                <span class="tag">UX Research</span>
                <span>Dec 15, 2026</span>
              </div>
              <h3 class="note-title">Why user personas are important in website design</h3>
              <p class="note-summary">A beautiful website isn’t necessarily a successful one. The real question is whether you’re designing for the people who will actually use it — that’s where personas help.</p>
              <a class="btn btn-primary btn-sm" href="${esc(PROFILE.links.linkedinPost)}" target="_blank" rel="noopener noreferrer">
                Read on LinkedIn ${arrowIcon()}
              </a>
            </div>
            <ul class="note-list">
              <li><strong>Understand your users</strong> — know their goals, behaviours, and expectations.</li>
              <li><strong>Make better design decisions</strong> — build layouts and features on real user needs.</li>
              <li><strong>Improve user experience</strong> — keep it simple, intuitive, and easy to navigate.</li>
              <li><strong>Increase engagement &amp; conversions</strong> — deliver relevant journeys that drive action.</li>
              <li><strong>Avoid unnecessary rework</strong> — catch expectations early and cut design mistakes.</li>
            </ul>
          </article>
        </div>
      </section>
    `;
  }

  function renderWorkView() {
    const categories = ['All', 'SaaS & Dashboards', 'Web Design', 'Front-End', 'Figma Prototypes', 'AI & Experiments'];
    const filtered = activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <span>Work</span>
          </div>
          <h1 class="section-title">Selected work &amp; <em>archive</em>.</h1>
          <p class="section-subtitle">
            All 8 verified projects compiled from the published showcase and public Figma / GitHub lab — spanning healthcare SaaS, industrial web design, Bootstrap templates, prototypes, and AI experiments.
          </p>

          <div class="filter-bar" role="group" aria-label="Filter projects by discipline">
            ${categories.map((cat) => {
              const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
              return `<button type="button" class="filter-pill ${activeFilter === cat ? 'is-active' : ''}" data-filter="${esc(cat)}">
                ${esc(cat)} <span class="mono-dim" style="color:inherit;opacity:0.7;">(${count})</span>
              </button>`;
            }).join('')}
          </div>

          <div class="work-grid">
            ${filtered.map(renderWorkCard).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderDetailView(slug) {
    const idx = PROJECTS.findIndex((p) => p.slug === slug);
    if (idx < 0) {
      return `
        <section class="page-hero">
          <div class="container">
            <div class="breadcrumb">
              <a href="#/">Home</a>
              <span>/</span>
              <a href="#/work">Work</a>
              <span>/</span>
              <span>Not found</span>
            </div>
            <p class="section-kicker">404</p>
            <h1 class="hero-title" style="font-size:clamp(2.2rem,4.5vw,3.4rem);">Project not found.</h1>
            <p class="hero-lead">That case study URL doesn't match one of the 8 listed projects.</p>
            <a class="btn btn-primary" href="#/work">Back to all 8 projects</a>
          </div>
        </section>
      `;
    }
    const project = PROJECTS[idx];
    const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
    const next = PROJECTS[(idx + 1) % PROJECTS.length];

    let visualHtml = '';
    if (project.type === 'digifix') {
      visualHtml = `<div class="case-hero-visual">${renderDigiFixVisual()}</div>`;
    } else if (project.image) {
      visualHtml = `<div class="case-hero-visual"><img src="${esc(project.image)}" alt="${esc(project.imageAlt)}" /></div>`;
    } else {
      const toneClass = project.posterTone === 'light' ? 'poster-light' : '';
      visualHtml = `
        <div class="case-hero-visual">
          <div class="work-poster ${toneClass}" style="padding:clamp(28px,5vw,56px);">
            <span class="work-poster-label">${esc(project.posterLabel || project.eyebrow)}</span>
            <p class="work-poster-title" style="font-size:clamp(2.2rem,5vw,4rem);">${esc(project.title)}</p>
            <span class="work-poster-foot">${esc(project.subtitle)}</span>
          </div>
        </div>`;
    }

    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb">
            <a href="#/">Home</a>
            <span>/</span>
            <a href="#/work">Work</a>
            <span>/</span>
            <span>${esc(project.title)}</span>
          </div>

          <p class="section-kicker">${esc(project.eyebrow)}</p>
          <h1 class="hero-title" style="font-size:clamp(2.2rem,4.8vw,3.9rem);">${esc(project.title)}</h1>
          <p class="hero-lead" style="margin-top:14px;margin-bottom:0;">${esc(project.subtitle)}</p>

          <div class="case-meta-grid">
            <div class="case-meta-cell">
              <p class="case-meta-label">Role</p>
              <p class="case-meta-value">${esc(project.role)}</p>
            </div>
            <div class="case-meta-cell">
              <p class="case-meta-label">Discipline</p>
              <p class="case-meta-value">${esc(project.category)}</p>
            </div>
            <div class="case-meta-cell">
              <p class="case-meta-label">Scope</p>
              <p class="case-meta-value">${esc(project.scope)}</p>
            </div>
            <div class="case-meta-cell">
              <p class="case-meta-label">Project #</p>
              <p class="case-meta-value mono-meta">${esc(project.num)} / 08</p>
            </div>
          </div>

          ${visualHtml}

          <div class="case-content-grid">
            <div>
              <h2 class="section-title" style="font-size:clamp(1.5rem,2.6vw,2rem);margin-bottom:14px;">Overview</h2>
              <p style="font-size:16px;color:var(--ink-secondary);line-height:1.7;margin:0 0 24px;">${esc(project.summary)}</p>

              <h3 style="margin:0 0 12px;font-size:17px;font-weight:600;letter-spacing:-0.02em;">Key focus areas</h3>
              <ul class="note-list">
                ${project.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
              </ul>

              <div class="tag-row" style="margin-top:24px;">
                ${project.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}
              </div>
            </div>

            <aside style="display:flex;flex-direction:column;gap:16px;">
              ${project.externalLinks && project.externalLinks.length ? `
                <div class="case-callout">
                  <strong>Live links</strong>
                  <div style="display:flex;flex-direction:column;gap:8px;margin-top:12px;">
                    ${project.externalLinks.map((l) => `
                      <a class="btn btn-primary btn-sm" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer" style="justify-content:space-between;">
                        <span>${esc(l.label)}</span> ${arrowIcon()}
                      </a>
                    `).join('')}
                  </div>
                </div>
              ` : ''}

              <div class="case-callout">
                <strong>Asset note</strong>
                <span>${esc(project.sourceNote)}</span>
              </div>

              <div class="case-callout">
                <strong>Interested in similar work?</strong>
                <p style="margin:6px 0 12px;">Available for full-time, remote, and scoped freelance projects.</p>
                <a class="btn btn-secondary btn-sm" href="${esc(PROFILE.links.upwork)}" target="_blank" rel="noopener noreferrer">
                  Start on Upwork ${arrowIcon()}
                </a>
              </div>
            </aside>
          </div>

          <nav class="case-nav" aria-label="Project navigation">
            <a class="case-nav-link" href="#/work/${esc(prev.slug)}">
              <span>← Previous</span>
              <strong>${esc(prev.title)}</strong>
            </a>
            <a class="case-nav-link" href="#/work/${esc(next.slug)}" style="text-align:right;">
              <span>Next →</span>
              <strong>${esc(next.title)}</strong>
            </a>
          </nav>
        </div>
      </section>
    `;
  }

  function renderResumeView() {
    return `
      <section class="page-hero">
        <div class="container">
          <div class="breadcrumb no-print">
            <a href="#/">Home</a>
            <span>/</span>
            <span>Resume</span>
          </div>

          <div class="resume-layout">
            <aside class="resume-sidebar">
              <div class="resume-card">
                <img class="resume-avatar" src="${esc(PROFILE.portrait)}" alt="${esc(PROFILE.portraitAlt)}" />
                <h1 style="margin:0;font-size:26px;letter-spacing:-0.03em;">${esc(PROFILE.name)}</h1>
                <p style="margin:4px 0 12px;color:var(--ink-secondary);font-size:15px;">${esc(PROFILE.role)} · ${esc(PROFILE.location)}</p>
                <span class="status-pill" style="margin-bottom:18px;">
                  <span class="status-dot" aria-hidden="true"></span>
                  Open to opportunities
                </span>
                <p style="margin:0 0 18px;font-size:14px;color:var(--ink-secondary);line-height:1.6;">
                  Product &amp; UI/UX Designer with 9+ years turning complex SaaS, healthcare, and web workflows into clean interfaces, backed by HTML5, CSS3, SASS &amp; Bootstrap 5.
                </p>
                <div style="display:flex;flex-direction:column;gap:8px;" class="no-print">
                  <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">Print / Save PDF</button>
                  <a class="btn btn-secondary btn-sm" href="${esc(PROFILE.links.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn Profile ${arrowIcon()}</a>
                  <a class="btn btn-secondary btn-sm" href="${esc(PROFILE.links.upwork)}" target="_blank" rel="noopener noreferrer">Upwork Profile ${arrowIcon()}</a>
                  <a class="btn btn-secondary btn-sm" href="${esc(PROFILE.links.github)}" target="_blank" rel="noopener noreferrer">GitHub (${esc('tankdev4')}) ${arrowIcon()}</a>
                </div>
              </div>

              <div class="resume-card">
                <p class="footer-heading">Core Tools &amp; Stack</p>
                <div class="tag-row" style="margin-top:0;">
                  <span class="tag">Figma</span>
                  <span class="tag">Design Systems</span>
                  <span class="tag">UX Research</span>
                  <span class="tag">Wireframing</span>
                  <span class="tag">Prototyping</span>
                  <span class="tag">HTML5 / CSS3</span>
                  <span class="tag">SASS</span>
                  <span class="tag">Bootstrap 5</span>
                  <span class="tag">GSAP</span>
                  <span class="tag">WordPress</span>
                  <span class="tag">Claude &amp; ChatGPT</span>
                </div>
              </div>
            </aside>

            <div>
              <div style="margin-bottom:36px;">
                <p class="section-kicker">Career Timeline</p>
                <h2 class="section-title" style="font-size:clamp(1.8rem,3.4vw,2.6rem);margin-bottom:20px;">Experience.</h2>
                <div class="timeline">
                  ${EXPERIENCE.map((item) => `
                    <article class="timeline-item">
                      <span class="timeline-date">${esc(item.dates)}</span>
                      <div>
                        <h3 class="timeline-role">${esc(item.role)}</h3>
                        <p class="timeline-company">${esc(item.company)}</p>
                      </div>
                    </article>
                  `).join('')}
                </div>
              </div>

              <div style="margin-bottom:36px;">
                <p class="section-kicker">Academic Background</p>
                <h2 class="section-title" style="font-size:clamp(1.6rem,3vw,2.2rem);margin-bottom:18px;">Education.</h2>
                <div class="timeline">
                  <article class="timeline-item">
                    <span class="timeline-date">2009 — 2012</span>
                    <div>
                      <h3 class="timeline-role">Bachelor of Computer Applications (BCA)</h3>
                      <p class="timeline-company">Harivandana College · Saurashtra University, Gujarat</p>
                    </div>
                  </article>
                </div>
              </div>

              <div class="case-callout">
                <strong>Privacy &amp; contact note</strong>
                <span>Career history sourced from your public <code>tankdev4/Resume</code> repository. Personal contact details (phone number, birthday, street address) are intentionally omitted here — reach out via LinkedIn, Upwork, or Fiverr, or add your preferred contact email before publishing.</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function setupReveals() {
    if (revealObserver) {
      revealObserver.disconnect();
    }
    const items = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    items.forEach((el) => revealObserver.observe(el));
  }

  function bindReel() {
    const reel = document.querySelector('[data-reel]');
    if (!reel) return;

    const update = (nextIndex) => {
      activeReel = (nextIndex + REEL_ITEMS.length) % REEL_ITEMS.length;
      reel.innerHTML = renderReelBody(activeReel);
    };

    reel.addEventListener('click', (e) => {
      if (e.target.closest('[data-reel-prev]')) {
        update(activeReel - 1);
      } else if (e.target.closest('[data-reel-next]')) {
        update(activeReel + 1);
      } else {
        const dot = e.target.closest('[data-reel-dot]');
        if (dot) update(Number(dot.dataset.reelDot));
      }
    });

    reel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') update(activeReel - 1);
      if (e.key === 'ArrowRight') update(activeReel + 1);
    });
  }

  function bindFilters() {
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.filter;
        app.innerHTML = renderWorkView();
        setupReveals();
        bindFilters();
        updateClocks();
      });
    });
  }

  function closeMobileMenu() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (toggle && menu) {
      toggle.setAttribute('aria-expanded', 'false');
      menu.hidden = true;
    }
  }

  function updateActiveNav(route) {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      const key = el.dataset.nav;
      const isMatch = (key === 'work' && route.startsWith('/work')) || (key === 'resume' && route === '/resume');
      el.classList.toggle('is-active', isMatch);
    });
  }

  function parseRoute() {
    const raw = window.location.hash || '#/';
    if (raw.startsWith('#/')) return raw.slice(1);
    if (['#expertise', '#process', '#lab', '#selected-work', '#hire', '#notes'].includes(raw)) {
      return `/${raw}`;
    }
    return '/';
  }

  function render() {
    const route = parseRoute();
    const cleanRoute = route.split('#')[0] || '/';
    const sectionAnchor = route.includes('#') ? route.split('#')[1] : '';

    closeMobileMenu();
    updateActiveNav(cleanRoute);

    if (cleanRoute === '/work') {
      document.title = 'Work — devang.tank | UI/UX & Product Designer';
      app.innerHTML = renderWorkView();
      bindFilters();
    } else if (cleanRoute.startsWith('/work/')) {
      const slug = cleanRoute.replace('/work/', '').replace(/\/$/, '');
      const project = PROJECTS.find((p) => p.slug === slug);
      document.title = project
        ? `${project.title} — devang.tank`
        : 'Case Study — devang.tank';
      app.innerHTML = renderDetailView(slug);
    } else if (cleanRoute === '/resume') {
      document.title = 'Resume — devang.tank | UI/UX & Product Designer';
      app.innerHTML = renderResumeView();
    } else {
      document.title = 'devang.tank — Devang Tank | UI/UX & Product Designer';
      app.innerHTML = renderHomeView();
      bindReel();
    }

    updateClocks();
    setupReveals();

    if (sectionAnchor) {
      requestAnimationFrame(() => {
        const target = document.getElementById(sectionAnchor);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  function bindGlobalEvents() {
    const toggle = document.querySelector('[data-menu-toggle]');
    const menu = document.querySelector('[data-mobile-menu]');
    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        menu.hidden = expanded;
      });
    }

    document.addEventListener('click', (e) => {
      const sectionLink = e.target.closest('[data-section-link], [data-mobile-section]');
      if (sectionLink) {
        e.preventDefault();
        const id = sectionLink.dataset.sectionLink || sectionLink.dataset.mobileSection;
        closeMobileMenu();
        const currentClean = parseRoute().split('#')[0] || '/';
        if (currentClean !== '/') {
          window.location.hash = `#/#${id}`;
        } else {
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    window.addEventListener('hashchange', render);
  }

  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  bindGlobalEvents();
  render();
  setInterval(updateClocks, 15000);
})();
