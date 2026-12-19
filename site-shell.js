(function () {
  const config = window.QUBE_SITE_CONFIG;
  if (!config) return;
  // Set this to false after the Q1 campaign to remove the banner site-wide.
  const PLANNING_BANNER_ENABLED = true;

  const digits = value => String(value).replace(/\D/g, "");
  const ukDigits = value => {
    const number = digits(value);
    return number.startsWith("0") ? "44" + number.slice(1) : number.replace(/^00/, "");
  };
  const telHref = "tel:+" + ukDigits(config.phone);
  const whatsappHref = "https://wa.me/" + ukDigits(config.whatsapp) + "?text=" +
    encodeURIComponent(config.whatsappMessage);

  const svg = (path, label) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><title>${label}</title><path d="${path}"/></svg>`;
  const phoneIcon = "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24c1.1.36 2.3.56 3.6.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.26.2 2.46.56 3.6a1 1 0 0 1-.25 1z";
  const whatsappIcon = "M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.6a11.8 11.8 0 0 0 14-18.4M12 21a9 9 0 0 1-4.6-1.3l-.3-.2-3.5.9.9-3.4-.2-.4A9 9 0 1 1 12 21m5-6.7c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-.9 1.1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.5-.5c.1-.2.2-.3.3-.5a.5.5 0 0 0 0-.5c-.1-.2-.7-1.7-1-2.3-.2-.5-.5-.4-.7-.4h-.6a1.2 1.2 0 0 0-.8.4 3.4 3.4 0 0 0-1 2.5 5.9 5.9 0 0 0 1.2 3.1 13.4 13.4 0 0 0 5.1 4.5c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.2-.2-.5-.3";

  const nav = document.querySelector(".nav");
  if (!nav) return;

  const pageTitle = document.title;
  const pageDescription = document.querySelector('meta[name="description"]')?.content || "";
  const canonicalUrl = document.querySelector('link[rel="canonical"]')?.href || location.href;
  const setMeta = (selector, attribute, value) => {
    if (document.querySelector(selector)) return;
    const meta = document.createElement("meta");
    const [key, keyValue] = selector.match(/\[(name|property)="([^"]+)"\]/).slice(1);
    meta.setAttribute(key, keyValue);
    meta.setAttribute("content", value);
    document.head.append(meta);
  };
  const articlePage = /^\/lab\/(?!game\/)[^/]+(?:\/[^/]+)?\.html$/.test(location.pathname);
  setMeta('meta[property="og:title"]', "property", pageTitle);
  setMeta('meta[property="og:description"]', "property", pageDescription);
  setMeta('meta[property="og:url"]', "property", canonicalUrl);
  setMeta('meta[property="og:type"]', "property", articlePage ? "article" : "website");
  setMeta('meta[property="og:image"]', "property", "https://qubecatalyst.com/assets/headshot.png");
  setMeta('meta[name="twitter:card"]', "name", "summary_large_image");
  setMeta('meta[name="twitter:title"]', "name", pageTitle);
  setMeta('meta[name="twitter:description"]', "name", pageDescription);
  setMeta('meta[name="twitter:image"]', "name", "https://qubecatalyst.com/assets/headshot.png");

  const businessDescription = "Pearl Oguchi helps tech founders, scaling teams and the programmes that back them find what's stopping product growth, and fix it. 22 years building software, 9 at Meta.";
  const personDescription = "Pearl Oguchi helps tech founders and the programmes that back them work out why nobody is using their app, and fix it. She started as a software tester, has 22 years in software including nine years at Meta working on product quality across Facebook and Messenger, and founded Black Women in Tech, a community of more than 52,000 members.";
  const businessAddress = {
    "@type": "PostalAddress",
    "addressLocality": "Leighton Buzzard",
    "addressRegion": "England",
    "addressCountry": "GB"
  };
  const normalizeSchema = value => {
    if (Array.isArray(value)) return value.map(normalizeSchema);
    if (!value || typeof value !== "object") return value;
    const node = Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeSchema(item)]));
    const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
    const qubeEntity = node["@id"] === "https://qubecatalyst.com/#organization" ||
      node.url?.startsWith("https://qubecatalyst.com") ||
      String(node.name || "").toLowerCase().includes("qube catalyst");
    if ((types.includes("Organization") || types.includes("LocalBusiness")) && qubeEntity) {
      node.name = "Qube Catalyst";
      node.email = "hello@qubecatalyst.com";
      node.telephone = "+44 7417 336694";
      node.description = businessDescription;
      node.address = businessAddress;
    }
    const pearlEntity = node["@id"] === "https://qubecatalyst.com/#person" ||
      node.url?.startsWith("https://qubecatalyst.com") ||
      node.name === "Pearl Oguchi";
    if (types.includes("Person") && pearlEntity) {
      node.name = "Pearl Oguchi";
      node.jobTitle = "Founder and Fractional CPO, Qube Catalyst";
      node.email = "hello@qubecatalyst.com";
      node.telephone = "+44 7417 336694";
      node.description = personDescription;
      node.address = businessAddress;
    }
    if (types.includes("WebPage") && /^https:\/\/qubecatalyst\.com\/(?:index\.html)?$/.test(node.url || "")) {
      node.name = "Why Is No One Using Your App? | Pearl Oguchi, Qube Catalyst";
    }
    return node;
  };
  document.querySelectorAll('script[type="application/ld+json"]').forEach(script => {
    if (script.hasAttribute("data-preserve-schema")) return;
    try {
      script.textContent = JSON.stringify(normalizeSchema(JSON.parse(script.textContent)));
    } catch (_) {}
  });
  if (!document.querySelector('script[type="application/ld+json"][data-site-entity-schema]')) {
    const sharedSchema = document.createElement("script");
    sharedSchema.type = "application/ld+json";
    sharedSchema.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://qubecatalyst.com/#organization",
          "name": "Qube Catalyst",
          "url": "https://qubecatalyst.com/",
          "email": "hello@qubecatalyst.com",
          "telephone": "+44 7417 336694",
          "description": businessDescription,
          "address": businessAddress,
        },
        {
          "@type": "Person",
          "@id": "https://qubecatalyst.com/#person",
          "name": "Pearl Oguchi",
          "jobTitle": "Founder and Fractional CPO, Qube Catalyst",
          "url": "https://qubecatalyst.com/",
          "email": "hello@qubecatalyst.com",
          "telephone": "+44 7417 336694",
          "description": personDescription,
          "address": businessAddress,
          "worksFor": { "@id": "https://qubecatalyst.com/#organization" }
        },
        {
          "@type": "WebPage",
          "name": location.pathname === "/" || /\/index\.html$/.test(location.pathname)
            ? "Why Is No One Using Your App? | Pearl Oguchi, Qube Catalyst" : pageTitle,
          "description": pageDescription,
          "url": canonicalUrl,
          "publisher": { "@id": "https://qubecatalyst.com/#organization" },
          "author": { "@id": "https://qubecatalyst.com/#person" }
        }
      ]
    });
    document.head.append(sharedSchema);
  }

  const pathParts = location.pathname.split("/").filter(Boolean);
  const directoryDepth = location.pathname.endsWith("/")
    ? pathParts.length
    : Math.max(0, pathParts.length - 1);
  const home = "../".repeat(directoryDepth) + "index.html";
  const privacyUrl = home.replace(/index\.html$/, "privacy.html");

  const cookieBanner = document.createElement("div");
  cookieBanner.id = "cookie-banner";
  cookieBanner.setAttribute("role", "region");
  cookieBanner.setAttribute("aria-label", "Cookie notice");
  cookieBanner.hidden = Boolean(window.QUBE_CONSENT?.getChoice() !== "denied" ||
    (() => { try { return localStorage.getItem("cookieChoice"); } catch (_) { return false; } })());
  cookieBanner.style.cssText = "position:fixed;bottom:0;left:0;right:0;z-index:1000;background:#173b3d;border-top:1px solid rgba(255,255,255,.08);color:#f3f6f5";
  cookieBanner.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:1rem;max-width:1160px;margin:0 auto">
    <p style="margin:0;font-size:14px"><a href="${privacyUrl}" style="color:inherit;text-decoration:underline">We use cookies to improve your experience on our site. Learn more</a></p>
    <div style="display:flex;align-items:center;gap:.75rem;flex-shrink:0">
      <button id="cookie-reject" type="button" style="padding:.65rem 1.25rem;border-radius:999px;font-weight:600;cursor:pointer;background:#1f4d50;color:#f3f6f5;border:1px solid rgba(255,255,255,.2);min-height:48px">Reject</button>
      <button id="cookie-accept" type="button" style="padding:.65rem 1.25rem;border-radius:999px;font-weight:700;cursor:pointer;background:#44d62c;color:#173b3d;border:0;min-height:48px">Accept</button>
    </div>
  </div>`;
  document.body.append(cookieBanner);
  cookieBanner.querySelector("#cookie-accept").addEventListener("click", () => {
    window.QUBE_CONSENT?.setChoice("accepted");
    cookieBanner.hidden = true;
  });
  cookieBanner.querySelector("#cookie-reject").addEventListener("click", () => {
    window.QUBE_CONSENT?.setChoice("rejected");
    cookieBanner.hidden = true;
  });

  function loadMarketingScripts() {
    if (window.QUBE_CONSENT?.getChoice() !== "accepted") return;
    window.$zoho = window.$zoho || {};
    window.$zoho.salesiq = window.$zoho.salesiq || {};
    window.$zoho.salesiq.ready = function () {
      window.$zoho.salesiq.floatbutton.visible("hide");
      window.$zoho.salesiq.tracking.on();
    };
    window.$zoho.salesiq.afterReady = function () {
      try { window.$zoho.salesiq.privacy.updateCookieConsent(['analytics', 'performance']); } catch (_) {}
    };
    if (!document.getElementById("zsiqscript")) {
      const zohoSalesIq = document.createElement("script");
      zohoSalesIq.id = "zsiqscript";
      zohoSalesIq.src = "https://salesiq.zohopublic.eu/widget?wc=siq21b1e8b45230bc0685c4ae960954ce333f1a55b6e534a3e7835dca0dba8f2baa";
      zohoSalesIq.defer = true;
      document.head.append(zohoSalesIq);
    }
    if (!document.querySelector('script[src*="lftracker_v1_lAxoEaKQVo17OYGd"]')) {
      window.ldfdr = window.ldfdr || function () {
        (window.ldfdr._q = window.ldfdr._q || []).push([].slice.call(arguments));
      };
      const leadfeeder = document.createElement("script");
      leadfeeder.async = true;
      leadfeeder.src = "https://sc.lfeeder.com/lftracker_v1_lAxoEaKQVo17OYGd.js";
      document.head.append(leadfeeder);
    }
  }
  loadMarketingScripts();
  window.addEventListener("qube:consent", loadMarketingScripts);

  const trackLeadAction = (name, details = {}) => {
    try {
      window.gtag?.("event", name, { ...details, page: location.pathname });
    } catch (_) {}
  };
  let contactFormLeadSent = false;
  window.QUBE_FORM_SUCCESS = formId => {
    if (contactFormLeadSent || ![
      "a9988348-2b93-4285-9941-4bb6f8364a87",
      "zoho-contact-form"
    ].includes(formId)) return;
    contactFormLeadSent = true;
    trackLeadAction("generate_lead", {
      event_category: "Contact",
      event_label: "Tier 3 Inquiry",
      form_id: formId,
      location: "contact_form"
    });
  };
  const actionLocation = element => {
    if (element.closest(".planning-banner")) return "planning_banner";
    if (element.closest(".contact-topbar")) return "top_banner";
    if (element.closest("footer")) return "footer";
    const section = element.closest("section");
    if (section) return section.id || (section.classList[0] || "section");
    return "page";
  };
  document.addEventListener("click", event => {
    const element = event.target.closest("a, button");
    if (!element) return;
    const href = element.getAttribute("href") || "";
    const locationName = actionLocation(element);
    if (/^tel:/i.test(href) || element.hasAttribute("data-site-phone")) {
      trackLeadAction("call_click", { location: locationName });
    } else if (/meetings-eu1\.hubspot\.com|pearlo-qubecatalyst47\.zohobookings\.eu/i.test(href) || element.hasAttribute("data-site-booking") || element.matches(".planning-banner__link")) {
      trackLeadAction("booking_click", { location: locationName });
    } else if (/wa\.me/i.test(href) || element.classList.contains("floating-whatsapp") || element.hasAttribute("data-site-whatsapp")) {
      trackLeadAction("whatsapp_click", { location: locationName });
    }
  });
  window.addEventListener("hs-form-event:on-submission:success", event => {
    const detail = event.detail || {};
    const formId = detail.formId || detail.form_id || detail.id || detail.data?.formId;
    if (formId === "a9988348-2b93-4285-9941-4bb6f8364a87") window.QUBE_FORM_SUCCESS(formId);
  });
  let topbar = nav.previousElementSibling?.classList.contains("contact-topbar")
    ? nav.previousElementSibling : null;
  if (!topbar) {
    topbar = document.createElement("div");
    topbar.className = "contact-topbar";
    topbar.innerHTML = `<div class="contact-topbar__inner">
      <a class="contact-topbar__phone" href="${telHref}">${svg(phoneIcon, "Phone")}<span>Call us <span class="contact-topbar__number">${config.phone}</span></span></a>
      <span class="contact-topbar__or" aria-hidden="true">OR</span>
      <a class="contact-topbar__booking" href="${config.bookingUrl}" target="_blank" rel="noopener noreferrer">${config.bookingLabel}</a>
    </div>`;
    nav.before(topbar);
  } else {
    const phoneLink = topbar.querySelector(".contact-topbar__phone");
    if (phoneLink) {
      phoneLink.href = telHref;
      const number = phoneLink.querySelector(".contact-topbar__number");
      if (number) number.textContent = config.phone;
    }
    const bookingLink = topbar.querySelector(".contact-topbar__booking");
    if (bookingLink) {
      bookingLink.href = config.bookingUrl;
      bookingLink.textContent = config.bookingLabel;
    }
  }

  if (PLANNING_BANNER_ENABLED) {
    const planningBanner = document.createElement("aside");
    planningBanner.className = "planning-banner";
    planningBanner.setAttribute("aria-label", "Before-you-hire call");
    planningBanner.innerHTML = `<div class="planning-banner__inner">
      <p class="planning-banner__text">Planning Q1? Before you put a product hire on the plan, fix what they’d walk into.</p>
      <a class="planning-banner__link" href="https://zbooking.eu/SFtm6" target="_blank" rel="noopener noreferrer">Book a Before-You-Hire call</a>
      <button class="planning-banner__dismiss" type="button" aria-label="Dismiss announcement">×</button>
    </div>`;
    const planningSpacer = document.createElement("div");
    planningSpacer.className = "planning-banner-spacer";
    planningSpacer.setAttribute("aria-hidden", "true");
    nav.after(planningBanner, planningSpacer);

    const placePlanningBanner = () => {
      planningBanner.style.top = `${Math.ceil(nav.getBoundingClientRect().bottom)}px`;
      planningSpacer.style.height = `${Math.ceil(planningBanner.getBoundingClientRect().height)}px`;
    };
    placePlanningBanner();
    window.addEventListener("resize", placePlanningBanner);
    let planningBannerResizeObserver;
    if ("ResizeObserver" in window) {
      planningBannerResizeObserver = new ResizeObserver(placePlanningBanner);
      planningBannerResizeObserver.observe(nav);
      planningBannerResizeObserver.observe(planningBanner);
    }
    planningBanner.querySelector(".planning-banner__dismiss").addEventListener("click", () => {
      planningBannerResizeObserver?.disconnect();
      window.removeEventListener("resize", placePlanningBanner);
      planningBanner.remove();
      planningSpacer.remove();
    });
  }

  const links = [
    ["Home", home],
    ["About", home + "#about-strategic-partner"],
    ["Product Lab", "../".repeat(directoryDepth) + "lab.html"],
    ["Events", "../".repeat(directoryDepth) + "events.html"]
  ];
  const navLinks = nav.querySelector(".nav__links");
  if (navLinks) {
    navLinks.replaceChildren();
    links.forEach(([label, href]) => {
      const a = document.createElement("a");
      a.href = href;
      a.textContent = label;
      navLinks.append(a);
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      document.body.classList.remove("nav--open");
      const button = nav.querySelector(".nav__hamburger");
      if (button) {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation menu");
      }
    }));
  }

  nav.querySelector(".nav__cta")?.remove();
  nav.querySelector(".nav__cta-mobile")?.remove();
  const logo = nav.querySelector(".navlogo");
  if (logo) {
    let logoLink = logo.querySelector("a");
    if (!logoLink) {
      logoLink = document.createElement("a");
      logoLink.append(...Array.from(logo.childNodes));
      logo.append(logoLink);
    }
    logoLink.href = home;
    logoLink.setAttribute("aria-label", "Qube Catalyst home");
  }

  document.querySelectorAll("[data-site-booking]").forEach(link => {
    link.href = config.bookingUrl;
    if (link.hasAttribute("data-site-booking-label")) link.textContent = config.bookingLabel;
  });
  document.querySelectorAll("[data-site-phone]").forEach(link => {
    link.href = telHref;
    if (link.classList.contains("contact-topbar__phone")) return;
    if (link.classList.contains("btn")) {
      link.innerHTML = `${svg(phoneIcon, "Phone")}<span>Call us</span>`;
    } else {
      link.textContent = "Call us";
    }
  });
  document.querySelectorAll("[data-site-whatsapp]").forEach(link => {
    link.href = whatsappHref;
    if (link.hasAttribute("data-whatsapp-label")) link.textContent = "WhatsApp";
  });
  document.querySelectorAll("[data-site-reviews]").forEach(link => link.href = config.googleReviewsUrl);
  document.querySelectorAll("[data-site-phone-number]").forEach(node => {
    node.textContent = config.phone;
    if (node.matches("a")) node.href = telHref;
  });

  document.querySelectorAll("a[href]").forEach(link => {
    try {
      const destination = new URL(link.href, location.href);
      if (destination.protocol.startsWith("http") && destination.origin !== location.origin) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
    } catch (_) {
      // Leave malformed or non-web links unchanged.
    }
  });

  document.querySelectorAll('script[type="application/ld+json"][data-site-schema]').forEach(script => {
    script.textContent = script.textContent
      .replaceAll("__SITE_PHONE__", config.phone)
      .replaceAll("__GOOGLE_REVIEWS__", config.googleReviewsUrl);
  });

  let floating = document.querySelector(".floating-whatsapp");
  if (!floating) {
    floating = document.createElement("a");
    floating.className = "floating-whatsapp";
    document.body.append(floating);
  }
  floating.innerHTML = svg(whatsappIcon, "WhatsApp");
  floating.href = whatsappHref;
  floating.target = "_blank";
  floating.rel = "noopener noreferrer";
  floating.setAttribute("aria-label", "Message Pearl on WhatsApp");
  const banner = document.getElementById("cookie-banner");
  const reposition = () => {
    const height = banner && !banner.hidden ? banner.getBoundingClientRect().height : 0;
    floating.style.bottom = `calc(${Math.ceil(height)}px + 1rem)`;
  };
  reposition();
  if (banner) new MutationObserver(reposition).observe(banner, { attributes: true, attributeFilter: ["hidden"] });
  window.addEventListener("resize", reposition);
})();
