import { useState } from "react";
import "../styles/Contact.scss";
import { useTranslation, Trans } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  const [status, setStatus] = useState({ state: "idle", msg: "" });
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
    consent: false,
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const BACKEND_ENDPOINT = "/api/contact";

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.consent) {
      setStatus({ state: "error", msg: t("contact.status.requiredConsent") });
      return;
    }

    try {
      setStatus({ state: "loading", msg: t("contact.status.sending") });

      const res = await fetch(BACKEND_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Network error");

      setStatus({ state: "success", msg: t("contact.status.ok") });
      setForm({
        name: "",
        email: "",
        company: "",
        phone: "",
        message: "",
        consent: false,
      });

    } catch (err) {
      setStatus({ state: "error", msg: t("contact.status.error") });
    }
  };

  const isDisabled =
    !form.name ||
    !form.email ||
    !/\S+@\S+\.\S+/.test(form.email) ||
    !form.message ||
    !form.consent ||
    status.state === "loading";

  return (
    <section className="contact contact--right" id="contact">
      <div className="contact__container">
        <header className="contact__header">
          <h1>{t("contact.title")}</h1>
          <p>{t("contact.lead")}</p>
        </header>

        <form className="contact__form" onSubmit={handleSubmit} noValidate>
          {/* Grid 2x2 */}
          <div className="contact__grid">
            <div className="field">
              <label htmlFor="name">{t("contact.fields.name")} *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder={t("contact.placeholders.name")}
                required
                value={form.name}
                onChange={onChange}
                autoComplete="name"
              />
            </div>

            <div className="field">
              <label htmlFor="email">{t("contact.fields.email")} *</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder={t("contact.placeholders.email")}
                required
                value={form.email}
                onChange={onChange}
                autoComplete="email"
              />
            </div>

            <div className="field">
              <label htmlFor="company">{t("contact.fields.company")}</label>
              <input
                id="company"
                name="company"
                type="text"
                placeholder={t("contact.placeholders.company")}
                value={form.company}
                onChange={onChange}
                autoComplete="organization"
              />
            </div>

            <div className="field">
              <label htmlFor="phone">{t("contact.fields.phone")}</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder={t("contact.placeholders.phone")}
                value={form.phone}
                onChange={onChange}
                autoComplete="tel"
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="message">{t("contact.fields.message")} *</label>
            <textarea
              id="message"
              name="message"
              rows={6}
              placeholder={t("contact.placeholders.message")}
              required
              value={form.message}
              onChange={onChange}
            />
          </div>

          <div className="contact__consent">
            <label className="checkbox">
              <input
                type="checkbox"
                name="consent"
                checked={form.consent}
                onChange={onChange}
                required
              />
              <span>
                <Trans i18nKey="contact.consent" />
              </span>
            </label>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="hp"
              aria-hidden="true"
            />
          </div>

          <div className="contact__actions">
            <button className="contact__submit" type="submit" disabled={isDisabled}>
              {status.state === "loading" ? t("contact.status.sending") : t("contact.buttons.send")}
            </button>

            {status.state === "success" && (
              <p className="contact__status contact__status--ok">{status.msg}</p>
            )}
            {status.state === "error" && (
              <p className="contact__status contact__status--err">{status.msg}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
