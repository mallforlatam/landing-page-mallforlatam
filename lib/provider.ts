// Datos del proveedor para el Libro de Reclamaciones (confirmados por el
// equipo el 1 dic 2026). Mantener en sync con PROVIDER del dashboard
// (src/lib/complaints.ts), que los usa en la constancia por correo.
export const PROVIDER = {
  tradeName: 'Mall for Latam (M4L)',
  legalName: 'ALAYO CHAU SALOME MILAGROS',
  ruc: '10413034367',
  address: 'Calle 1 N.° 141, Urb. Los Precursores 4A, Santiago de Surco, Lima, Perú',
  email: 'contacto@mallforlatam.com',
} as const;
