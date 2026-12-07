/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const CONTACT_EMAIL = 'zacharyongeri121@gmail.com';

export interface LeadPayload {
  name: string;
  email: string;
  projectType?: string;
  message: string;
}

export const buildMailtoUrl = (lead: LeadPayload): string => {
  const topic = lead.projectType ? `${lead.projectType} | ` : '';
  const subject = `${topic}Inquiry from ${lead.name}`;
  const bodyLines = [
    lead.projectType ? `Project Track: ${lead.projectType}` : null,
    '',
    lead.message,
    '',
    `From: ${lead.name}`,
    `Reply to: ${lead.email}`,
  ].filter((line) => line !== null);

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${CONTACT_EMAIL}?${params.toString()}`;
};

export const sendLeadViaMailto = (lead: LeadPayload): boolean => {
  try {
    window.location.href = buildMailtoUrl(lead);
    return true;
  } catch {
    return false;
  }
};
