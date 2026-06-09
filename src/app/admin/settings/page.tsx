import type { Metadata } from "next";
import { Settings, Mail, KeyRound, Bell } from "lucide-react";
import { requireAdmin, getAccessContext } from "@/lib/auth/rbac";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Settings",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  const admin = await requireAdmin();
  const ctx = getAccessContext(admin);

  const integrations = [
    { name: "Clerk", desc: "Authentication & user management", envKey: "CLERK_SECRET_KEY", active: ctx.hasClerk },
    { name: "OpenRouter", desc: "AI chat & proposals", envKey: "OPENROUTER_API_KEY", active: Boolean(process.env.OPENROUTER_API_KEY) },
    { name: "Resend", desc: "Transactional email", envKey: "RESEND_API_KEY", active: Boolean(process.env.RESEND_API_KEY) },
    { name: "Vercel Blob", desc: "File uploads & storage", envKey: "BLOB_READ_WRITE_TOKEN", active: Boolean(process.env.BLOB_READ_WRITE_TOKEN) },
    { name: "Twilio", desc: "SMS & WhatsApp notifications", envKey: "TWILIO_AUTH_TOKEN", active: Boolean(process.env.TWILIO_AUTH_TOKEN) },
    { name: "Supabase", desc: "Realtime updates", envKey: "NEXT_PUBLIC_SUPABASE_URL", active: Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          System configuration and integrations.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <KeyRound className="h-4 w-4 text-blue-400" /> Integrations
        </h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Active when the corresponding environment variable is set.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {integrations.map((i) => (
            <div
              key={i.name}
              className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3"
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  i.active ? "bg-emerald-500" : "bg-slate-700"
                }`}
              />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{i.name}</p>
                <p className="text-[10px] text-muted-foreground">{i.desc}</p>
                <p className="mt-0.5 font-mono text-[9px] text-slate-600">{i.envKey}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Settings className="h-4 w-4 text-blue-400" /> Access
        </h2>
        <dl className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Signed in as</dt>
            <dd className="text-foreground">{admin.name} &lt;{admin.email}&gt;</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Role</dt>
            <dd>
              <span className="rounded-full border border-blue-500/30 bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium text-blue-300">
                {admin.role}
              </span>
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Mode</dt>
            <dd>
              {ctx.isDev ? (
                <span className="rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-300">
                  DEV (Clerk not configured)
                </span>
              ) : (
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-300">
                  Production
                </span>
              )}
            </dd>
          </div>
        </dl>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5 text-xs text-muted-foreground">
        <p className="flex items-center gap-2 text-foreground">
          <Mail className="h-4 w-4" /> Email & notification preferences will be added in a later sprint.
        </p>
        <p className="mt-2 flex items-center gap-2">
          <Bell className="h-3.5 w-3.5" /> Webhook configuration: not yet available.
        </p>
      </div>
    </div>
  );
}
