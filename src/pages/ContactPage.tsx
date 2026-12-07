/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { Check, Mail, Linkedin, Github, FileText, ArrowUpRight } from 'lucide-react';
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
      className="pt-28 md:pt-36 pb-24 px-6 md:px-10 w-full max-w-6xl mx-auto"
      id="contact"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-brand-accent font-medium">
              Direct Correspondence
            </p>
            <h1 className="font-editorial text-4xl sm:text-5xl font-normal tracking-[-0.03em] text-brand-dark leading-[1.08]">
              Start a conversation.
            </h1>
            <p className="text-sm sm:text-base text-brand-muted leading-relaxed max-w-xl">
              Book a strategy or creative call, or share your product link to request a custom 10 second spec concept. Submitting opens your email client preaddressed directly to Zachary, with no third party forms or trackers.
            </p>
          </div>

          {sent ? (
            <div className="rounded-2xl border border-brand-line bg-brand-surface p-8 space-y-4">
              <div className="h-11 w-11 rounded-full bg-brand-accent-soft text-brand-accent flex items-center justify-center">
                <Check size={20} />
              </div>
              <h2 className="font-editorial text-2xl text-brand-dark">Email draft opened</h2>
              <p className="text-sm text-brand-muted leading-relaxed">
                Thank you, <strong className="text-brand-dark">{name}</strong>. Send the prefilled email in your mail client to deliver your brief directly to {PROFILE.email}.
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
            <form onSubmit={handleSubmit} className="space-y-6 rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-8">
              <div className="space-y-2.5">
                <span className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                  Project Track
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
                          : 'bg-brand-bg text-brand-muted border-brand-line hover:border-brand-line-strong hover:text-brand-dark'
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
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-lg px-3.5 py-2.5 bg-brand-bg border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-lg px-3.5 py-2.5 bg-brand-bg border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block font-mono text-[10.5px] uppercase tracking-[0.1em] text-brand-muted">
                  Brief, Product URL, or Timeline
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the commercial campaign, explainer series, or AI system you want to build..."
                  className="w-full rounded-lg px-3.5 py-2.5 bg-brand-bg border border-brand-line focus:border-brand-accent focus:outline-none text-sm text-brand-dark resize-none"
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
          )}
        </div>

        {/* Direct Directory Column */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-brand-line bg-brand-surface p-6 md:p-8 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-brand-muted">
                Direct Channels
              </p>
              <h2 className="font-editorial text-2xl text-brand-dark">Reach Zachary directly</h2>
              <p className="text-xs text-brand-muted leading-relaxed">
                Based in {PROFILE.location}. Holding calendar overlap across European, United States, and Asia Pacific business hours.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between p-4 rounded-xl border border-brand-line hover:border-brand-line-strong bg-brand-bg/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-brand-accent" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-brand-muted block">Email</span>
                    <span className="text-sm font-medium text-brand-dark">{PROFILE.email}</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-brand-muted" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-brand-line hover:border-brand-line-strong bg-brand-bg/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Linkedin size={16} className="text-brand-accent" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-brand-muted block">LinkedIn</span>
                    <span className="text-sm font-medium text-brand-dark">Zachary Ongeri</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-brand-muted" />
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-brand-line hover:border-brand-line-strong bg-brand-bg/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github size={16} className="text-brand-accent" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-brand-muted block">GitHub</span>
                    <span className="text-sm font-medium text-brand-dark">github.com/zackseal89</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-brand-muted" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-4 rounded-xl border border-brand-line hover:border-brand-line-strong bg-brand-bg/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <FileText size={16} className="text-brand-craft" />
                  <div>
                    <span className="font-mono text-[10px] uppercase text-brand-muted block">Curriculum Vitae</span>
                    <span className="text-sm font-medium text-brand-dark">Download Resume (PDF)</span>
                  </div>
                </div>
                <ArrowUpRight size={14} className="text-brand-muted" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
