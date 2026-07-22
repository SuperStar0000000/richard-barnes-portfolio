import { useState, type FormEvent } from 'react';
import { siteContent } from '../data/siteContent';

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const empty: FormState = { name: '', email: '', phone: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'fail'>('idle');
  const [sending, setSending] = useState(false);

  const update = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: false }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof FormState, boolean>> = {};
    if (!form.name.trim()) nextErrors.name = true;
    if (!form.email.trim() || !form.email.includes('@')) nextErrors.email = true;
    if (!form.phone.trim()) nextErrors.phone = true;
    if (!form.message.trim()) nextErrors.message = true;

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus('fail');
      return;
    }

    setSending(true);
    // Client-only success UI (no PHP backend in the React app).
    window.setTimeout(() => {
      setSending(false);
      setStatus('success');
      setForm(empty);
    }, 600);
  };

  return (
    <section id="section-contact" className="no-bg">
      <div className="container">
        <div className="row">
          <div className="col-md-12 text-center">
            <h5>
              <span className="id-color">{siteContent.contact.eyebrow}</span>
            </h5>
            <h2>{siteContent.contact.title}</h2>
          </div>

          <div className="col-md-8 col-md-offset-2 wow fadeInUp">
            <div className="row">
              <form
                name="contactForm"
                id="contact_form"
                className="s2"
                onSubmit={onSubmit}
                noValidate
              >
                <div className="col-md-6">
                  <div className="field-set">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className={`form-control${errors.name ? ' error_input' : ''}`}
                      placeholder="Your Name"
                      value={form.name}
                      onChange={(e) => update('name', e.target.value)}
                    />
                    <div className="line-fx" />
                  </div>

                  <div className="field-set">
                    <input
                      type="text"
                      name="email"
                      id="email"
                      className={`form-control${errors.email ? ' error_input' : ''}`}
                      placeholder="Your Email"
                      value={form.email}
                      onChange={(e) => update('email', e.target.value)}
                    />
                    <div className="line-fx" />
                  </div>

                  <div className="field-set">
                    <input
                      type="text"
                      name="phone"
                      id="phone"
                      className={`form-control${errors.phone ? ' error_input' : ''}`}
                      placeholder="Your Phone"
                      value={form.phone}
                      onChange={(e) => update('phone', e.target.value)}
                    />
                    <div className="line-fx" />
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="field-set">
                    <textarea
                      name="message"
                      id="message"
                      className={`form-control${errors.message ? ' error_input' : ''}`}
                      placeholder="Your Message"
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                    />
                    <div className="line-fx" />
                  </div>
                </div>

                <div className="spacer-single" />

                <div className="col-md-12 text-center">
                  {status !== 'success' && (
                    <div id="submit">
                      <input
                        type="submit"
                        id="send_message"
                        value={sending ? 'Sending...' : 'Submit Form'}
                        className="btn btn-custom color-2"
                        disabled={sending}
                      />
                    </div>
                  )}
                  <div
                    id="mail_success"
                    className="success"
                    style={{ display: status === 'success' ? 'block' : 'none' }}
                  >
                    Your message has been sent successfully.
                  </div>
                  <div
                    id="mail_fail"
                    className="error"
                    style={{ display: status === 'fail' ? 'block' : 'none' }}
                  >
                    Please fill in all fields with a valid email.
                  </div>
                </div>
              </form>
            </div>

            <div className="spacer-double" />

            <div className="row text-center wow fadeInUp">
              <div className="col-md-4">
                <div className="wm-1" />
                <i className="icon_mobile id-color size40 mb20" />
                <h6 className="id-color">Call Me</h6>
                <h4>
                  <a href={`tel:${siteContent.contact.phone.replace(/\s|-/g, '')}`}>
                    {siteContent.contact.phone}
                  </a>
                </h4>
              </div>

              <div className="col-md-4">
                <div className="wm-1" />
                <i className="icon_house_alt id-color size40 mb20" />
                <h6 className="id-color">Studio</h6>
                <h4 style={{ lineHeight: 1.45, fontSize: '16px' }}>
                  {siteContent.contact.addressLines.map((line) => (
                    <span key={line} style={{ display: 'block' }}>
                      {line}
                    </span>
                  ))}
                </h4>
              </div>

              <div className="col-md-4">
                <div className="wm-1" />
                <i className="icon_mail_alt id-color size40 mb20" />
                <h6 className="id-color">Email Me</h6>
                <h4>
                  <a href={`mailto:${siteContent.contact.email}`}>{siteContent.contact.email}</a>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
