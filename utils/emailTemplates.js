const SITE_URL = process.env.SITE_URL || 'https://swipe2clean.vibhudixit.in';

function baseLayout({ title, bodyHtml, recipientEmail }) {
    const unsubscribeLink = `${SITE_URL}/unsubscribe?email=${encodeURIComponent(recipientEmail)}`;
    return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f3f6f8;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:24px auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 8px 24px rgba(15,108,149,0.12);">
    <tr>
      <td style="background:linear-gradient(135deg,#0F6C95,#0a4f6e);padding:28px 32px;text-align:center;">
        <h1 style="margin:0;color:#ffffff;font-size:24px;letter-spacing:0.3px;">Swipe2Clean</h1>
        <p style="margin:8px 0 0;color:#d7ecf5;font-size:14px;">स्वच्छता सर्वोपरि</p>
      </td>
    </tr>
    <tr>
      <td style="padding:32px;">
        ${bodyHtml}
      </td>
    </tr>
    <tr>
      <td style="background:#f8fafb;padding:18px 32px;text-align:center;border-top:1px solid #e8eef2;">
        <p style="margin:0;color:#8a97a3;font-size:12px;line-height:1.6;">
          You received this because you subscribed at
          <a href="${SITE_URL}" style="color:#0F6C95;text-decoration:none;">Swipe2Clean</a>.<br>
          <a href="${unsubscribeLink}" style="color:#8a97a3;">Unsubscribe</a>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function getWelcomeEmailHTML(recipientEmail) {
    const bodyHtml = `
      <h2 style="margin:0 0 12px;color:#0F6C95;font-size:22px;">Welcome aboard!</h2>
      <p style="margin:0 0 14px;color:#334155;line-height:1.7;font-size:15px;">
        Namaste 🙏<br>
        Thank you for subscribing to <strong>Swipe2Clean</strong> notifications.
        You’re now part of a cleaner, greener community movement.
      </p>
      <div style="background:#eef7fb;border-left:4px solid #0F6C95;padding:14px 16px;border-radius:8px;margin:18px 0;">
        <p style="margin:0;color:#0a4f6e;line-height:1.6;font-size:14px;">
          Every <strong>Sunday at 10:00 AM IST</strong>, we’ll remind you when the
          Nagar Nigam pickup truck is expected near your area.
        </p>
      </div>
      <p style="margin:0 0 14px;color:#334155;line-height:1.7;font-size:15px;">
        Keep your bins ready, segregate wet &amp; dry waste, and help us keep the city clean.
      </p>
      <p style="margin:22px 0 0;">
        <a href="${SITE_URL}" style="display:inline-block;background:#0F6C95;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;font-size:14px;">
          Visit Swipe2Clean
        </a>
      </p>
      <p style="margin:22px 0 0;color:#334155;line-height:1.6;">
        ~ Team <strong>Swipe2Clean</strong>
      </p>
    `;
    return baseLayout({
        title: 'Welcome to Swipe2Clean',
        bodyHtml,
        recipientEmail
    });
}

function getSundayPickupEmailHTML(recipientEmail) {
    const bodyHtml = `
      <h2 style="margin:0 0 12px;color:#2e7d32;font-size:22px;">Sunday Pickup Reminder</h2>
      <p style="margin:0 0 14px;color:#334155;line-height:1.7;font-size:15px;">
        Namaste 🙏<br>
        This is your weekly reminder from <strong>Swipe2Clean</strong>.
      </p>
      <div style="background:#fff7ed;border-left:4px solid #ea580c;padding:14px 16px;border-radius:8px;margin:18px 0;">
        <p style="margin:0;color:#9a3412;line-height:1.7;font-size:15px;">
          <strong>Pickup truck alert:</strong><br>
          The garbage pickup truck from your nearby <strong>Nagar Nigam</strong> is expected soon.
          Please place your waste bins outside in time for smooth collection.
        </p>
      </div>
      <p style="margin:0 0 10px;color:#334155;line-height:1.7;font-size:15px;">
        Quick tips for today:
      </p>
      <ul style="margin:0 0 18px;padding-left:18px;color:#475569;line-height:1.9;font-size:14px;">
        <li>Keep wet and dry waste segregated</li>
        <li>Avoid mixing e-waste with household trash</li>
        <li>Place bins outside before the truck arrives</li>
      </ul>
      <p style="margin:0;">
        <a href="${SITE_URL}/#Events" style="display:inline-block;background:#0F6C95;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px;font-weight:bold;font-size:14px;">
          See community events
        </a>
      </p>
      <p style="margin:22px 0 0;color:#334155;line-height:1.6;">
        Stay clean, stay green.<br>
        ~ Team <strong>Swipe2Clean</strong>
      </p>
    `;
    return baseLayout({
        title: 'Sunday Pickup Reminder',
        bodyHtml,
        recipientEmail
    });
}

module.exports = {
    getWelcomeEmailHTML,
    getSundayPickupEmailHTML,
    SITE_URL
};
