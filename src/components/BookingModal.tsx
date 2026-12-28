import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Calendar,
  Clock,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioContext';
import { db, doc, setDoc, collection } from '../lib/firebase';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BookingSummary {
  slot: string;
  name: string;
  email: string;
  company: string;
  topic: string;
  note: string;
  mailtoUrl: string;
  gmailUrl: string;
  whatsappUrl: string;
  fullMessageText: string;
  savedVia: string[];
}

const AVAILABLE_SLOTS = [
  'Monday, 12:00 PM EAT (Nairobi)',
  'Monday, 5:00 PM EAT (Nairobi)',
  'Wednesday, 12:00 PM EAT (Nairobi)',
  'Wednesday, 5:00 PM EAT (Nairobi)',
  'Friday, 12:00 PM EAT (Nairobi)',
  'Friday, 5:00 PM EAT (Nairobi)',
];

const TOPIC_OPTIONS = [
  'Growth or Digital Experience Designer role',
  'Web, landing page, or e-commerce project',
  'Email marketing & Klaviyo lifecycle flows',
  'Ad creative & campaign design collaboration',
  'General intro & portfolio conversation',
];

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const { data } = usePortfolioData();
  const targetEmail = data.about.email || data.contactFooter.email || 'uxagina@gmail.com';
  const whatsappNumber =
    data.about.whatsappNumber || data.contactFooter.whatsapp || '+254 702 364 758';
  const rawWhatsApp = whatsappNumber.replace(/[^0-9]/g, '') || '254702364758';

  const [selectedDay, setSelectedDay] = useState<string>(AVAILABLE_SLOTS[0]);
  const [customSlot, setCustomSlot] = useState<string>('');
  const [isCustomMode, setIsCustomMode] = useState<boolean>(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState(TOPIC_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorState, setErrorState] = useState<{
    message: string;
    mailtoUrl: string;
    gmailUrl: string;
    whatsappUrl: string;
  } | null>(null);
  const [bookingSummary, setBookingSummary] = useState<BookingSummary | null>(null);
  const [copiedBody, setCopiedBody] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  const activeSlot = isCustomMode && customSlot.trim() ? customSlot.trim() : selectedDay;

  const resetAndClose = () => {
    setErrorState(null);
    setBookingSummary(null);
    setCopiedBody(false);
    onClose();
  };

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail) return;
    if (isCustomMode && !customSlot.trim()) return;

    setIsSubmitting(true);
    setErrorState(null);

    const chosenTime = activeSlot;
    const emailSubject = `Intro Call Request — ${trimmedName} (${chosenTime})`;
    const emailBody = `Hi Mitchella,

I would like to schedule a short intro call.

Preferred time: ${chosenTime}
Name: ${trimmedName}
Email: ${trimmedEmail}
Company / Organization: ${company.trim() || 'Not specified'}
Topic: ${topic}
Notes: ${note.trim() || 'Looking forward to connecting.'}

Best regards,
${trimmedName}`;

    const mailtoUrl = `mailto:${encodeURIComponent(targetEmail)}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      targetEmail
    )}&su=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    const whatsappMsg = `Hi Mitchella, I'd like to schedule an intro call for ${chosenTime}. Name: ${trimmedName} (${trimmedEmail}). Topic: ${topic}.`;
    const whatsappUrl = `https://wa.me/${rawWhatsApp}?text=${encodeURIComponent(whatsappMsg)}`;

    const savedVia: string[] = [];

    try {
      const response = await fetch('/api/schedule-meeting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          selectedDay: chosenTime,
          company: company.trim(),
          topic,
          note: note.trim(),
          notificationEmail: targetEmail,
        }),
      });
      if (response.ok && response.headers.get('content-type')?.includes('application/json') && (await response.json()).success) {
        savedVia.push('server');
      }
    } catch {
      // Handled honestly below if neither destination succeeds
    }

    try {
      if (db) {
        const meetingRef = doc(collection(db, 'meetings'));
        await setDoc(meetingRef, {
          id: meetingRef.id,
          name: trimmedName,
          email: trimmedEmail,
          selectedDay: chosenTime,
          company: company.trim(),
          topic,
          note: note.trim(),
          targetEmail,
          status: 'pending',
          createdAt: new Date().toISOString(),
        });
        savedVia.push('database');
      }
    } catch {
      // Handled honestly below if neither destination succeeds
    }

    setIsSubmitting(false);

    if (savedVia.length === 0) {
      setErrorState({
        message:
          'I could not save this call request right now. Please send your preferred slot directly using email or WhatsApp below.',
        mailtoUrl,
        gmailUrl,
        whatsappUrl,
      });
      return;
    }

    setBookingSummary({
      slot: chosenTime,
      name: trimmedName,
      email: trimmedEmail,
      company: company.trim(),
      topic,
      note: note.trim(),
      mailtoUrl,
      gmailUrl,
      whatsappUrl,
      fullMessageText: emailBody,
      savedVia,
    });
  };

  const handleCopyMessage = async () => {
    if (!bookingSummary) return;
    try {
      await navigator.clipboard.writeText(bookingSummary.fullMessageText);
      setCopiedBody(true);
      setTimeout(() => setCopiedBody(false), 2500);
    } catch {
      setCopiedBody(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#101E16]/75 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#F7F3EC] text-[#182C20] border border-[#182C20]/15 rounded-3xl overflow-hidden shadow-2xl my-auto max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#182C20]/12 bg-[#EFEAE0] shrink-0">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A8335B] flex items-center gap-2 mb-1">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  15-minute intro call
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-serif text-2xl sm:text-[26px] leading-tight text-[#182C20]"
                >
                  Request a time to talk
                </h2>
                <p className="text-xs text-[#4C5C52] mt-1 font-mono">
                  Nairobi (EAT / UTC+3) · sent to {targetEmail}
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close intro call modal"
                className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center border border-[#182C20]/15 text-[#182C20] hover:bg-[#182C20] hover:text-[#F7F3EC] transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto">
              {bookingSummary ? (
                <div className="space-y-6">
                  <div className="pb-5 border-b border-[#182C20]/12">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#2F6A4A] mb-2">
                      Request saved
                    </p>
                    <h3 className="font-serif text-2xl text-[#182C20] mb-2">
                      Thanks, {bookingSummary.name}. Your request is recorded.
                    </h3>
                    <p className="text-sm text-[#4C5C52] leading-relaxed">
                      This form does not send an automatic calendar invite yet. For the fastest
                      confirmation, you can also send the prepared note directly via email or
                      WhatsApp below.
                    </p>
                  </div>

                  <dl className="divide-y divide-[#182C20]/10 text-sm">
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#4C5C52]">
                        Preferred time
                      </dt>
                      <dd className="text-right font-medium text-[#182C20]">
                        {bookingSummary.slot}
                      </dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#4C5C52]">
                        Topic
                      </dt>
                      <dd className="text-right text-[#182C20]">{bookingSummary.topic}</dd>
                    </div>
                    <div className="py-2.5 flex justify-between gap-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#4C5C52]">
                        Reply to
                      </dt>
                      <dd className="text-right text-[#182C20]">{bookingSummary.email}</dd>
                    </div>
                    {bookingSummary.company && (
                      <div className="py-2.5 flex justify-between gap-4">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#4C5C52]">
                          Organization
                        </dt>
                        <dd className="text-right text-[#182C20]">{bookingSummary.company}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="space-y-3 pt-1">
                    <a
                      href={bookingSummary.mailtoUrl}
                      className="w-full min-h-[46px] px-5 rounded-full bg-[#182C20] hover:bg-[#A8335B] text-[#F7F3EC] text-sm font-medium flex items-center justify-center gap-2 transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      Open email draft to {targetEmail}
                    </a>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a
                        href={bookingSummary.gmailUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-full border border-[#182C20]/20 hover:border-[#182C20] text-[#182C20] text-xs font-mono uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        Gmail Web
                      </a>
                      <a
                        href={bookingSummary.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[44px] px-4 rounded-full border border-[#182C20]/20 hover:border-[#182C20] text-[#182C20] text-xs font-mono uppercase tracking-[0.1em] flex items-center justify-center gap-2 transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="w-full min-h-[44px] px-4 rounded-full text-xs font-mono uppercase tracking-[0.1em] text-[#4C5C52] hover:text-[#182C20] border border-transparent hover:border-[#182C20]/15 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      {copiedBody ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#2F6A4A]" aria-hidden="true" />
                          <span>Invitation text copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy message text</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="pt-4 border-t border-[#182C20]/12 flex justify-end">
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="min-h-[44px] px-6 rounded-full border border-[#182C20]/20 text-xs font-mono uppercase tracking-[0.12em] text-[#182C20] hover:bg-[#EFEAE0] transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleConfirm} className="space-y-5">
                  {errorState && (
                    <div
                      role="alert"
                      className="p-4 rounded-2xl border border-[#A8335B]/35 bg-[#A8335B]/8 text-sm text-[#182C20] space-y-3"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle
                          className="w-4 h-4 text-[#A8335B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="leading-relaxed">{errorState.message}</p>
                      </div>
                      <div className="flex flex-wrap gap-3 pl-6">
                        <a
                          href={errorState.mailtoUrl}
                          className="text-xs font-mono uppercase tracking-[0.1em] text-[#A8335B] editorial-underline"
                        >
                          Email directly
                        </a>
                        <a
                          href={errorState.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono uppercase tracking-[0.1em] text-[#182C20] editorial-underline"
                        >
                          Open Gmail
                        </a>
                        <a
                          href={errorState.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono uppercase tracking-[0.1em] text-[#182C20] editorial-underline"
                        >
                          Message on WhatsApp
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Slot Selection */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <label className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4C5C52] flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#A8335B]" aria-hidden="true" />
                        Preferred time
                      </label>
                      <button
                        type="button"
                        onClick={() => setIsCustomMode((prev) => !prev)}
                        className="text-xs text-[#A8335B] hover:underline cursor-pointer min-h-[36px] px-1"
                      >
                        {isCustomMode ? 'Choose standard slot' : 'Suggest another time'}
                      </button>
                    </div>

                    {isCustomMode ? (
                      <input
                        type="text"
                        value={customSlot}
                        onChange={(e) => setCustomSlot(e.target.value)}
                        required
                        placeholder="e.g. Thursday at 3:00 PM EAT"
                        className="w-full min-h-[44px] px-4 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/25 text-sm text-[#182C20] placeholder:text-[#738077] focus:border-[#A8335B] focus:outline-none"
                      />
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {AVAILABLE_SLOTS.map((slot) => {
                          const selected = selectedDay === slot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setSelectedDay(slot)}
                              className={`min-h-[44px] px-3.5 py-2 rounded-2xl text-left text-xs border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                selected
                                  ? 'bg-[#182C20] text-[#F7F3EC] border-[#182C20]'
                                  : 'bg-[#EFEAE0]/60 text-[#182C20] border-[#182C20]/15 hover:border-[#182C20]/45'
                              }`}
                            >
                              <span>{slot.replace(' (Nairobi)', '')}</span>
                              {selected && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Topic */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-topic"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#4C5C52]"
                    >
                      What would you like to discuss?
                    </label>
                    <select
                      id="booking-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full min-h-[44px] px-4 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/25 text-sm text-[#182C20] focus:border-[#A8335B] focus:outline-none"
                    >
                      {TOPIC_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Contact Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#4C5C52]"
                      >
                        Your name *
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Mwangi"
                        className="w-full min-h-[44px] px-4 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/25 text-sm text-[#182C20] placeholder:text-[#738077] focus:border-[#A8335B] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="booking-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#4C5C52]"
                      >
                        Your email *
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full min-h-[44px] px-4 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/25 text-sm text-[#182C20] placeholder:text-[#738077] focus:border-[#A8335B] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-company"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#4C5C52]"
                    >
                      Company or organization (optional)
                    </label>
                    <input
                      id="booking-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Team or studio name"
                      className="w-full min-h-[44px] px-4 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/25 text-sm text-[#182C20] placeholder:text-[#738077] focus:border-[#A8335B] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="booking-note"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[#4C5C52]"
                    >
                      Short note (optional)
                    </label>
                    <textarea
                      id="booking-note"
                      rows={2}
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Share a quick link or context for the call."
                      className="w-full px-4 py-2.5 rounded-2xl bg-[#F7F3EC] border border-[#182C20]/25 text-sm text-[#182C20] placeholder:text-[#738077] focus:border-[#A8335B] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <p className="text-xs text-[#4C5C52]">
                      I reply by email to confirm your time.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[46px] px-6 rounded-full bg-[#182C20] hover:bg-[#A8335B] text-[#F7F3EC] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer shrink-0"
                    >
                      <span>{isSubmitting ? 'Saving request...' : 'Request this time'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
