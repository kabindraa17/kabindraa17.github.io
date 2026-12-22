// Contact: the copy-email button and the message form.
// The form posts to FormSubmit, which emails the message to CONTACT.email.
import { CONTACT } from '../data/site.js';
import { $ } from '../utils.js';
import { toast } from './toast.js';

const DRAFT_KEY = 'kk-contact-draft';
const TIMEOUT_MS = 30000;

function copyEmail() {
  const btn = $('copy');
  btn.addEventListener('click', async () => {
    const addr = $('email').textContent.trim();
    try {
      await navigator.clipboard.writeText(addr);
      btn.classList.add('done');
      setTimeout(() => btn.classList.remove('done'), 2000);
      toast('Email copied. Paste it into your mail app.');
    } catch {
      toast(`Copy was blocked here. The address is ${addr}`);
    }
  });
}

function messageForm() {
  const form = $('cform');
  const fields = { name: $('f-name'), email: $('f-email'), message: $('f-msg') };
  const send = $('send');
  const out = $('fstat');
  const val = k => fields[k].value.trim();

  // Keep an unsent draft in this browser so a reload doesn't lose it.
  try {
    const draft = JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
    Object.keys(fields).forEach(k => { if (draft[k]) fields[k].value = draft[k]; });
  } catch {}

  form.addEventListener('input', e => {
    e.target.closest('.field')?.classList.remove('bad');
    e.target.removeAttribute('aria-invalid');
    try {
      const draft = Object.fromEntries(Object.entries(fields).map(([k, el]) => [k, el.value]));
      localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {}
  });

  const fail = (el, msg) => {
    const field = el.closest('.field');
    field.classList.add('bad');
    field.querySelector('.err').textContent = msg;
    el.setAttribute('aria-invalid', 'true');
    return false;
  };

  const validate = () => {
    let ok = true;
    if (!val('name')) ok = fail(fields.name, 'Please add your name.');
    if (!val('email')) ok = fail(fields.email, 'Please add your email so I can reply.');
    else if (!fields.email.checkValidity()) ok = fail(fields.email, 'That email address doesn’t look right.');
    if (val('message').length < 10) ok = fail(fields.message, 'A few more words, please (10 characters or more).');
    return ok;
  };

  // A mailto link with the visitor's message already filled in.
  const mailto = () => {
    const subject = `Portfolio message from ${val('name') || 'a visitor'}`;
    const body = `${val('message')}\n\n${val('name')}\n${val('email')}`;
    return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const status = (kind, text, linkText) => {
    out.className = `fstat ${kind}`;
    out.textContent = text;
    if (linkText) {
      const a = document.createElement('a');
      a.href = mailto();
      a.textContent = linkText;
      out.append(' ', a, ` or write to ${CONTACT.email}.`);
    }
  };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    out.className = 'fstat';
    out.textContent = '';
    if (!validate()) {
      form.querySelector('[aria-invalid=true]')?.focus();
      return;
    }
    if ($('f-hp').value) return; // a bot filled the hidden field

    send.classList.add('busy');
    send.disabled = true;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);

    try {
      const res = await fetch(CONTACT.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: val('name'),
          email: val('email'),
          message: val('message'),
          _subject: `Portfolio message from ${val('name')}`,
          _template: 'table',
          _captcha: 'false'
        }),
        signal: ctrl.signal
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `HTTP ${res.status}`);

      const first = val('name').split(' ')[0];
      form.reset();
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      send.classList.add('sent');
      setTimeout(() => send.classList.remove('sent'), 2600);
      status('ok', `Thanks, ${first}. Your message is on its way, and I’ll reply by email.`);
      toast('Message sent');
    } catch (err) {
      if (err.name === 'AbortError') {
        // Slow replies from the mail service often still deliver, so don't call it a failure.
        status('no', 'Sending is taking longer than usual, so your message may still arrive. To be safe,', 'send it from your mail app');
      } else {
        status('no', 'The message couldn’t be sent from here.', 'Open it in your mail app instead');
      }
    } finally {
      clearTimeout(timer);
      send.classList.remove('busy');
      send.disabled = false;
    }
  });
}

export function initContact() {
  copyEmail();
  messageForm();
}
