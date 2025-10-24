import { useEffect, useState, useRef } from "react";
import "../styles/PillNav.scss";
import PersonIcon from "@mui/icons-material/Person";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import LangSwitch from "./LangSwitch";
import { useTranslation } from "react-i18next";

export default function PillNav() {
  const { t } = useTranslation();

  const LINKS = [
    { id: "about",    label: t("nav.about") },
    { id: "spx",      label: t("nav.services") },
    { id: "sponsors", label: t("nav.sponsors") },
    { id: "services", label: t("nav.why") },
    { id: "contact",  label: t("nav.contact") },
    // { external: true, href: "https://sp-express.pl/palety", label:"Palety"},
    // { external: true, href: "https://sp-express.pl/litepack", label:"LitePack"},

  ];

  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef(null);

  useEffect(() => {
    const ids = ["hero", ...LINKS.map((l) => l.id)];
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id === "hero" ? null : e.target.id);
        });
      },
      { rootMargin: "0px 0px -60% 0px", threshold: 0.25 }
    );

    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (open) {
      document.documentElement.classList.add("is-nav-open");
      window.lenis?.stop?.();
      setTimeout(() => firstLinkRef.current?.focus(), 0);
    } else {
      document.documentElement.classList.remove("is-nav-open");
      window.lenis?.start?.();
    }
    const onEsc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) window.lenis.scrollTo(el, { offset: 0 });
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  const navigateTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    setOpen(false);
    window.lenis?.start?.();
    setTimeout(() => {
      if (window.lenis) window.lenis.scrollTo(el, { offset: 0 });
      else el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260);
  };

  return (
    <>
      <nav className="pillnav" role="navigation" aria-label="Główna nawigacja">
        <button
          className="pillnav__logo"
          onClick={() => scrollTo("hero")}
          aria-label="Przejdź do początku"
        >
          <img src="/navbar/SPX_RGB.png" alt="SPX" />
        </button>

        <div className="pillnav__links" role="tablist">
          {LINKS.map((link) =>
  link.external ? (
    <a
      key={link.href}
      className="pillnav__link"
      href={link.href}
      target="_self"
      rel="noopener noreferrer"
    >
      {link.label}
    </a>
  ) : (
    <button
      key={link.id}
      className={`pillnav__link ${active === link.id ? "is-active" : ""}`}
      onClick={() => scrollTo(link.id)}
      role="tab"
      aria-selected={active === link.id}
    >
      {link.label}
    </button>
  )
)}

        </div>

        <a
          className="pillnav__btn"
          href="https://sp.express/site/login"
          aria-label="Zaloguj się"
        >
          <PersonIcon fontSize="large" />
        </a>

        <LangSwitch className="pillnav__lang" />

        <button
          className="pillnav__hamburger"
          aria-label="Otwórz menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <MenuIcon />
        </button>
      </nav>

      <div
        className={`pillnav__backdrop ${open ? "is-open" : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />
      <aside className={`pillnav__drawer ${open ? "is-open" : ""}`} role="dialog" aria-modal="true">
        <div className="pillnav__drawer-head">
          <button
            className="pillnav__close"
            onClick={() => setOpen(false)}
            aria-label="Zamknij menu"
          >
            <CloseIcon />
          </button>
          <img src="/navbar/SPX_RGBW.png" alt="SPX" className="pillnav__drawer-logo" />
        </div>

        <nav className="pillnav__drawer-links" aria-label="Menu mobilne">
          {LINKS.map((link, i) =>
  link.external ? (
    <a
      key={link.href}
      href={link.href}
      className="pillnav__drawer-link"
      onClick={() => setOpen(false)}
    >
      {link.label}
    </a>
  ) : (
    <button
      key={link.id}
      ref={i === 0 ? firstLinkRef : null}
      className={`pillnav__drawer-link ${active === link.id ? "is-active" : ""}`}
      onClick={() => navigateTo(link.id)}
    >
      {link.label}
    </button>
  )
)}

          <a className="pillnav__drawer-login" href="https://sp.express/site/login">
  <PersonIcon /> {t("nav.login")}
</a>
        </nav>

        <div className="pillnav__drawer-lang">
          <LangSwitch />
        </div>
      </aside>
    </>
  );
}
