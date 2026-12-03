'use client';

import { useLocale } from '@/hooks/use-locale';
import { useIsMobileDevice } from '@/hooks/use-is-mobile-device';
import { getTranslations } from '@/lib/i18n';
import { MobileExtensionNotice } from '@/components/mobile-extension-notice';

// Versión para páginas de servidor: solo aparece en celulares y tablets.
export function ExtensionMobileNoticeAuto({ storeUrl }: { storeUrl: string }) {
  const { locale } = useLocale();
  const isMobile = useIsMobileDevice();
  if (!isMobile) return null;
  return (
    <div className="not-prose my-6">
      <MobileExtensionNotice t={getTranslations(locale)} storeUrl={storeUrl} />
    </div>
  );
}
