import { useState } from 'react';
import { contactContent } from '../content';

export default function ContactSection() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: '',
    location: '',
    budget: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const apiBase = `${import.meta.env.VITE_API_URL || 'http://localhost:4000'}/api`;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus('submitting');
    setFeedback('');

    try {
      const response = await fetch(`${apiBase}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          project_type: formState.projectType,
          location: formState.location,
          budget: formState.budget,
          message: formState.message,
        }),
      });

      if (!response.ok) {
        throw new Error('Unable to send message at this time.');
      }

      setStatus('success');
      setFeedback('We received your note and will reply shortly.');
      setFormState({ name: '', email: '', projectType: '', location: '', budget: '', message: '' });
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="contact" className="contact home-section" data-portal-section>
      <div className="frame">
        <div className="portal-shell contact__portal" data-portal-panel>
          <div className="contact__head">
            <div>
              <span className="eyebrow" data-portal-text>
                {contactContent.eyebrow}
              </span>
              <h2 className="contact__title" data-portal-text>
                {contactContent.title}
              </h2>
            </div>

            <div className="contact__right">
              <div className="contact__location" data-portal-text>
                {contactContent.location}
              </div>
              <a className="contact__mail" href={`mailto:${contactContent.email}`} data-cursor="link" data-portal-text>
                {contactContent.email}
              </a>
              <div className="contact__links" data-portal-text>
                <a href={contactContent.socialHref} target="_blank" rel="noreferrer" data-cursor="link">
                  {contactContent.socialLabel}
                </a>
                <a href={contactContent.whatsapp} target="_blank" rel="noreferrer" data-cursor="link">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>

          <div className="contact__grid">
            <div className="contact__visual" data-portal-image aria-hidden="true">
              <img src={contactContent.image} alt="" />
              <div className="contact__badge">Project Inquiry</div>
            </div>

            <form className="contact-form fade-up" onSubmit={handleSubmit} data-portal-text>
              <div className="contact-form__grid">
                <label>
                  <span>Name</span>
                  <input
                    type="text"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    data-cursor="link"
                  />
                </label>

                <label>
                  <span>Email</span>
                  <input
                    type="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    data-cursor="link"
                  />
                </label>

                <label>
                  <span>Project Type</span>
                  <input
                    type="text"
                    name="projectType"
                    value={formState.projectType}
                    onChange={handleChange}
                    data-cursor="link"
                  />
                </label>

                <label>
                  <span>Location</span>
                  <input
                    type="text"
                    name="location"
                    value={formState.location}
                    onChange={handleChange}
                    data-cursor="link"
                  />
                </label>

                <label>
                  <span>Budget</span>
                  <input
                    type="text"
                    name="budget"
                    value={formState.budget}
                    onChange={handleChange}
                    data-cursor="link"
                  />
                </label>
              </div>

              <label className="contact-form__message">
                <span>Message</span>
                <textarea
                  name="message"
                  rows="5"
                  value={formState.message}
                  onChange={handleChange}
                  required
                  data-cursor="link"
                />
              </label>

              <div className="contact-form__footer">
                <button type="submit" className="button button--primary" disabled={status === 'submitting'} data-cursor="link">
                  {status === 'submitting' ? 'Sending...' : 'Send Request'}
                </button>
                <p className="contact-form__note">
                  {feedback || contactContent.description}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
