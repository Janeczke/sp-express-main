import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// JSON-y tłumaczeń
import pl from "./locales/pl.json";
import en from "./locales/en.json";
import de from "./locales/de.json";

// startowy język z localStorage (z bezpiecznym fallbackiem)
let startLng = "pl";
try {
  const saved = localStorage.getItem("lang");
  if (saved) startLng = saved;
} catch { /* ignore */ }

i18n
  .use(initReactI18next)
  .init({
    resources: {
      pl: { translation: pl },
      en: { translation: en },
      de: { translation: de },
    },
    lng: startLng,
    fallbackLng: "en",
    interpolation: { escapeValue: false },
    initImmediate: false, // mniej „migotania” na starcie
  });

// aktualizuj <html lang="…"> przy zmianie
i18n.on("languageChanged", (lng) => {
  try {
    document.documentElement.setAttribute("lang", lng);
    localStorage.setItem("lang", lng);
  } catch { /* ignore */ }
});

export default i18n;
