'use client';

import { useEffect, useState } from 'react';

// Celular o tablet (donde Chrome no admite extensiones). Se detecta el
// dispositivo, no el ancho de pantalla: una laptop con la ventana angosta
// sigue viendo el botón normal y un iPad sí ve el aviso.
export function detectMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const uaData = (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData;
  if (uaData?.mobile) return true;
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|Opera Mini|IEMobile/i.test(ua)) return true;
  // iPadOS se presenta como Mac: se distingue por la pantalla táctil.
  return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
}

export function useIsMobileDevice(): boolean {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    setMobile(detectMobileDevice());
  }, []);
  return mobile;
}
