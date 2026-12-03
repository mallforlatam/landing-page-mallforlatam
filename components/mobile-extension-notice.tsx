'use client';

import { Laptop, Send, UserPlus } from 'lucide-react';
import { toast } from 'sonner';
import type { Translations } from '@/lib/i18n';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.mallforlatam.com';

// Se muestra en celulares y tablets en lugar del botón "Descargar extensión":
// la extensión solo se instala en Chrome de una laptop o PC.
export function MobileExtensionNotice({
  t,
  storeUrl,
  onGradient = false,
}: {
  t: Translations;
  storeUrl: string;
  onGradient?: boolean;
}) {
  const n = t.cta.mobileNotice;

  async function shareLink() {
    const shareData = { title: 'Mall for Latam', text: n.shareText, url: storeUrl };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
    } catch (e) {
      // El usuario cerró el menú de compartir: no hace falta hacer nada.
      if (e instanceof DOMException && e.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(`${n.shareText} ${storeUrl}`);
      toast.success(n.copied);
    } catch {
      toast.info(storeUrl);
    }
  }

  return (
    <div
      role="note"
      className={`mx-auto w-full max-w-md rounded-2xl border p-5 text-left shadow-sm ${
        onGradient ? 'border-white/30 bg-white' : 'border-brand-blue/20 bg-gradient-to-br from-brand-blue/5 to-brand-purple/5'
      }`}
    >
      <div className="flex items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-blue to-brand-purple text-white">
          <Laptop className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <p className="text-base font-bold text-gray-900">{n.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">{n.body}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        <button
          type="button"
          onClick={shareLink}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple px-5 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {n.share}
        </button>
        <a
          href={`${APP_URL}/register`}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-800 transition-colors hover:border-brand-blue/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
        >
          <UserPlus className="h-4 w-4" aria-hidden="true" />
          {n.createAccount}
        </a>
      </div>
    </div>
  );
}
