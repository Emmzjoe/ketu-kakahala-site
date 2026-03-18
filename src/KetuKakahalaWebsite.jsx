import { useState, useEffect, useRef, useCallback } from "react";

// ─── Brand tokens ───
const LOGO_SRC = "/logo.png";
const FORTUNER_IMG = "/fortuner.png";

const T = {
  teal: "#0c818b",
  tealDark: "#074e56",
  tealLight: "#e6f3f4",
  orange: "#f47121",
  orangeLight: "#fff5ee",
  dark: "#201c1b",
  mid: "#555",
  light: "#f8f8f6",
  white: "#fff",
};

// ─── Navigation ───
const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "fleet", label: "Fleet" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

const SERVICES = [
  {
    icon: "\u{1F697}",
    title: "Car Rental",
    slug: "car-rental",
    short: "Self-drive rentals across Namibia with well-maintained vehicles.",
    detail:
      "Whether you need a rugged 4x4 for the Namibian gravel roads or a comfortable sedan for city travel, our fleet is ready. We offer daily, weekly, and monthly rentals with flexible pickup and drop-off across Windhoek and Okahandja. All vehicles are fully insured and regularly serviced.",
    features: ["Toyota Fortuner 4x4", "Airport pickup & drop-off", "Unlimited mileage options", "24/7 roadside support"],
  },
  {
    icon: "\u{1F6EB}",
    title: "Safari Transfers",
    slug: "transfers",
    short: "Private airport and lodge transfers throughout Namibia.",
    detail:
      "We specialise in private transfers connecting Hosea Kutako International Airport (HKIA) to lodges, guest farms, and safari destinations across Namibia. From Harnas Guest Farm to Etosha and beyond \u2014 our experienced drivers know every route. Fixed rates, meet & greet, and bottled water included.",
    features: ["HKIA to Harnas Guest Farm", "Lodge-to-lodge transfers", "Fixed partnership rates", "Meet & greet service"],
  },
  {
    icon: "\u{1F3D7}\uFE0F",
    title: "Construction & Welding",
    slug: "construction",
    short: "Residential and commercial building, structural welding, and fabrication.",
    detail:
      "From new builds to renovations, our construction team delivers quality workmanship on residential and commercial projects. Our welding division handles structural steel, custom gates, fencing, and metal fabrication to the highest safety standards.",
    features: ["Residential construction", "Commercial projects", "Structural welding", "Custom fabrication"],
  },
  {
    icon: "\u{1F3D8}\uFE0F",
    title: "Property Development",
    slug: "property",
    short: "End-to-end property development from concept to completion.",
    detail:
      "We identify, plan, and develop residential properties in growing Namibian towns. From land acquisition through design, construction, and handover \u2014 we manage the full development lifecycle with a focus on quality, affordability, and community impact.",
    features: ["Land acquisition", "Project planning", "Full-cycle development", "Residential focus"],
  },
  {
    icon: "\u{1F37D}\uFE0F",
    title: "Catering & Entertainment",
    slug: "catering",
    short: "Event catering and entertainment for corporate and private functions.",
    detail:
      "Our catering team brings Namibian flavour and professional service to events of any size. From intimate private dinners to large corporate functions, we handle menu planning, preparation, setup, and service. Entertainment packages available on request.",
    features: ["Corporate events", "Private functions", "Full-service catering", "Entertainment packages"],
  },
  {
    icon: "\u{1F9F9}",
    title: "Cleaning Services",
    slug: "cleaning",
    short: "Professional cleaning for offices, residences, and post-construction sites.",
    detail:
      "We provide reliable, thorough cleaning services for offices, homes, lodges, and post-construction sites. Our teams are trained, equipped, and committed to delivering spotless results on schedule.",
    features: ["Office cleaning", "Residential cleaning", "Post-construction cleanup", "Lodge & hospitality"],
  },
];

const FLEET = [
  { name: "Toyota Fortuner", type: "4x4 SUV", seats: 5, best: "Safari transfers, gravel roads, family trips", img: FORTUNER_IMG },
];

const STATS = [
  { num: "300+", label: "Transfers Completed" },
  { num: "6", label: "Service Divisions" },
  { num: "5+", label: "Years Experience" },
  { num: "100%", label: "Client Satisfaction" },
];

const TESTIMONIALS = [
  {
    name: "Sarah M.",
    role: "Tour Operator, Windhoek",
    text: "Ketu Kakahala has been our go-to transfer partner for over two years. Their drivers are professional, vehicles are always spotless, and they never miss a pickup. Highly recommended!",
  },
  {
    name: "Johannes K.",
    role: "Property Developer",
    text: "We hired them for a residential construction project in Okahandja. The quality of workmanship and their commitment to deadlines impressed us. Will definitely work with them again.",
  },
  {
    name: "Linda V.",
    role: "Naankuse Foundation",
    text: "As our trusted transfer partner, Ketu Kakahala consistently delivers safe, reliable, and comfortable transport for our guests between the airport and Harnas Guest Farm.",
  },
];

const WHATSAPP_NUMBER = "264812507808";
const PHONE_DISPLAY = "+264 81 250 7808";
const EMAIL = "emmzmanuel@gmail.com";

