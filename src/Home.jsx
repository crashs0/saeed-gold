import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Diamond,
  ExternalLink,
  Gem,
  Globe,
  Mail,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import { copy } from "./copy.js";
import { images, works } from "./galleryData.js";
import RequestForm from "./RequestForm.jsx";
import { email, instagram, tiktok, whatsapp } from "./site.js";

const categories = ["ring", "necklace", "bracelet"];

export default function Home({ page, inspiration }) {
  const { arabic, language, galleryUrl } = page;
  const text = copy[language];
  const galleryLabel = arabic ? "معرض الصور" : "Gallery";
  const [menuOpen, setMenuOpen] = useState(false);
  const reference = works.find((item) => item.slug === inspiration);
  const [piece, setPiece] = useState(reference?.type ?? "");
  const nav = [
    [galleryUrl, galleryLabel],
    ["#custom-request", text.navShop],
    ["#about", text.navStory],
    ["#contact", text.navContact],
  ];
  const steps = arabic
    ? [
        "أرسل فكرتك",
        "نراجع المواصفات ونقدّم عرض السعر",
        "يبدأ التنفيذ بعد موافقتك",
      ]
    : [
        "Send your idea",
        "Review the specifications and quote",
        "Production begins after approval",
      ];

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) document.getElementById(hash)?.scrollIntoView();
  }, []);

  function choosePiece(type) {
    setPiece(type);
    document
      .getElementById("custom-request")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className={arabic ? "app rtl" : "app ltr"}>
      <header className="header">
        <a
          href="#top"
          className="brand"
          aria-label={arabic ? "سعيد جولد، الرئيسية" : "Saeed Gold home"}
        >
          <img className="logo-img" src="/logo-s.svg" alt="Saeed Gold" />
        </a>
        <nav
          className="desktop-nav"
          aria-label={arabic ? "التنقل" : "Navigation"}
        >
          {nav.map(([href, label]) => (
            <a href={href} key={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a
            className="lang-btn"
            href={page.alternate}
            lang={arabic ? "en" : "ar"}
            aria-label={arabic ? "English" : "العربية"}
          >
            <Globe size={16} /> <span>{arabic ? "EN" : "عربي"}</span>
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? text.menuClose : text.menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav
            className="mobile-menu"
            aria-label={arabic ? "قائمة الجوال" : "Mobile navigation"}
          >
            {nav.map(([href, label]) => (
              <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a href={page.alternate} lang={arabic ? "en" : "ar"}>
              {arabic ? "English" : "العربية"}
            </a>
          </nav>
        )}
      </header>
      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <h1>{text.heroTitle}</h1>
            <p>{text.heroText}</p>
            <div className="hero-actions">
              <a className="btn btn-dark" href="#custom-request">
                {text.start} <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href={galleryUrl}>
                {arabic ? "استعرض التصاميم" : "Explore designs"}{" "}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <a
              className="hero-img-btn"
              href={galleryUrl}
              aria-label={galleryLabel}
            >
              <img
                {...images.hero}
                sizes="(max-width: 700px) 92vw, 50vw"
                fetchPriority="high"
                alt={arabic ? "تعليقة من سعيد جولد" : "Saeed Gold pendant"}
              />
            </a>
          </div>
        </section>
        <section className="intro section-wrap" id="about">
          <div className="intro-image">
            <img
              {...images.about}
              sizes="(max-width: 700px) 92vw, 50vw"
              loading="lazy"
              alt={arabic ? "من أعمال سعيد جولد" : "Saeed Gold craftsmanship"}
            />
          </div>
          <div className="intro-copy">
            <span className="eyebrow">{text.sectionEyebrow}</span>
            <h2>{text.sectionTitle}</h2>
            <p>{text.sectionText}</p>
            <div className="signature">
              <span>SAEED GOLD</span>
              <i />
            </div>
          </div>
        </section>
        <section className="categories section-wrap" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">THE CUSTOM COLLECTION</span>
              <h2>{text.categoriesTitle}</h2>
            </div>
            <p>{text.categoriesText}</p>
          </div>
          <div className="category-grid">
            {categories.map((type, index) => (
              <button
                type="button"
                key={type}
                className={`category-card${piece === type ? " selected" : ""}`}
                onClick={() => choosePiece(type)}
              >
                <div className="category-photo">
                  <img
                    {...images[type]}
                    sizes="(max-width: 700px) 92vw, 30vw"
                    loading="lazy"
                    alt=""
                  />
                  <span className="category-number" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="category-arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </div>
                <div className="category-label">
                  <span>{text[type]}</span>
                  <span aria-hidden="true">+</span>
                </div>
              </button>
            ))}
            <button
              type="button"
              className={`other-category${piece === "other" ? " selected" : ""}`}
              onClick={() => choosePiece("other")}
            >
              <Gem size={25} />
              <span>{text.other}</span>
              <small>MAKE IT YOURS</small>
            </button>
          </div>
        </section>
        <section className="statement">
          <div className="statement-mark">
            <Diamond size={28} />
          </div>
          <span className="eyebrow">{text.aboutEyebrow}</span>
          <h2>{text.aboutTitle}</h2>
          <p>{text.aboutText}</p>
        </section>
        <section className="request section-wrap" id="custom-request">
          <div className="request-heading">
            <span className="eyebrow">{text.formEyebrow}</span>
            <h2>{text.formTitle}</h2>
            <p>{text.formText}</p>
            <ol className="request-steps">
              {steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <div className="request-aside">
              <Gem size={18} /> <span>PERSONAL DESIGN SERVICE</span>
            </div>
          </div>
          <RequestForm
            arabic={arabic}
            text={text}
            piece={piece}
            setPiece={setPiece}
            initialReference={reference?.[language]}
          />
        </section>
        <section className="closing">
          <span className="eyebrow">SAEED GOLD — CUSTOM MADE</span>
          <h2>{text.ctaTitle}</h2>
          <p>{text.ctaText}</p>
          <a className="btn btn-light" href="#custom-request">
            {text.ctaButton} <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <footer id="contact" className="footer">
        <div className="footer-top">
          <div>
            <a className="brand footer-brand" href="#top">
              SAEED GOLD<span>.</span>
            </a>
            <p>{text.footerLine}</p>
          </div>
          <div className="footer-links">
            <a href="#custom-request">{text.navShop}</a>
            <a href="#about">{text.navStory}</a>
            <a href={instagram} target="_blank" rel="noreferrer">
              Instagram <ExternalLink size={13} />
            </a>
            <a href={tiktok} target="_blank" rel="noreferrer">
              TikTok <ExternalLink size={13} />
            </a>
          </div>
          <div className="footer-contact">
            <span>GET IN TOUCH</span>
            <a href={whatsapp} target="_blank" rel="noreferrer">
              <MessageCircle size={15} /> WhatsApp
            </a>
            <a href={`mailto:${email}`}>
              <Mail size={15} /> {email}
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} SAEED GOLD. {text.footerRights}.
          </span>
          <span>MADE WITH INTENTION.</span>
        </div>
      </footer>
      <a
        className="whatsapp-float"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
      >
        <MessageCircle size={23} />
      </a>
    </div>
  );
}
