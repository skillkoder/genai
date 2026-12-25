import { siteConfig } from '../data/siteConfig';

const STORAGE_KEY = 'skillkoder_leads';

export async function submitLead(payload) {
  const format = payload.format || payload.mode || 'Online';
  const source = payload.formSource || payload.source || 'Demo pop-up';
  const page = typeof window !== 'undefined' ? window.location.pathname : '';

  const appsScriptPayload = {
    name: String(payload.name || '').trim(),
    email: String(payload.email || '').trim(),
    contact: String(payload.phone || payload.contact || '').trim(),
    course: String(payload.course || '').trim(),
    message:
      String(payload.message || '').trim() ||
      `Free demo request | Preferred format: ${format}`,
    source,
    page,
  };

  // Persist locally as a backup log
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    existing.unshift({ ...appsScriptPayload, submittedAt: new Date().toISOString() });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage errors in restricted browsers
  }

  if (siteConfig.leadWebhookUrl) {
    // Use text/plain to avoid CORS OPTIONS preflight (Apps Script doPost still reads e.postData.contents as JSON)
    const response = await fetch(siteConfig.leadWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(appsScriptPayload),
      redirect: 'follow',
    });

    if (!response.ok) {
      throw new Error('Could not reach the demo booking server. Please WhatsApp +91 99515 99922.');
    }

    const rawText = await response.text();
    if (rawText) {
      try {
        const result = JSON.parse(rawText);
        if (result.status === 'error') {
          throw new Error(result.message || 'Submission failed. Please try WhatsApp instead.');
        }
      } catch (err) {
        if (err instanceof SyntaxError) {
          // Non-JSON response after redirect — treat HTTP 200 cautiously as accepted
          return appsScriptPayload;
        }
        throw err;
      }
    }
  } else {
    await new Promise((resolve) => setTimeout(resolve, 450));
  }

  return appsScriptPayload;
}

export function getSavedLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}
