import React, { useState } from 'react';
import { Send, Calendar, Copy, Check, ChevronDown, AlertCircle, CheckCircle2 } from 'lucide-react';
import { MITCHELLA_INFO } from '../data/portfolioData';
import { usePortfolioData } from '../context/PortfolioContext';
import { db, doc, setDoc, collection } from '../lib/firebase';

interface ContactSectionProps {
  onOpenBooking: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenBooking }) => {
  const { data } = usePortfolioData();
  const emailToUse = data?.about?.email || MITCHELLA_INFO.email;
  const phoneToUse = data?.about?.phone || MITCHELLA_INFO.phone;
  const whatsappToUse = data?.about?.whatsappNumber || MITCHELLA_INFO.whatsapp;
  const whatsappUrl = `https://wa.me/${whatsappToUse.replace(/[^0-9]/g, '')}`;
  const phoneUrl = `tel:${phoneToUse.replace(/[^0-9+]/g, '')}`;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: 'success' | 'error';
    message: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailToUse);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Fallback safely without failing silently
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes('@') || !trimmedMessage) {
      setSubmitState({
        type: 'error',
        message: 'Enter your name, email address and message.',
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitState(null);

    let serverSaved = false;
    let firestoreSaved = false;

    // 1. Submit to backend API route if available
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
      });
      if (response.ok && response.headers.get('content-type')?.includes('application/json') && (await response.json()).success) {
        serverSaved = true;
      }
    } catch {
      // Running in static environment or offline — rely on Firestore check below
    }

    // 2. Persist inquiry to Firestore
    try {
      if (db) {
        const inqRef = doc(collection(db, 'inquiries'));
        await setDoc(inqRef, {
          id: inqRef.id,
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
          targetEmail: emailToUse,
          createdAt: new Date().toISOString(),
        });
        firestoreSaved = true;
      }
    } catch {
      // Do not simulate success if neither backend nor Firestore accepted the record
    }

    setIsSubmitting(false);

    if (serverSaved || firestoreSaved) {
      setSubmitState({
        type: 'success',
        message: `Thanks, ${trimmedName}. I’ve received your message.`,
      });
      setFormData({ name: '', email: '', message: '' });
    } else {
      setSubmitState({
        type: 'error',
        message: `Your message didn’t go through. Please email me at ${emailToUse}.`,
      });
    }
  };

  return (
    <section id="contact" className="contact-panel">
      <div className="wrap section-space contact-grid">
        <div>
          <h2>Let’s talk.</h2>
          <p>I’m open to full-time roles and freelance projects.</p>
          <div className="direct-email">
            <a href={`mailto:${emailToUse}`}>{emailToUse}</a>
            <button type="button" onClick={handleCopyEmail} aria-label={copiedEmail ? 'Email copied' : 'Copy email'}>
              {copiedEmail ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>
          <div className="contact-links">
            <a href={phoneUrl}>Phone</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <div>
          <details>
            <summary>Send a message <ChevronDown size={18} aria-hidden="true" /></summary>
            <div className="space-y-5 pb-6">
              {submitState && (
                <div
                  role={submitState.type === 'error' ? 'alert' : 'status'}
                  className={`p-4 rounded-2xl border flex items-start gap-3 text-sm ${
                    submitState.type === 'success'
                      ? 'bg-[#E6F1EA] border-[#1E615B]/30 text-[#182C20]'
                      : 'bg-[#FCECEF] border-[#A8335B]/30 text-[#182C20]'
                  }`}
                >
                  {submitState.type === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#1E615B] mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-[#A8335B] mt-0.5 shrink-0" />
                  )}
                  <div className="space-y-1">
                    <p>{submitState.message}</p>
                    {submitState.type === 'error' && (
                      <a
                        href={`mailto:${emailToUse}?subject=${encodeURIComponent(
                          `Portfolio Inquiry from ${formData.name || 'Visitor'}`
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="inline-flex items-center gap-1 font-semibold text-[#A8335B] underline"
                      >
                        Open in email
                      </a>
                    )}
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-medium text-[#182C20]">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFFBF0] border border-[#182C20]/30 focus:border-[#182C20]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="block text-xs font-medium text-[#182C20]">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#FFFBF0] border border-[#182C20]/30 focus:border-[#182C20]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="block text-xs font-medium text-[#182C20]">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="What are you working on?"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFBF0] border border-[#182C20]/30 focus:border-[#182C20] resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#182C20] hover:bg-[#A8335B] disabled:opacity-60 text-[#F7F3EC] text-sm font-medium rounded-full transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                </button>
              </form>
            </div>
          </details>
          <button type="button" className="book-call" onClick={onOpenBooking}>
            Request a 15-minute call <Calendar size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
