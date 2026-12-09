/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data';
import { sendLeadViaMailto } from '../lib/contact';

const PROJECT_TYPES = [
  'Brand Commercial / Product Ad',
  'Explainer / Stick Figure Series',
  'Monthly Creative Retainer',
  'AI Systems & RAG Build',
  'Executive AI Advisory',
  'Other',
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState('Brand Commercial / Product Ad');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    sendLeadViaMailto({ name, email, projectType, message });
    setSent(true);
  };

  return (
    <section
      className="pt-28 md:pt-36 pb-24 px-6 md:px-10 w-full max-w-5xl mx-auto"
      id="contact"
    >
      <div className="pb-10 border-b border-brand-line mb-12">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
            Contact
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl md:text-[54px] font-normal tracking-[-0.03em] text-brand-dark leading-[1.05]">
            Start a <em className="italic">conversation</em>.
          </h1>
          <p className="text-sm text-brand-muted leading-relaxed">
            Book a call or send a product link for a 10 second spec concept. Opens directly in your email client with zero trackers.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Direct Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="rounded-2xl border border-brand-line bg-brand-surface p-8 space-y-4">
              <div className="h-10 w-10 rounded-full bg-brand-accent-soft text-brand-accent flex items-center justify-center">
                <Check size={18} />
              </div>
              <h2 className="font-editorial text-2xl text-brand-dark">Email draft opened</h2>
              <p className="text-sm text-brand-muted leading-relaxed">
                Send the prefilled email in your mail client to reach {PROFILE.email} directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="rounded-full border border-brand-line-strong px-5 py-2 text-xs font-medium text-brand-dark hover:bg-brand-subtle cursor-pointer"
              >
                Write another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2.5">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                  Topic
                </span>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`px-3.5 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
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
                  <label htmlFor="contact-name" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl px-3.5 py-2.5 bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl px-3.5 py-2.5 bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                  Brief or Product Link
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your brand, goal, or timeline..."
                  className="w-full rounded-xl px-3.5 py-2.5 bg-brand-surface border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-dark text-brand-bg hover:bg-brand-accent hover:text-white px-7 py-3 text-sm font-medium transition-colors cursor-pointer"
              >
                <span>Open Email Draft</span>
                <ArrowUpRight size={15} />
              </button>
            </form>
          )}
        </div>

        {/* Minimal Direct Lines */}
        <div className="lg:col-span-5 lg:pl-8 lg:border-l border-brand-line space-y-6">
          <div className="divide-y divide-brand-line border-t border-b border-brand-line">
            <a
              href={`mailto:${PROFILE.email}`}
              className="py-4 flex items-center justify-between text-sm hover:text-brand-accent transition-colors"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">Email</span>
              <span className="font-medium text-brand-dark inline-flex items-center gap-1">
                <span>{PROFILE.email}</span>
                <ArrowUpRight size={13} />
              </span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between text-sm hover:text-brand-accent transition-colors"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">LinkedIn</span>
              <span className="font-medium text-brand-dark inline-flex items-center gap-1">
                <span>Zachary Ongeri</span>
                <ArrowUpRight size={13} />
              </span>
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between text-sm hover:text-brand-accent transition-colors"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">GitHub</span>
              <span className="font-medium text-brand-dark inline-flex items-center gap-1">
                <span>@zackseal89</span>
                <ArrowUpRight size={13} />
              </span>
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between text-sm hover:text-brand-accent transition-colors"
            >
              <span className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">Resume</span>
              <span className="font-medium text-brand-dark inline-flex items-center gap-1">
                <span>Download PDF</span>
                <ArrowUpRight size={13} />
              </span>
            </a>
          </div>

          <p className="text-xs text-brand-muted leading-relaxed">
            {PROFILE.location}. Holding calendar overlap across European, United States, and Asia Pacific business hours.
          </p>
        </div>
      </div>
    </section>
  );
}
