export async function sendResendEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL || 'GLORIVEST <noreply@glorivest.shop>';

  if (!apiKey) {
    console.warn('RESEND_API_KEY missing — email skipped:', subject);
    return { ok: false, error: 'RESEND_API_KEY not set' };
  }

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ from, to: [to], subject, html }),
  });

  const data = await res.json();
  if (!res.ok) {
    console.error('Resend error:', data);
    return { ok: false, error: data.message || 'Resend send failed' };
  }
  return { ok: true, id: data.id };
}

function shell({
  banner,
  bannerBg = '#d8ff00',
  bannerColor = '#000000',
  body,
}: {
  banner: string;
  bannerBg?: string;
  bannerColor?: string;
  body: string;
}) {
  return `
  <div style="background:#0c0c0c;padding:40px 16px;font-family:'Courier New',monospace;color:#f4f4f0;">
    <div style="max-width:540px;margin:0 auto;border:1px solid #2a2a2a;background:#111111;">
      <div style="background:${bannerBg};color:${bannerColor};padding:10px 24px;font-size:10px;font-weight:bold;letter-spacing:0.2em;text-transform:uppercase;">
        ${banner}
      </div>
      <div style="padding:36px 28px;">
        <p style="font-size:28px;font-weight:900;letter-spacing:0.06em;margin:0 0 6px;text-transform:uppercase;font-family:Arial,sans-serif;">
          GLORIVEST<span style="color:#d8ff00;">.</span>
        </p>
        <p style="font-size:10px;letter-spacing:0.18em;color:#8c8c88;text-transform:uppercase;margin:0 0 28px;">
          Wear your version. No default.
        </p>
        ${body}
      </div>
      <div style="border-top:1px solid #2a2a2a;padding:16px 28px;font-size:10px;letter-spacing:0.14em;color:#666;text-transform:uppercase;">
        GLORIVEST · ABUJA / WORLDWIDE · NOREPLY@GLORIVEST.SHOP
      </div>
    </div>
  </div>`;
}

export function welcomeEmailHtml(name: string) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://glorivest.shop';
  return shell({
    banner: 'GLORIVEST ID // ACCESS GRANTED',
    body: `
      <h1 style="font-family:Arial,sans-serif;font-size:26px;font-weight:800;text-transform:uppercase;margin:0 0 14px;">
        Welcome, ${name}.
      </h1>
      <p style="font-family:Arial,sans-serif;font-size:14px;line-height:1.65;color:#c8c8c2;margin:0 0 28px;">
        You're officially in. Your account is now linked for early access to ALT SKIN drops, archive restocks, and live dispatch updates.
      </p>
      <a href="${siteUrl}/products" style="display:inline-block;background:#d8ff00;color:#000000;text-decoration:none;font-size:11px;font-weight:bold;letter-spacing:0.16em;text-transform:uppercase;padding:15px 28px;">
        Explore The Drop →
      </a>
    `,
  });
}

export function orderConfirmationHtml({
  orderNumber,
  customerName,
  totalNaira,
  items,
}: {
  orderNumber: string;
  customerName: string;
  totalNaira: number;
  items: { name: string; size: string; qty: number; unitPrice: number }[];
}) {
  const rows = items
    .map(
      (i) =>
        `<tr>
          <td style="padding:12px 0;border-bottom:1px solid #2a2a2a;font-size:12px;color:#e8e8e2;text-transform:uppercase;">${i.qty}× ${i.name} <span style="color:#8c8c88;">(${i.size})</span></td>
          <td style="padding:12px 0;border-bottom:1px solid #2a2a2a;font-size:12px;text-align:right;color:#d8ff00;">₦${(i.unitPrice * i.qty).toLocaleString('en-NG')}</td>
        </tr>`
    )
    .join('');

  return shell({
    banner: 'DISPATCH LOGGED // PAYMENT CONFIRMED',
    bannerBg: '#ff4d2e',
    bannerColor: '#ffffff',
    body: `
      <h1 style="font-family:Arial,sans-serif;font-size:24px;font-weight:800;text-transform:uppercase;margin:0 0 6px;">
        Order Locked In, ${customerName}.
      </h1>
      <p style="font-size:11px;color:#8c8c88;margin:0 0 24px;letter-spacing:0.12em;">
        REF: ${orderNumber}
      </p>
      <table style="width:100%;border-collapse:collapse;margin-bottom:20px;">${rows}</table>
      <div style="border:1px solid #2a2a2a;background:#1a1a1a;padding:14px 16px;margin-bottom:24px;display:flex;justify-content:space-between;">
        <span style="font-size:11px;letter-spacing:0.14em;color:#8c8c88;text-transform:uppercase;">TOTAL PAID</span>
        <span style="font-size:14px;font-weight:bold;color:#d8ff00;">₦${totalNaira.toLocaleString('en-NG')}</span>
      </div>
      <p style="font-family:Arial,sans-serif;font-size:13px;line-height:1.65;color:#a0a09a;margin:0;">
        Our studio is preparing your package. You'll receive another update as soon as it's dispatched.
      </p>
    `,
  });
}
