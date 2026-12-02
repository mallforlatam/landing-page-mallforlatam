import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';
import { ComplaintForm } from '@/components/complaint-form';
import { PROVIDER } from '@/lib/provider';

export const metadata: Metadata = {
  title: 'Libro de Reclamaciones — Mall for Latam',
  description: 'Libro de Reclamaciones virtual de Mall for Latam: registra tu reclamo o queja y recibe la constancia por correo.',
  alternates: { canonical: '/libro-de-reclamaciones' },
};

export default function LibroReclamacionesPage() {
  return (
    <LegalPage title="Libro de Reclamaciones" updatedAt="1 de diciembre de 2026">
      <p>
        Conforme al Código de Protección y Defensa del Consumidor (Ley N.° 29571), este establecimiento cuenta con un
        Libro de Reclamaciones virtual a tu disposición. Completa la hoja de reclamación y te enviaremos la constancia a
        tu correo.
      </p>

      <div className="rounded-2xl bg-gray-50 p-5 text-sm">
        <p className="mb-2 font-bold uppercase tracking-wide text-gray-900">Datos del proveedor</p>
        <ul className="!list-none !pl-0">
          <li><strong>Nombre comercial:</strong> {PROVIDER.tradeName}</li>
          <li><strong>Titular:</strong> {PROVIDER.legalName}</li>
          <li><strong>RUC:</strong> {PROVIDER.ruc}</li>
          <li><strong>Domicilio:</strong> {PROVIDER.address}</li>
          <li><strong>Correo:</strong> <a href={`mailto:${PROVIDER.email}`}>{PROVIDER.email}</a></li>
        </ul>
      </div>

      <ComplaintForm />

      <div className="text-xs text-gray-500">
        <p>
          El proveedor deberá dar respuesta al reclamo o queja en un plazo no mayor a quince (15) días hábiles
          improrrogables. La formulación del reclamo no impide acudir a otras vías de solución de controversias ni es
          requisito previo para interponer una denuncia ante el INDECOPI.
        </p>
      </div>
    </LegalPage>
  );
}
