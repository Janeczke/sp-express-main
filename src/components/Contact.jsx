// src/components/ContactSection.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import '../styles/Contact.scss';

export default function ContactSection() {
  const [status, setStatus] = useState({ state: 'idle', msg: '' });
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: '',
    consent: false,
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const submitForm = async (e) => {
    e.preventDefault();
    if (!form.consent) return setStatus({ state: 'error', msg: 'Wymagana zgoda RODO.' });

    try {
      setStatus({ state: 'loading', msg: 'Wysyłanie...' });

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw Error();

      setStatus({ state: 'success', msg: 'Wiadomość wysłana!' });

      setForm({ name: '', email: '', company: '', phone: '', message: '', consent: false });
    } catch {
      setStatus({ state: 'error', msg: 'Coś poszło nie tak.' });
    }
  };

  return (
    <section id="contact" className="contact-section">
      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Header */}
        <div className="contact-header">
          <h2>
            Skontaktuj się z nami. <span>Odpiszemy szybko.</span>
          </h2>
          <p>
            Masz pytania dotyczące wolumenów, integracji, SLA lub oferty?
            <br /> Zostaw wiadomość, wrócimy z odpowiedzią tak szybko jak to możliwe.
          </p>
        </div>

        <form className="contact-form" onSubmit={submitForm}>
          <div className="two-col">
            <div className="field">
              <label>Imię i nazwisko *</label>
              <input name="name" value={form.name} onChange={onChange} required />
            </div>

            <div className="field">
              <label>E-mail *</label>
              <input name="email" type="email" value={form.email} onChange={onChange} required />
            </div>

            <div className="field">
              <label>Firma</label>
              <input name="company" value={form.company} onChange={onChange} />
            </div>

            <div className="field">
              <label>Telefon</label>
              <input name="phone" value={form.phone} onChange={onChange} />
            </div>
          </div>

          <div className="field">
            <label>Wiadomość *</label>
            <textarea name="message" value={form.message} onChange={onChange} required />
          </div>

          <label className="consent">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={onChange}
              required
            />
            Wyrażam zgodę na przetwarzanie danych osobowych w celu kontaktu zwrotnego (RODO).
          </label>

          <button className="contact-submit" disabled={status.state === 'loading'}>
            {status.state === 'loading' ? 'Wysyłanie...' : 'Wyślij wiadomość'}
          </button>

          {status.state === 'success' && <p className="form-status ok">{status.msg}</p>}
          {status.state === 'error' && <p className="form-status error">{status.msg}</p>}
        </form>
      </motion.div>
    </section>
  );
}