// ─── Styles ───
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,700;1,700&display=swap');
  * { margin: 0; padding: 0; box-sizing: border-box; }

  :root {
    --teal: ${T.teal};
    --teal-dark: ${T.tealDark};
    --teal-light: ${T.tealLight};
    --orange: ${T.orange};
    --orange-light: ${T.orangeLight};
    --dark: ${T.dark};
    --mid: ${T.mid};
    --light: ${T.light};
  }

  body, html { scroll-behavior: smooth; }

  .kk-root {
    font-family: 'DM Sans', sans-serif;
    color: var(--dark);
    line-height: 1.6;
    overflow-x: hidden;
    background: var(--light);
  }

  .kk-root h1, .kk-root h2, .kk-root h3 {
    font-family: 'Playfair Display', serif;
    line-height: 1.2;
  }

  /* ── Skip link ── */
  .kk-skip-link {
    position: absolute;
    top: -100%;
    left: 16px;
    background: var(--teal);
    color: #fff;
    padding: 12px 24px;
    border-radius: 0 0 8px 8px;
    z-index: 1000;
    font-weight: 600;
    text-decoration: none;
    transition: top 0.2s;
  }
  .kk-skip-link:focus { top: 0; }

  /* ── Topbar ── */
  .kk-topbar {
    background: var(--teal-dark);
    color: rgba(255,255,255,0.7);
    font-size: 12px;
    padding: 6px 0;
    text-align: center;
    letter-spacing: 0.5px;
  }
  .kk-topbar a {
    color: rgba(255,255,255,0.7);
    text-decoration: none;
    transition: color 0.2s;
  }
  .kk-topbar a:hover { color: #fff; }

  /* ── Navbar ── */
  .kk-nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: #fff;
    border-bottom: 1px solid #e8e8e8;
    transition: box-shadow 0.3s;
  }
  .kk-nav.scrolled { box-shadow: 0 2px 20px rgba(0,0,0,0.08); }
  .kk-nav-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    height: 70px;
  }
  .kk-logo-area { display: flex; align-items: center; gap: 12px; }
  .kk-logo-area img { height: 46px; object-fit: contain; }

  .kk-nav-links { display: flex; gap: 8px; list-style: none; }
  .kk-nav-links li a {
    text-decoration: none;
    color: var(--mid);
    font-size: 14px;
    font-weight: 500;
    padding: 8px 14px;
    border-radius: 6px;
    transition: all 0.2s;
  }
  .kk-nav-links li a:hover, .kk-nav-links li a[aria-current="true"] {
    color: var(--teal);
    background: var(--teal-light);
  }

  .kk-nav-cta {
    background: var(--orange);
    color: #fff !important;
    padding: 10px 22px !important;
    border-radius: 8px !important;
    font-weight: 600 !important;
    transition: transform 0.2s, box-shadow 0.2s !important;
  }
  .kk-nav-cta:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 14px rgba(244,113,33,0.35);
    background: var(--orange) !important;
    color: #fff !important;
  }

  /* ── Mobile menu ── */
  .kk-burger {
    display: none;
    background: none;
    border: none;
    font-size: 26px;
    cursor: pointer;
    color: var(--dark);
    padding: 8px;
    border-radius: 6px;
    transition: background 0.2s;
  }
  .kk-burger:hover { background: var(--light); }
  .kk-burger:focus-visible { outline: 2px solid var(--teal); outline-offset: 2px; }

  @media (max-width: 768px) {
    .kk-burger { display: block; }
    .kk-nav-links {
      display: none;
      position: absolute;
      top: 70px; left: 0; right: 0;
      background: #fff;
      flex-direction: column;
      padding: 16px 24px;
      border-bottom: 2px solid var(--orange);
      box-shadow: 0 8px 24px rgba(0,0,0,0.1);
    }
    .kk-nav-links.open { display: flex; }
    .kk-nav-links li a { padding: 12px 0; font-size: 16px; }
  }

  /* ── Focus visible ── */
  .kk-root a:focus-visible, .kk-root button:focus-visible {
    outline: 2px solid var(--teal);
    outline-offset: 2px;
  }

  /* ── Hero ── */
  .kk-hero {
    position: relative;
    min-height: 85vh;
    display: flex;
    align-items: center;
    background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 60%, #0fa3a3 100%);
    overflow: hidden;
  }
  .kk-hero-pattern {
    position: absolute;
    inset: 0;
    opacity: 0.06;
    background-image:
      radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px),
      radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px),
      radial-gradient(circle at 60% 80%, #fff 1px, transparent 1px);
    background-size: 60px 60px, 80px 80px, 50px 50px;
  }
  .kk-hero-content {
    position: relative;
    max-width: 1200px;
    margin: 0 auto;
    padding: 80px 24px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }
  @media (max-width: 768px) {
    .kk-hero-content { grid-template-columns: 1fr; text-align: center; padding: 60px 24px; }
  }
  .kk-hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: rgba(255,255,255,0.12);
    backdrop-filter: blur(10px);
    padding: 8px 18px;
    border-radius: 50px;
    color: rgba(255,255,255,0.9);
    font-size: 13px;
    font-weight: 500;
    margin-bottom: 24px;
    border: 1px solid rgba(255,255,255,0.15);
  }
  .kk-hero-badge-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--orange); animation: pulse 2s infinite; }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
  .kk-hero h1 { font-size: clamp(36px, 5vw, 56px); color: #fff; margin-bottom: 20px; }
  .kk-hero h1 em { font-style: italic; color: var(--orange); }
  .kk-hero p { color: rgba(255,255,255,0.8); font-size: 18px; margin-bottom: 36px; max-width: 520px; }
  .kk-hero-buttons { display: flex; gap: 16px; flex-wrap: wrap; }
  @media (max-width: 768px) { .kk-hero-buttons { justify-content: center; } .kk-hero p { margin: 0 auto 36px; } }
  .kk-btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 14px 28px;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 600;
    text-decoration: none;
    cursor: pointer;
    border: none;
    transition: all 0.25s;
  }
  .kk-btn-primary { background: var(--orange); color: #fff; }
  .kk-btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(244,113,33,0.35); }
  .kk-btn-outline { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.3); }
  .kk-btn-outline:hover { border-color: #fff; background: rgba(255,255,255,0.08); }

  .kk-hero-visual {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .kk-hero-card {
    background: rgba(255,255,255,0.1);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 20px;
    padding: 36px;
    width: 100%;
    max-width: 400px;
  }
  .kk-hero-card h3 { color: #fff; font-size: 20px; margin-bottom: 20px; }
  .kk-hero-card-item {
    display: flex; align-items: center; gap: 14px;
    padding: 14px 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    color: rgba(255,255,255,0.85);
    font-size: 15px;
  }
  .kk-hero-card-item:last-child { border-bottom: none; }
  .kk-hero-card-icon {
    width: 42px; height: 42px;
    background: rgba(255,255,255,0.1);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px;
  }

  /* ── Stats bar ── */
  .kk-stats {
    background: #fff;
    padding: 48px 24px;
    border-bottom: 1px solid #eee;
  }
  .kk-stats-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px;
    text-align: center;
  }
  @media (max-width: 600px) { .kk-stats-inner { grid-template-columns: repeat(2, 1fr); } }
  .kk-stat-num { font-family: 'Playfair Display', serif; font-size: 40px; font-weight: 700; color: var(--teal); }
  .kk-stat-label { font-size: 14px; color: var(--mid); margin-top: 4px; }

  /* ── Section generics ── */
  .kk-section {
    padding: 100px 24px;
    max-width: 1200px;
    margin: 0 auto;
  }
  .kk-section-header {
    text-align: center;
    margin-bottom: 60px;
  }
  .kk-section-header h2 {
    font-size: clamp(28px, 4vw, 42px);
    margin-bottom: 16px;
    color: var(--dark);
  }
  .kk-section-header p {
    font-size: 17px;
    color: var(--mid);
    max-width: 600px;
    margin: 0 auto;
  }
  .kk-tag {
    display: inline-block;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 2px;
    color: var(--orange);
    margin-bottom: 12px;
  }

  /* ── About ── */
  .kk-about-bg { background: #fff; }
  .kk-about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
  }
  @media (max-width: 768px) { .kk-about-grid { grid-template-columns: 1fr; } }
  .kk-about-img {
    background: linear-gradient(135deg, var(--teal-light), var(--orange-light));
    border-radius: 20px;
    height: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 100px;
    position: relative;
    overflow: hidden;
  }
  .kk-about-img::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 4px;
    background: linear-gradient(90deg, var(--teal), var(--orange));
  }
  .kk-about-text h2 { font-size: 36px; margin-bottom: 20px; }
  .kk-about-text p { color: var(--mid); font-size: 16px; margin-bottom: 16px; }
  .kk-about-values {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 28px;
  }
  .kk-value {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 14px;
    font-weight: 500;
    color: var(--dark);
  }
  .kk-value-dot {
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--teal);
    flex-shrink: 0;
  }

  /* ── Services ── */
  .kk-services-bg { background: var(--light); }
  .kk-services-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  @media (max-width: 900px) { .kk-services-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px) { .kk-services-grid { grid-template-columns: 1fr; } }

  .kk-service-card {
    background: #fff;
    border-radius: 16px;
    padding: 32px 28px;
    border: 1px solid #eee;
    transition: all 0.3s;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }
  .kk-service-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--teal), var(--orange));
    transform: scaleX(0);
    transition: transform 0.3s;
  }
  .kk-service-card:hover, .kk-service-card:focus-within {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0,0,0,0.08);
    border-color: transparent;
  }
  .kk-service-card:hover::before, .kk-service-card:focus-within::before { transform: scaleX(1); }
  .kk-service-icon {
    width: 56px; height: 56px;
    background: var(--teal-light);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-size: 26px;
    margin-bottom: 20px;
  }
  .kk-service-card h3 { font-size: 20px; margin-bottom: 10px; }
  .kk-service-card p { color: var(--mid); font-size: 14px; line-height: 1.6; }
  .kk-service-arrow {
    margin-top: 18px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    font-weight: 600;
    color: var(--teal);
  }

  /* ── Service detail modal ── */
  .kk-modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(4px);
    z-index: 200;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
    animation: fadeIn 0.2s;
  }
  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  .kk-modal {
    background: #fff;
    border-radius: 20px;
    max-width: 600px;
    width: 100%;
    max-height: 85vh;
    overflow-y: auto;
    padding: 40px;
    position: relative;
    animation: slideUp 0.3s;
  }
  @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
  .kk-modal-close {
    position: absolute;
    top: 16px; right: 16px;
    background: var(--light);
    border: none;
    width: 36px; height: 36px;
    border-radius: 50%;
    font-size: 18px;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: background 0.2s;
  }
  .kk-modal-close:hover { background: #eee; }
  .kk-modal h2 { font-size: 28px; margin-bottom: 16px; }
  .kk-modal p { color: var(--mid); font-size: 15px; line-height: 1.7; margin-bottom: 24px; }
  .kk-modal-features {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  @media (max-width: 500px) { .kk-modal-features { grid-template-columns: 1fr; } }
  .kk-modal-feature {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    background: var(--teal-light);
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    color: var(--teal-dark);
  }

  /* ── Fleet ── */
  .kk-fleet-bg { background: #fff; }
  .kk-fleet-card {
    background: linear-gradient(135deg, var(--teal-light), #fff);
    border-radius: 20px;
    padding: 48px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 48px;
    align-items: center;
    border: 1px solid #e0e0e0;
  }
  @media (max-width: 768px) { .kk-fleet-card { grid-template-columns: 1fr; padding: 32px; } }
  .kk-fleet-visual {
    text-align: center;
    filter: drop-shadow(0 8px 24px rgba(0,0,0,0.1));
  }
  .kk-fleet-visual img {
    width: 100%;
    max-width: 460px;
    height: auto;
    object-fit: contain;
    border-radius: 12px;
  }
  .kk-fleet-info h3 { font-size: 28px; margin-bottom: 8px; }
  .kk-fleet-type { color: var(--orange); font-weight: 600; font-size: 14px; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 20px; }
  .kk-fleet-specs { display: flex; flex-direction: column; gap: 12px; }
  .kk-fleet-spec {
    display: flex; align-items: center; gap: 12px;
    font-size: 15px; color: var(--mid);
  }
  .kk-fleet-spec strong { color: var(--dark); min-width: 90px; }

  /* ── Gallery ── */
  .kk-gallery-bg { background: var(--teal-dark); }
  .kk-gallery-bg .kk-section-header h2 { color: #fff; }
  .kk-gallery-bg .kk-section-header p { color: rgba(255,255,255,0.6); }
  .kk-gallery-bg .kk-tag { color: var(--orange); }
  .kk-gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  @media (max-width: 600px) { .kk-gallery-grid { grid-template-columns: repeat(2, 1fr); } }
  .kk-gallery-item {
    aspect-ratio: 1;
    border-radius: 16px;
    overflow: hidden;
    position: relative;
    transition: transform 0.3s;
  }
  .kk-gallery-item:hover { transform: scale(1.03); }
  .kk-gallery-item-bg {
    width: 100%; height: 100%;
    display: flex; align-items: center; justify-content: center;
    font-size: 48px;
  }
  .kk-gallery-item-label {
    position: absolute;
    bottom: 0; left: 0; right: 0;
    padding: 16px;
    background: linear-gradient(transparent, rgba(0,0,0,0.7));
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    text-align: center;
  }

  /* ── Testimonials ── */
  .kk-testimonials-bg { background: var(--light); }
  .kk-testimonials-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px;
  }
  @media (max-width: 900px) { .kk-testimonials-grid { grid-template-columns: 1fr; } }
  .kk-testimonial-card {
    background: #fff;
    border-radius: 16px;
    padding: 32px 28px;
    border: 1px solid #eee;
    position: relative;
  }
  .kk-testimonial-card::before {
    content: '\\201C';
    position: absolute;
    top: 20px; left: 24px;
    font-size: 60px;
    font-family: 'Playfair Display', serif;
    color: var(--teal-light);
    line-height: 1;
  }
  .kk-testimonial-text {
    color: var(--mid);
    font-size: 15px;
    line-height: 1.7;
    margin-bottom: 24px;
    padding-top: 24px;
    font-style: italic;
  }
  .kk-testimonial-author { display: flex; align-items: center; gap: 12px; }
  .kk-testimonial-avatar {
    width: 44px; height: 44px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--teal), var(--orange));
    display: flex; align-items: center; justify-content: center;
    color: #fff;
    font-weight: 700;
    font-size: 16px;
  }
  .kk-testimonial-name { font-weight: 600; font-size: 15px; color: var(--dark); }
  .kk-testimonial-role { font-size: 13px; color: var(--mid); }

  /* ── CTA band ── */
  .kk-cta-band {
    background: linear-gradient(135deg, var(--orange), #e85d0f);
    padding: 80px 24px;
    text-align: center;
  }
  .kk-cta-band h2 { color: #fff; font-size: clamp(28px, 4vw, 40px); margin-bottom: 16px; }
  .kk-cta-band p { color: rgba(255,255,255,0.85); font-size: 17px; max-width: 520px; margin: 0 auto 32px; }
  .kk-btn-white { background: #fff; color: var(--orange); }
  .kk-btn-white:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.15); }

  /* ── Contact ── */
  .kk-contact-bg { background: #fff; }
  .kk-contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
  }
  @media (max-width: 768px) { .kk-contact-grid { grid-template-columns: 1fr; } }
  .kk-contact-info { display: flex; flex-direction: column; gap: 28px; }
  .kk-contact-item {
    display: flex; gap: 16px; align-items: flex-start;
  }
  .kk-contact-icon {
    width: 48px; height: 48px;
    background: var(--teal-light);
    border-radius: 12px;
    display: flex; align-items: center; justify-content: center;
    font-size: 22px;
    flex-shrink: 0;
  }
  .kk-contact-item h4 { font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; margin-bottom: 4px; }
  .kk-contact-item p { color: var(--mid); font-size: 14px; }
  .kk-contact-form { display: flex; flex-direction: column; gap: 16px; }
  .kk-input {
    padding: 14px 18px;
    border: 1px solid #ddd;
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;
    width: 100%;
    background: var(--light);
  }
  .kk-input:focus { border-color: var(--teal); box-shadow: 0 0 0 3px rgba(12,129,139,0.1); }
  .kk-input.kk-input-error { border-color: #e53e3e; }
  .kk-textarea { resize: vertical; min-height: 120px; }
  .kk-field-error {
    color: #e53e3e;
    font-size: 12px;
    margin-top: -8px;
  }
  .kk-btn-submit {
    background: var(--teal);
    color: #fff;
    padding: 14px 28px;
    border: none;
    border-radius: 10px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.25s;
  }
  .kk-btn-submit:hover { background: var(--teal-dark); transform: translateY(-1px); }
  .kk-btn-submit:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }

  /* ── Map ── */
  .kk-map {
    width: 100%;
    height: 200px;
    border-radius: 16px;
    border: 1px solid #eee;
    margin-top: 28px;
    overflow: hidden;
  }
  .kk-map iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }

  /* ── Footer ── */
  .kk-footer {
    background: var(--dark);
    color: rgba(255,255,255,0.6);
    padding: 60px 24px 32px;
  }
  .kk-footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 48px;
  }
  @media (max-width: 768px) { .kk-footer-inner { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 500px) { .kk-footer-inner { grid-template-columns: 1fr; } }
  .kk-footer h4 { color: #fff; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 600; margin-bottom: 18px; }
  .kk-footer p { font-size: 14px; line-height: 1.7; }
  .kk-footer-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
  .kk-footer-links a {
    color: rgba(255,255,255,0.5);
    text-decoration: none;
    font-size: 14px;
    transition: color 0.2s;
  }
  .kk-footer-links a:hover { color: var(--orange); }
  .kk-footer-social {
    display: flex;
    gap: 12px;
    margin-top: 16px;
  }
  .kk-footer-social a {
    width: 40px; height: 40px;
    border-radius: 10px;
    background: rgba(255,255,255,0.08);
    display: flex; align-items: center; justify-content: center;
    color: rgba(255,255,255,0.6);
    text-decoration: none;
    font-size: 18px;
    transition: all 0.2s;
  }
  .kk-footer-social a:hover {
    background: var(--orange);
    color: #fff;
  }
  .kk-footer-bottom {
    max-width: 1200px;
    margin: 40px auto 0;
    padding-top: 24px;
    border-top: 1px solid rgba(255,255,255,0.08);
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 13px;
    flex-wrap: wrap;
    gap: 12px;
  }
  .kk-footer-accent { color: var(--orange); }

  /* ── WhatsApp FAB ── */
  .kk-whatsapp-fab {
    position: fixed;
    bottom: 24px;
    right: 24px;
    z-index: 150;
    width: 60px;
    height: 60px;
    border-radius: 50%;
    background: #25D366;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 30px;
    text-decoration: none;
    box-shadow: 0 4px 16px rgba(37,211,102,0.4);
    transition: transform 0.2s, box-shadow 0.2s;
    border: none;
    cursor: pointer;
  }
  .kk-whatsapp-fab:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 24px rgba(37,211,102,0.5);
  }
  .kk-whatsapp-fab svg { width: 32px; height: 32px; fill: #fff; }
`;

// ─── Components ───

function Navbar({ active, onNav }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`kk-nav ${scrolled ? "scrolled" : ""}`} role="navigation" aria-label="Main navigation">
      <div className="kk-nav-inner">
        <a href="#home" className="kk-logo-area" onClick={(e) => { e.preventDefault(); onNav("home"); }} aria-label="Ketu Kakahala - Home">
          <img src={LOGO_SRC} alt="Ketu Kakahala Trading Enterprises logo" style={{ height: "46px", objectFit: "contain" }} />
        </a>
        <button
          className="kk-burger"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav-links"
        >
          {menuOpen ? "\u2715" : "\u2630"}
        </button>
        <ul id="main-nav-links" className={`kk-nav-links ${menuOpen ? "open" : ""}`} role="menubar">
          {NAV_LINKS.map((l) => (
            <li key={l.id} role="none">
              <a
                href={`#${l.id}`}
                role="menuitem"
                aria-current={active === l.id ? "true" : undefined}
                onClick={(e) => { e.preventDefault(); onNav(l.id); setMenuOpen(false); }}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li role="none">
            <a
              href="#contact"
              role="menuitem"
              className="kk-nav-cta"
              onClick={(e) => { e.preventDefault(); onNav("contact"); setMenuOpen(false); }}
            >
              Get a Quote
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

function Hero({ onNav }) {
  return (
    <section className="kk-hero" id="home" aria-label="Hero">
      <div className="kk-hero-pattern" aria-hidden="true" />
      <div className="kk-hero-content">
        <div>
          <div className="kk-hero-badge">
            <div className="kk-hero-badge-dot" aria-hidden="true" />
            Trusted Naankuse Transfer Partner
          </div>
          <h1>
            Namibia's <em>Multi-Service</em> Solutions Provider
          </h1>
          <p>
            From premium safari transfers and car rental to construction, catering, and property development &mdash; we deliver excellence across every service.
          </p>
          <div className="kk-hero-buttons">
            <a href="#services" className="kk-btn kk-btn-primary" onClick={(e) => { e.preventDefault(); onNav("services"); }}>
              Our Services &rarr;
            </a>
            <a href="#contact" className="kk-btn kk-btn-outline" onClick={(e) => { e.preventDefault(); onNav("contact"); }}>
              Contact Us
            </a>
          </div>
        </div>
        <div className="kk-hero-visual">
          <div className="kk-hero-card" aria-label="Service highlights">
            <h3>What We Do</h3>
            {SERVICES.slice(0, 4).map((s) => (
              <div className="kk-hero-card-item" key={s.slug}>
                <div className="kk-hero-card-icon" aria-hidden="true">{s.icon}</div>
                <span>{s.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="kk-stats" aria-label="Company statistics">
      <div className="kk-stats-inner">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="kk-stat-num" aria-label={`${s.num} ${s.label}`}>{s.num}</div>
            <div className="kk-stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="kk-about-bg" id="about" aria-label="About us">
      <div className="kk-section">
        <div className="kk-about-grid">
          <div className="kk-about-img" role="img" aria-label="Ketu Kakahala - serving Namibia">
            <span aria-hidden="true">{"\u{1F30D}"}</span>
          </div>
          <div className="kk-about-text">
            <div className="kk-tag">About Us</div>
            <h2>Built in Namibia, For Namibia</h2>
            <p>
              Ketu Kakahala Trading Enterprises CC is a proudly Namibian, multifaceted company based in Okahandja. What started as a passion for reliable transport has grown into a full-service enterprise trusted by tour operators, lodges, and communities across the country.
            </p>
            <p>
              As a preferred transfer partner for the Naankuse Foundation and its properties including Harnas Guest Farm, we combine local expertise with professional service delivery across all our divisions.
            </p>
            <div className="kk-about-values">
              {["Reliability", "Quality", "Local Expertise", "Client-First", "Integrity", "Innovation"].map((v) => (
                <div className="kk-value" key={v}>
                  <div className="kk-value-dot" aria-hidden="true" />
                  {v}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceModal({ service, onClose }) {
  const modalRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!service) return;

    // Focus the close button when modal opens
    closeRef.current?.focus();

    // ESC key handler
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();

      // Focus trap
      if (e.key === "Tab" && modalRef.current) {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    // Prevent body scroll
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div className="kk-modal-overlay" onClick={onClose} role="presentation">
      <div
        className="kk-modal"
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={service.title}
      >
        <button className="kk-modal-close" onClick={onClose} ref={closeRef} aria-label="Close dialog">
          {"\u2715"}
        </button>
        <div className="kk-service-icon" style={{ marginBottom: 20 }} aria-hidden="true">{service.icon}</div>
        <h2>{service.title}</h2>
        <p>{service.detail}</p>
        <div className="kk-modal-features" role="list">
          {service.features.map((f) => (
            <div className="kk-modal-feature" key={f} role="listitem">
              <span style={{ color: T.orange }} aria-hidden="true">{"\u2713"}</span> {f}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ServicesSection() {
  const [selected, setSelected] = useState(null);
  return (
    <section className="kk-services-bg" id="services" aria-label="Our services">
      <div className="kk-section">
        <div className="kk-section-header">
          <div className="kk-tag">Our Services</div>
          <h2>Everything Your Project Needs</h2>
          <p>Six specialised divisions under one roof &mdash; from transport and tourism to construction and events.</p>
        </div>
        <div className="kk-services-grid">
          {SERVICES.map((s) => (
            <div
              className="kk-service-card"
              key={s.slug}
              onClick={() => setSelected(s)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSelected(s); } }}
              tabIndex={0}
              role="button"
              aria-label={`Learn more about ${s.title}`}
            >
              <div className="kk-service-icon" aria-hidden="true">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.short}</p>
              <div className="kk-service-arrow" aria-hidden="true">Learn more &rarr;</div>
            </div>
          ))}
        </div>
      </div>
      <ServiceModal service={selected} onClose={() => setSelected(null)} />
    </section>
  );
}

function Fleet() {
  const f = FLEET[0];
  return (
    <section className="kk-fleet-bg" id="fleet" aria-label="Our fleet">
      <div className="kk-section">
        <div className="kk-section-header">
          <div className="kk-tag">Our Fleet</div>
          <h2>Purpose-Built for Namibia</h2>
          <p>Reliable, well-maintained vehicles ready for every road condition.</p>
        </div>
        <div className="kk-fleet-card">
          <div className="kk-fleet-visual">
            <img src={f.img} alt={`${f.name} - ${f.type}`} loading="lazy" />
          </div>
          <div className="kk-fleet-info">
            <h3>{f.name}</h3>
            <div className="kk-fleet-type">{f.type}</div>
            <div className="kk-fleet-specs">
              <div className="kk-fleet-spec"><strong>Seats:</strong> {f.seats} passengers</div>
              <div className="kk-fleet-spec"><strong>Best for:</strong> {f.best}</div>
              <div className="kk-fleet-spec"><strong>Features:</strong> 4x4, Air-con, Luggage space</div>
              <div className="kk-fleet-spec"><strong>Coverage:</strong> Windhoek, Okahandja &amp; nationwide</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const GalleryIcon = ({ type }) => {
  const icons = {
    sunset: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="28" r="10" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <line x1="32" y1="14" x2="32" y2="8" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="42" y1="18" x2="46" y2="14" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="46" y1="28" x2="52" y2="28" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="22" y1="18" x2="18" y2="14" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="18" y1="28" x2="12" y2="28" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 44 C8 44 20 32 32 32 C44 32 56 44 56 44" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <line x1="6" y1="50" x2="58" y2="50" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    wildlife: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 24 C16 24 12 14 16 10 C20 14 20 18 20 18" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M48 24 C48 24 52 14 48 10 C44 14 44 18 44 18" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <ellipse cx="32" cy="34" rx="16" ry="14" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <circle cx="26" cy="30" r="2.5" fill="rgba(255,255,255,0.9)" />
        <circle cx="38" cy="30" r="2.5" fill="rgba(255,255,255,0.9)" />
        <ellipse cx="32" cy="37" rx="4" ry="3" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <path d="M22 48 C22 52 26 56 32 56 C38 56 42 52 42 48" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    ),
    transfer: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="22" width="48" height="20" rx="4" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <path d="M8 30 L20 22" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M56 30 L44 22" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="20" y1="22" x2="20" y2="42" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
        <line x1="44" y1="22" x2="44" y2="42" stroke="rgba(255,255,255,0.9)" strokeWidth="2" />
        <circle cx="18" cy="48" r="5" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <circle cx="46" cy="48" r="5" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <line x1="23" y1="48" x2="41" y2="48" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" />
        <rect x="28" y="26" width="8" height="8" rx="1.5" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
      </svg>
    ),
    construction: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="28" width="40" height="28" rx="2" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <path d="M8 28 L32 10 L56 28" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="26" y="40" width="12" height="16" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="16" y="34" width="8" height="8" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="40" y="34" width="8" height="8" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <circle cx="32" cy="47" r="1.5" fill="rgba(255,255,255,0.9)" />
      </svg>
    ),
    catering: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="32" cy="36" rx="22" ry="6" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <path d="M10 36 C10 36 10 50 32 50 C54 50 54 36 54 36" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <path d="M14 32 C14 32 20 18 32 18 C44 18 50 32 50 32" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M28 18 C28 14 26 10 30 8" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M36 18 C36 14 38 10 34 8" stroke="rgba(255,255,255,0.9)" strokeWidth="2" strokeLinecap="round" fill="none" />
        <line x1="26" y1="54" x2="38" y2="54" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    property: (
      <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="26" width="24" height="30" rx="2" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <path d="M6 26 L18 16 L30 26" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="12" y="32" width="6" height="6" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="12" y="44" width="6" height="12" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="34" y="20" width="24" height="36" rx="2" stroke="rgba(255,255,255,0.9)" strokeWidth="2.5" fill="none" />
        <rect x="38" y="26" width="6" height="6" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="48" y="26" width="6" height="6" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="38" y="36" width="6" height="6" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="48" y="36" width="6" height="6" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
        <rect x="42" y="46" width="8" height="10" rx="1" stroke="rgba(255,255,255,0.9)" strokeWidth="2" fill="none" />
      </svg>
    ),
  };
  return icons[type] || null;
};

function Gallery() {
  const items = [
    { icon: "sunset", label: "Namibian sunsets", bg: "linear-gradient(135deg, #f47121, #e85d0f)" },
    { icon: "wildlife", label: "Harnas Wildlife", bg: "linear-gradient(135deg, #c8963e, #a07830)" },
    { icon: "transfer", label: "Safari transfers", bg: "linear-gradient(135deg, #0c818b, #074e56)" },
    { icon: "construction", label: "Construction projects", bg: "linear-gradient(135deg, #555, #333)" },
    { icon: "catering", label: "Catering events", bg: "linear-gradient(135deg, #e85d0f, #c44)" },
    { icon: "property", label: "Property development", bg: "linear-gradient(135deg, #0fa3a3, #0c818b)" },
  ];
  return (
    <section className="kk-gallery-bg" id="gallery" aria-label="Gallery">
      <div className="kk-section">
        <div className="kk-section-header">
          <div className="kk-tag">Gallery</div>
          <h2>Our Work in Action</h2>
          <p>A glimpse into our projects and services across Namibia.</p>
        </div>
        <div className="kk-gallery-grid" role="list">
          {items.map((it) => (
            <div className="kk-gallery-item" key={it.label} role="listitem" aria-label={it.label}>
              <div className="kk-gallery-item-bg" style={{ background: it.bg }} aria-hidden="true">
                <GalleryIcon type={it.icon} />
              </div>
              <div className="kk-gallery-item-label">{it.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="kk-testimonials-bg" id="testimonials" aria-label="Client testimonials">
      <div className="kk-section">
        <div className="kk-section-header">
          <div className="kk-tag">Testimonials</div>
          <h2>What Our Clients Say</h2>
          <p>Trusted by tour operators, developers, and businesses across Namibia.</p>
        </div>
        <div className="kk-testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <div className="kk-testimonial-card" key={t.name}>
              <p className="kk-testimonial-text">{t.text}</p>
              <div className="kk-testimonial-author">
                <div className="kk-testimonial-avatar" aria-hidden="true">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="kk-testimonial-name">{t.name}</div>
                  <div className="kk-testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand({ onNav }) {
  return (
    <section className="kk-cta-band" aria-label="Call to action">
      <h2>Ready to Work Together?</h2>
      <p>Whether you need a transfer, a construction quote, or a catering package &mdash; we're one call away.</p>
      <a href="#contact" className="kk-btn kk-btn-white" onClick={(e) => { e.preventDefault(); onNav("contact"); }}>
        Get in Touch &rarr;
      </a>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const validate = useCallback(() => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = "Please enter a valid email";
    }
    if (!form.phone.trim()) errs.phone = "Phone number is required";
    if (!form.message.trim()) errs.message = "Please tell us about your requirements";
    return errs;
  }, [form]);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => { const next = { ...prev }; delete next[field]; return next; });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setSending(true);

    // Build mailto link as fallback submission
    const subject = encodeURIComponent(`Website Enquiry: ${form.service || "General"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nService: ${form.service || "Not specified"}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    // Show success after brief delay
    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 500);
  };

  return (
    <section className="kk-contact-bg" id="contact" aria-label="Contact us">
      <div className="kk-section">
        <div className="kk-section-header">
          <div className="kk-tag">Contact</div>
          <h2>Let's Talk</h2>
          <p>Reach out for quotes, bookings, or partnership enquiries.</p>
        </div>
        <div className="kk-contact-grid">
          <div className="kk-contact-info">
            <div className="kk-contact-item">
              <div className="kk-contact-icon" aria-hidden="true">{"\u{1F4DE}"}</div>
              <div>
                <h4>Phone</h4>
                <p><a href={`tel:${WHATSAPP_NUMBER}`} style={{ color: "inherit", textDecoration: "none" }}>{PHONE_DISPLAY}</a></p>
              </div>
            </div>
            <div className="kk-contact-item">
              <div className="kk-contact-icon" aria-hidden="true">{"\u2709\uFE0F"}</div>
              <div>
                <h4>Email</h4>
                <p><a href={`mailto:${EMAIL}`} style={{ color: "inherit", textDecoration: "none" }}>{EMAIL}</a></p>
              </div>
            </div>
            <div className="kk-contact-item">
              <div className="kk-contact-icon" aria-hidden="true">{"\u{1F4CD}"}</div>
              <div>
                <h4>Location</h4>
                <p>Okahandja, Namibia<br />Services available in Windhoek &amp; nationwide</p>
              </div>
            </div>
            <div className="kk-contact-item">
              <div className="kk-contact-icon" aria-hidden="true">{"\u{1F550}"}</div>
              <div>
                <h4>Hours</h4>
                <p>Mon &ndash; Fri: 07:00 &ndash; 18:00<br />Sat: 08:00 &ndash; 14:00<br />Transfers: 24/7 by arrangement</p>
              </div>
            </div>
            <div className="kk-map">
              <iframe
                title="Ketu Kakahala location - Okahandja, Namibia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d58980.97!2d16.89!3d-21.98!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1c0b5a9f0a7e9a31%3A0x4e0b5a9f0a7e9a31!2sOkahandja%2C%20Namibia!5e0!3m2!1sen!2sna!4v1"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
          <div>
            {sent ? (
              <div style={{ textAlign: "center", padding: "60px 20px" }} role="status">
                <div style={{ fontSize: 48, marginBottom: 16 }} aria-hidden="true">{"\u2705"}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: T.mid, marginBottom: 24 }}>We'll get back to you within 24 hours.</p>
                <button
                  className="kk-btn-submit"
                  onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", service: "", message: "" }); }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className="kk-contact-form" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="contact-name" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>Full Name</label>
                  <input
                    id="contact-name"
                    className={`kk-input ${errors.name ? "kk-input-error" : ""}`}
                    placeholder="Full Name"
                    value={form.name}
                    onChange={handleChange("name")}
                    required
                    autoComplete="name"
                  />
                  {errors.name && <p className="kk-field-error" role="alert">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    className={`kk-input ${errors.email ? "kk-input-error" : ""}`}
                    placeholder="Email Address"
                    value={form.email}
                    onChange={handleChange("email")}
                    required
                    autoComplete="email"
                  />
                  {errors.email && <p className="kk-field-error" role="alert">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="contact-phone" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>Phone Number</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className={`kk-input ${errors.phone ? "kk-input-error" : ""}`}
                    placeholder="Phone Number"
                    value={form.phone}
                    onChange={handleChange("phone")}
                    required
                    autoComplete="tel"
                  />
                  {errors.phone && <p className="kk-field-error" role="alert">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="contact-service" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>Select a Service</label>
                  <select
                    id="contact-service"
                    className="kk-input"
                    value={form.service}
                    onChange={handleChange("service")}
                  >
                    <option value="">Select a Service</option>
                    {SERVICES.map((s) => (
                      <option key={s.slug} value={s.slug}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0,0,0,0)" }}>Your message</label>
                  <textarea
                    id="contact-message"
                    className={`kk-input kk-textarea ${errors.message ? "kk-input-error" : ""}`}
                    placeholder="Tell us about your requirements..."
                    value={form.message}
                    onChange={handleChange("message")}
                    required
                  />
                  {errors.message && <p className="kk-field-error" role="alert">{errors.message}</p>}
                </div>
                <button className="kk-btn-submit" type="submit" disabled={sending}>
                  {sending ? "Sending..." : "Send Message \u2192"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhatsAppFab() {
  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Ketu Kakahala, I'd like to enquire about your services.")}`}
      className="kk-whatsapp-fab"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16c0 3.5 1.128 6.744 3.046 9.378L1.054 31.29l6.118-1.958A15.91 15.91 0 0016.004 32C24.826 32 32 24.822 32 16S24.826 0 16.004 0zm9.318 22.614c-.39 1.1-1.932 2.012-3.18 2.278-.852.18-1.966.324-5.716-1.228-4.8-1.986-7.89-6.852-8.13-7.172-.228-.32-1.926-2.566-1.926-4.892s1.218-3.47 1.65-3.942c.432-.472.944-.59 1.258-.59.314 0 .63.002.904.016.29.014.68-.11 1.064.812.39.944 1.336 3.27 1.454 3.508.118.238.196.516.04.832-.158.32-.236.516-.472.794-.236.278-.496.622-.708.834-.236.236-.482.494-.208.968.274.472 1.218 2.012 2.616 3.26 1.798 1.604 3.312 2.1 3.786 2.338.472.238.748.198 1.024-.118.274-.32 1.178-1.374 1.492-1.846.316-.472.63-.39 1.062-.236.432.158 2.756 1.3 3.228 1.538.472.236.786.354.904.55.118.198.118 1.14-.272 2.24z" />
      </svg>
    </a>
  );
}

function Footer({ onNav }) {
  return (
    <footer className="kk-footer" role="contentinfo">
      <div className="kk-footer-inner">
        <div>
          <h4>Ketu Kakahala</h4>
          <p>
            A proudly Namibian multi-service enterprise delivering excellence in transport, construction, property development, catering, and cleaning since 2021.
          </p>
          <div className="kk-footer-social">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              {"\u{1F4AC}"}
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email us">
              {"\u2709\uFE0F"}
            </a>
            <a href={`tel:+${WHATSAPP_NUMBER}`} aria-label="Call us">
              {"\u{1F4DE}"}
            </a>
          </div>
        </div>
        <div>
          <h4>Services</h4>
          <ul className="kk-footer-links">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <a href="#services" onClick={(e) => { e.preventDefault(); onNav("services"); }}>{s.title}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul className="kk-footer-links">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); onNav(l.id); }}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="kk-footer-links">
            <li><a href={`tel:+${WHATSAPP_NUMBER}`}>{PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href="#contact" onClick={(e) => { e.preventDefault(); onNav("contact"); }}>Okahandja, Namibia</a></li>
          </ul>
        </div>
      </div>
      <div className="kk-footer-bottom">
        <span>&copy; 2026 Ketu Kakahala Trading Enterprises CC. Reg: CC/2021/02286</span>
        <span className="kk-footer-accent">Your trusted Namibian partner.</span>
      </div>
    </footer>
  );
}

// ─── Main App ───
export default function KetuKakahalaWebsite() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    document.title = "Ketu Kakahala Trading Enterprises | Multi-Service Solutions in Namibia";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "Ketu Kakahala Trading Enterprises CC - Namibia's trusted multi-service provider. Safari transfers, car rental, construction, property development, catering, and cleaning services based in Okahandja.");
    } else {
      const newMeta = document.createElement("meta");
      newMeta.name = "description";
      newMeta.content = "Ketu Kakahala Trading Enterprises CC - Namibia's trusted multi-service provider. Safari transfers, car rental, construction, property development, catering, and cleaning services based in Okahandja.";
      document.head.appendChild(newMeta);
    }
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    // Update URL hash without jump
    window.history.replaceState(null, "", `#${id}`);
  };

  // Handle initial hash on load
  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && NAV_LINKS.some((l) => l.id === hash)) {
      setActive(hash);
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, []);

  return (
    <div className="kk-root">
      <style>{css}</style>
      <a href="#main-content" className="kk-skip-link">Skip to main content</a>
      <header>
        <div className="kk-topbar" role="banner">
          <a href={`tel:+${WHATSAPP_NUMBER}`} aria-label={`Call ${PHONE_DISPLAY}`}>
            {"\u{1F4DE}"} {PHONE_DISPLAY}
          </a>
          {" \u00A0|\u00A0 "}
          <a href={`mailto:${EMAIL}`} aria-label={`Email ${EMAIL}`}>
            {"\u2709\uFE0F"} {EMAIL}
          </a>
          {" \u00A0|\u00A0 "}
          <span>{"\u{1F4CD}"} Okahandja, Namibia</span>
        </div>
        <Navbar active={active} onNav={scrollTo} />
      </header>
      <main id="main-content">
        <Hero onNav={scrollTo} />
        <Stats />
        <About />
        <ServicesSection />
        <Fleet />
        <Gallery />
        <Testimonials />
        <CtaBand onNav={scrollTo} />
        <Contact />
      </main>
      <Footer onNav={scrollTo} />
      <WhatsAppFab />
    </div>
  );
}
