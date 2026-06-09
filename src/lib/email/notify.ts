type NotifyArgs = {
  subject: string;
  body: string;
  to?: string;
};

export async function notifyOwner({ subject, body, to }: NotifyArgs): Promise<void> {
  const recipient = to ?? process.env.NOTIFICATION_EMAIL ?? "owner@expertmind.os";

  if (process.env.RESEND_API_KEY) {
    console.info("[notify] Resend key present, would email", {
      to: recipient,
      subject,
      preview: body.slice(0, 120),
    });
    return;
  }

  console.info("[notify]", { to: recipient, subject, body });
}
