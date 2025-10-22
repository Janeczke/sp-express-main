import { useEffect, useState } from "react";
import i18n from "../i18n";

export default function LanguagePrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem("langPromptDismissed");
    if (dismissed === "1") return;

    const browser = (navigator.language || "pl").split("-")[0].toLowerCase();
    const current = (i18n.language || "pl").split("-")[0].toLowerCase();

    if (browser === "en" && current !== "en") {
      setShow(true);
    }
  }, []);

  if (!show) return null;

  const choose = (lng) => {
    localStorage.setItem("lang", lng);
    i18n.changeLanguage(lng);
    localStorage.setItem("langPromptDismissed", "1");
    setShow(false);
  };

  const dismiss = () => {
    localStorage.setItem("langPromptDismissed", "1");
    setShow(false);
  };

  return (
    <div className="langprompt" role="dialog" aria-live="polite">
      <span>Prefer English?</span>
      <div className="langprompt__actions">
        <button className="langprompt__btn" onClick={() => choose("en")}>Switch to EN</button>
        <button className="langprompt__btn langprompt__btn--ghost" onClick={dismiss}>No, thanks</button>
      </div>
    </div>
  );
}
