// import { useEffect, useRef, useState } from "react";
// import "../styles/Navbar.scss";
// import PersonIcon from '@mui/icons-material/Person';

// const LINKS = [
//   { id: "about", label: "O nas" },
//   { id: "services", label: "Usługi" },
//   { id: "sponsors", label: "Sponsorzy" },
//   { id: "spx", label: "Dlaczego SPX?" },
//   { id: "footer", label: "Kontakt" },
// ];

// export default function Navbar() {
//   const [active, setActive] = useState(null); // 👈 na Hero nic nie podświetlamy
//   const [open, setOpen] = useState(false);
//   const heroVisibleRef = useRef(false);

//   useEffect(() => {
//     const headerOffset =
//       parseInt(
//         getComputedStyle(document.documentElement).getPropertyValue(
//           "--header-offset"
//         )
//       ) || 0;

//     // obserwujemy sekcje z menu
//     const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
//     const sectionObserver = new IntersectionObserver(
//       (entries) => {
//         // Podświetlaj tylko jeśli Hero NIE jest widoczny
//         if (heroVisibleRef.current) return;

//         entries.forEach((e) => {
//           if (e.isIntersecting) {
//             setActive(e.target.id);
//           }
//         });
//       },
//       { rootMargin: `-${headerOffset}px 0px -60% 0px`, threshold: 0.1 }
//     );
//     sections.forEach((s) => sectionObserver.observe(s));

//     // osobny observer dla HERO
//     const heroEl = document.getElementById("hero");
//     let heroObserver;
//     if (heroEl) {
//       heroObserver = new IntersectionObserver(
//         ([entry]) => {
//           heroVisibleRef.current = entry.isIntersecting;
//           if (entry.isIntersecting) {
//             setActive(null); // 👈 wyczyść highlight na Hero
//           } else {
//             // po wyjściu z Hero wybór przejmie sectionObserver przy najbliższym przecięciu
//           }
//         },
//         { rootMargin: `-${headerOffset}px 0px -60% 0px`, threshold: 0.5 }
//       );
//       heroObserver.observe(heroEl);
//     }

//     return () => {
//       sectionObserver.disconnect();
//       heroObserver?.disconnect();
//     };
//   }, []);

//   const scrollTo = (id) => {
//     setOpen(false);
//     const el = document.getElementById(id);
//     if (!el) return;
//     el.scrollIntoView({ behavior: "smooth", block: "start" });
//     if (id === "hero") setActive(null); // klik w logo = brak highlightu
//   };

//   return (
//     <header className="navbar">
//       <div className="navbar__inner">
//         <div
//           className="navbar__left"
//           onClick={() => scrollTo("hero")}
//           role="button"
//           aria-label="Przejdź do góry"
//         >
//           <img
//             src="/navbar/SPX_RGB.png"
//             alt="Logo SPX"
//             className="navbar__logo-img"
//           />
//         </div>

//         <nav className={`navbar__center ${open ? "is-open" : ""}`}>
//           {LINKS.map((link) => (
//             <button
//               key={link.id}
//               className={`navbar__link ${active === link.id ? "is-active" : ""}`}
//               onClick={() => scrollTo(link.id)}
//             >
//               {link.label}
//             </button>
//           ))}
//         </nav>

//         <div className="navbar__right">
//           <a className="navbar__btn" href="https://sp.express/site/login">
//             <PersonIcon fontSize="large" />
//           </a>
//           <button
//             className="navbar__burger"
//             onClick={() => setOpen((v) => !v)}
//             aria-label="Menu"
//           >
//             <span />
//             <span />
//             <span />
//           </button>
//         </div>
//       </div>
//     </header>
//   );
// }
