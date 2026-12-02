'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useLocale } from '@/hooks/use-locale';
import { getTranslations, type Translations } from '@/lib/i18n';

// Pie de página común (home y páginas internas). Enlaza todas las páginas
// del sitio entre sí, para que los buscadores las encuentren desde
// cualquier página y no solo desde la home. En la home recibe `t` para
// seguir el idioma elegido en el selector; en las demás usa el guardado.
export function SiteFooter({ t }: { t?: Translations }) {
  const { locale } = useLocale();
  const tr = t ?? getTranslations(locale);
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <Image
              src="/logo-horizontal.png"
              alt="Mall for Latam"
              width={448}
              height={148}
              className="h-8 w-auto mb-4"
            />
            <p className="text-gray-400">
              {tr.footer.description}
            </p>
            <Link
              href="/libro-de-reclamaciones"
              className="mt-6 inline-flex rounded transition-opacity hover:opacity-85"
              aria-label="Libro de Reclamaciones"
            >
              <Image src="/libro-reclamaciones.svg" alt="Libro de Reclamaciones" width={128} height={80} />
            </Link>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">{tr.footer.product.title}</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/#como-funciona" className="hover:text-white">
                  {tr.footer.product.howItWorks}
                </Link>
              </li>
              <li>
                <Link href="/precios" className="hover:text-white">
                  {tr.footer.product.pricing}
                </Link>
              </li>
              <li>
                <Link href="/extension" className="hover:text-white">
                  {tr.footer.product.chromeExtension}
                </Link>
              </li>
              <li>
                <Link href="/app-movil" className="hover:text-white">
                  {tr.footer.product.mobileApp}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{tr.footer.support.title}</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/ayuda" className="hover:text-white">
                  {tr.footer.support.helpCenter}
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-white">
                  {tr.footer.support.contact}
                </Link>
              </li>
              <li>
                <Link href="/envios" className="hover:text-white">
                  {tr.footer.support.shipping}
                </Link>
              </li>
              <li>
                <Link href="/devoluciones" className="hover:text-white">
                  {tr.footer.support.returns}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">{tr.footer.company.title}</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/nosotros" className="hover:text-white">
                  {tr.footer.company.about}
                </Link>
              </li>
              <li>
                <Link href="/carreras" className="hover:text-white">
                  {tr.footer.company.careers}
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-white">
                  {tr.footer.company.privacy}
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-white">
                  {tr.footer.company.terms}
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-white">
                  {tr.footer.company.cookies}
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} {tr.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
