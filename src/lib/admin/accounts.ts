import "server-only";
import { SITE } from "@/config/site";
import { createLoginToken, isAllowedEmail } from "@/lib/admin/session";

export const cleanEmail = (v: string) => v.trim().toLowerCase();
export const validEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Le lien de connexion par e-mail n'existe que si Resend est configuré (RESEND_API_KEY + RESEND_FROM) et ADMIN_EMAILS défini. */
export const loginLinkAvailable = () =>
  Boolean(process.env.RESEND_API_KEY?.trim() && process.env.RESEND_FROM?.trim() && (process.env.ADMIN_EMAILS ?? "").trim());

/** Envoie le lien de connexion si l'adresse est autorisée. Aucune base de données : le jeton est signé. */
export async function sendLoginLink(email: string): Promise<void> {
  if (!loginLinkAvailable() || !isAllowedEmail(email)) return;
  const link = `${SITE.url}/admin/connexion?token=${createLoginToken(email)}`;
  const html = `<div style="font-family:Georgia,serif;max-width:480px;margin:auto;padding:24px;color:#12100e;line-height:1.6">
<h2 style="font-weight:normal;color:#3f2c20">Mariekey Expert — Administration</h2>
<p>Bonjour,</p>
<p>Cliquez sur le bouton pour vous connecter à l'administration. Ce lien est valable 15 minutes.</p>
<p style="margin:28px 0"><a href="${link}" style="background:#12100e;color:#fff;padding:14px 28px;border-radius:999px;text-decoration:none">Me connecter</a></p>
<p style="font-size:13px;color:#756e66">Si vous n'êtes pas à l'origine de cette demande, ignorez ce message.</p></div>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY!.trim()}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: process.env.RESEND_FROM!.trim(), to: email, subject: "Votre lien de connexion — administration Mariekey Expert", html }),
    });
    if (!res.ok) console.error("[admin] Resend a refusé l'envoi :", res.status, await res.text());
  } catch (e) {
    console.error("[admin] envoi du lien impossible :", e);
  }
}
