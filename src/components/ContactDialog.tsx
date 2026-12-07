/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { X, Check, ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL, sendLeadViaMailto } from '../lib/contact';

interface ContactDialogProps {
  isOpen: boolean;
  defaultProjectType?: string;
  onClose: () => void;
}

const PROJECT_TYPES = [
  'Brand Commercial / Product Ad',
  'Explainer / Stick Figure Series',
  'Monthly Creative Retainer',
  'AI Systems & RAG Build',
  'Executive AI Advisory',
  'Other',
];

export default function ContactDialog({
  isOpen,
  defaultProjectType = 'Brand Commercial / Product Ad',
  onClose,
}: ContactDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(defaultProjectType);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setProjectType(defaultProjectType);
  }, [defaultProjectType]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setSubmitted(false);
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Light-dismiss fallback for browsers without native `closedby="any"`
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const sheet = dialog.querySelector('[data-contact-sheet]');
      if (!sheet) return false;
      const r = sheet.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    sendLeadViaMailto({ name, email, projectType, message });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="contact-dialog-title"
      onClose={onClose}
      className="fixed inset-0 w-full h-full"
    >
      <div className="min-h-full w-full flex justify-end">
        <div
          data-contact-sheet
          className="w-full max-w-xl min-h-screen bg-brand-bg border-l border-brand-line text-brand-dark flex flex-col p-6 md:p-10 shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-brand-line">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand-accent font-medium">
              Direct Inquiry
            </span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close inquiry dialog"
              className="h-9 w-9 rounded-full border border-brand-line hover:border-brand-line-strong text-brand-muted hover:text-brand-dark flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>

          {submitted ? (
            <div className="flex-1 flex flex-col justify-center items-start space-y-5 py-10">
              <div className="h-12 w-12 rounded-full bg-brand-accent-soft text-brand-accent flex items-center justify-center">
                <Check size={22} />
              </div>
              <h1 id="contact-dialog-title" className="font-editorial text-3xl text-brand-dark">
                Email draft opened
              </h1>
              <p className="text-sm text-brand-muted leading-relaxed">
                Thank you, <strong className="text-brand-dark">{name}</strong>. Your email client has opened with your brief addressed directly to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-accent underline">
                  {CONTACT_EMAIL}
                </a>
                . Hit send there. No intermediary database, just one person reading your note.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-6 py-2.5 text-xs font-medium transition-colors cursor-pointer"
              >
                Return to portfolio
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between pt-8 space-y-8">
              <div className="space-y-6">
                <div className="space-y-2">
                  <h1 id="contact-dialog-title" className="font-editorial text-3xl md:text-4xl font-normal tracking-[-0.02em] text-brand-dark">
                    Start a conversation
                  </h1>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    Book a strategy or creative call, or request a custom 10 second spec concept for your product or story.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <span className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                      What are we working on?
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setProjectType(type)}
                          className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                            projectType === type
                              ? 'bg-brand-dark text-brand-bg border-brand-dark font-medium'
                              : 'bg-brand-surface text-brand-muted border-brand-line hover:border-brand-line-strong hover:text-brand-dark'
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="dialog-name" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                        Your Name
                      </label>
                      <input
                        id="dialog-name"
                        type="text"
                        required
                        autoFocus
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-lg px-3.5 py-2.5 bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="dialog-email" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                        Work Email
                      </label>
                      <input
                        id="dialog-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-lg px-3.5 py-2.5 bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="dialog-message" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                      Brief, Product URL, or Goal
                    </label>
                    <textarea
                      id="dialog-message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your brand, product URL, timeline, or operational goal..."
                      className="w-full rounded-lg px-3.5 py-2.5 bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white py-3.5 text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Open Email Draft</span>
                    <ArrowUpRight size={15} />
                  </button>
                </form>
              </div>

              <div className="pt-6 border-t border-brand-line flex items-center justify-between text-xs text-brand-muted">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-1.5 hover:text-brand-dark transition-colors"
                >
                  <Mail size={13} />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <span className="font-mono text-[10.5px]">Nairobi · UTC+3</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
