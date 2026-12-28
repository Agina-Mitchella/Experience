import React, { useState } from 'react';
import { Send, Calendar, Copy, Check, ArrowUpRight, AlertCircle, CheckCircle2 } from 'lucide-react';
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
  const linkedinUrl = MITCHELLA_INFO.socials.linkedin;
  const githubUrl = MITCHELLA_INFO.socials.github;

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
        message: 'Please complete your name, a valid email address, and a brief message before sending.',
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
      if (response.ok) {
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
        message: `Thank you, ${trimmedName}. Your message has been recorded for Mitchella (${emailToUse}). For urgent inquiries, you can also email directly below.`,
      });
      setFormData({ name: '', email: '', message: '' });
    } else {
      setSubmitState({
        type: 'error',
        message: `We could not submit the form right now. Nothing was lost silently — please email Mitchella directly at ${emailToUse} or reach out on WhatsApp.`,
      });
    }
  };

  return (
    <section id="contact" className="bg-[#F7F3EC] text-[#182C20] py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#A8335B] tracking-wide">Contact</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182C20] tracking-[-0.015em]">
                Let's create something that makes an impact.
              </h2>
              <p className="text-sm sm:text-base text-[#46584D] leading-relaxed">
                I'm open to full-time opportunities, freelance collaborations and contract work across growth design, digital experiences and marketing.
              </p>
            </div>

            <div className="divide-y divide-[#182C20]/12 border-t border-b border-[#182C20]/12 text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#46584D]">Email</p>
                  <a
                    href={`mailto:${emailToUse}`}
                    className="font-medium text-[#182C20] hover:text-[#A8335B] transition-colors"
                  >
                    {emailToUse}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#46584D] hover:text-[#182C20] px-3 py-1.5 rounded-full border border-[#182C20]/15 cursor-pointer transition-colors"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-[#1E615B]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#46584D]">Phone</p>
                  <a href={phoneUrl} className="font-medium text-[#182C20] hover:text-[#A8335B] transition-colors font-mono text-xs sm:text-sm">
                    {phoneToUse}
                  </a>
                </div>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#46584D]">WhatsApp</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#182C20] hover:text-[#A8335B] transition-colors inline-flex items-center gap-1 font-mono text-xs sm:text-sm"
                  >
                    <span>{whatsappToUse}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="py-3.5">
                <p className="text-xs text-[#46584D] mb-1.5">Verified profiles</p>
                <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#182C20] hover:text-[#A8335B] editorial-underline"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#182C20] hover:text-[#A8335B] editorial-underline"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#182C20]/25 hover:border-[#182C20] hover:bg-[#182C20] hover:text-[#F7F3EC] text-[#182C20] text-sm font-medium rounded-full transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Schedule a 15-min intro chat</span>
              </button>
              <p className="text-xs text-[#46584D] mt-2">
                Nairobi timezone · EAT (UTC+3)
              </p>
            </div>
          </div>

          {/* Right Column: Honest, Accessible Contact Form */}
          <div className="lg:col-span-7 bg-[#EFEAE0] border border-[#182C20]/12 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="font-display text-2xl font-semibold text-[#182C20]">
                Send a note
              </h3>
              <p className="text-sm text-[#46584D]">
                Share a quick overview of the role, project, or collaboration you have in mind.
              </p>
            </div>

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
                      Open in email client instead
                      <ArrowUpRight className="w-3.5 h-3.5" />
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
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/20 text-[#182C20] text-sm placeholder:text-[#46584D]/60 focus:border-[#182C20] focus:outline-none"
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
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/20 text-[#182C20] text-sm placeholder:text-[#46584D]/60 focus:border-[#182C20] focus:outline-none"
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
                  placeholder="Tell me about the role, project scope, or timeline..."
                  className="w-full px-4 py-3 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/20 text-[#182C20] text-sm placeholder:text-[#46584D]/60 focus:border-[#182C20] focus:outline-none resize-y"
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
        </div>
      </div>
    </section>
  );
};
