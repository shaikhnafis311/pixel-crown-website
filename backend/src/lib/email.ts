import "server-only";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

// Emails the administrator through Resend. Never throws: a mail failure must not lose the saved record.
export async function notifyAdmin(subject: string, fields: Record<string, string>): Promise<void> {
  const { RESEND_API_KEY, ADMIN_NOTIFY_EMAIL, EMAIL_FROM } = process.env;
  if (!RESEND_API_KEY || !ADMIN_NOTIFY_EMAIL || !EMAIL_FROM) { console.warn("Email not configured; skipping notification"); return; }
  const rows = Object.entries(fields)
    .map(([k, v]) => `<tr><td style="padding:4px 12px;color:#666">${esc(k)}</td><td style="padding:4px 12px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [ADMIN_NOTIFY_EMAIL],
        subject: subject.replace(/[\r\n]+/g, " ").slice(0, 200),
        html: `<table>${rows}</table>`,
      }),
    });
    if (!res.ok) console.error("Resend error", res.status, await res.text());
  } catch (e) { console.error("Resend failed", e); }
}
