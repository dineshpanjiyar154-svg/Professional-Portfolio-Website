// Vercel serverless function: delivers website enquiries through the site's own
// cPanel mailbox (SMTP), so the contact form doesn't depend on a third-party form service.
//
// Set these in Vercel → Project → Settings → Environment Variables:
//   SMTP_USER  the mailbox login, e.g. info@dineshpanjiyar.com.np
//   SMTP_PASS  that mailbox's password (from cPanel → Email Accounts)
// Optional:
//   SMTP_HOST  default r60.merodns.com (the cPanel server); mail.dineshpanjiyar.com.np also works
//   SMTP_PORT  default 465 (SSL)
//   MAIL_TO    default info@dineshpanjiyar.com.np
const nodemailer = require('nodemailer');

const clean = (v, max) => String(v == null ? '' : v).replace(/\r/g, '').trim().slice(0, max);
const oneLine = (v, max) => clean(v, max).replace(/\n/g, ' ');
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }
  let body = req.body || {};
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }

  // spam trap: real visitors never fill this hidden field
  if (body._honey) return res.status(200).json({ success: true });

  const name = oneLine(body.name, 120);
  const email = oneLine(body.email, 200);
  const business = oneLine(body.business, 200) || '-';
  const service = oneLine(body.service, 120);
  const message = clean(body.message, 5000) || '-';
  if (!name || !service || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Please fill in your name, a valid email and the service you need.' });
  }

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    return res.status(500).json({ success: false, code: 'not_configured', message: 'Mail is not configured yet.' });
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const transport = process.env.MAIL_TEST_JSON === '1'
    ? nodemailer.createTransport({ jsonTransport: true })
    : nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'r60.merodns.com',
        port, secure: port === 465,
        auth: { user: SMTP_USER, pass: SMTP_PASS },
        connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000,
      });

  const rows = [['Name', name], ['Email', email], ['Business / Website', business], ['Service', service], ['Message', message]];
  try {
    const info = await transport.sendMail({
      from: `"Digital Dinesh Website" <${SMTP_USER}>`,
      to: process.env.MAIL_TO || 'info@dineshpanjiyar.com.np',
      replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
      subject: `Website enquiry: ${service} (${name})`,
      text: rows.map(([k, v]) => `${k}: ${v}`).join('\n'),
      html: '<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif">' +
        rows.map(([k, v]) => `<tr><th align="left" style="background:#f5f5f6;border:1px solid #e5e5e8">${k}</th><td style="border:1px solid #e5e5e8;white-space:pre-wrap">${esc(v)}</td></tr>`).join('') +
        '</table>',
    });
    if (process.env.MAIL_TEST_JSON === '1') return res.status(200).json({ success: true, preview: JSON.parse(info.message) });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error('contact mail failed:', err && err.code, err && err.message);
    return res.status(502).json({ success: false, code: 'send_failed', message: 'Mail server error.' });
  }
};
