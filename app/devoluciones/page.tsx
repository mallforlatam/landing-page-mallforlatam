import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';

export const metadata: Metadata = {
  alternates: { canonical: '/devoluciones' },
  title: 'Devoluciones — Mall for Latam',
  description: 'Política de cancelaciones y devoluciones de Mall for Latam.',
};

export default function ReturnsPage() {
  return (
    <LegalPage title="Devoluciones" updatedAt="1 de diciembre de 2026">
      <p>
        Mall for Latam actúa como intermediario de compra: compramos tu
        producto en la tienda de origen y lo enviamos hasta tu ciudad. Por
        eso, las devoluciones dependen en gran parte de la política de la
        tienda donde se compró el producto.
      </p>

      <h2>Antes de comprar el producto</h2>
      <p>
        Si tu pedido todavía no ha sido comprado en la tienda de origen,
        puedes solicitar la cancelación sin costo escribiéndonos a{' '}
        <a href="mailto:soporte@mallforlatam.com">soporte@mallforlatam.com</a>.
        Si ya pagaste, te devolvemos el importe completo por el mismo medio
        de pago. En pagos con tarjeta, el abono depende de los plazos de tu
        banco.
      </p>

      <h2>Después de comprar el producto</h2>
      <p>
        Una vez que compramos el producto en la tienda de origen, una
        cancelación o devolución depende de la política de esa tienda:
      </p>
      <ul>
        <li>Si la tienda acepta la devolución, coordinamos el proceso contigo, pero los costos de envío de vuelta a Estados Unidos corren por tu cuenta.</li>
        <li>Si la tienda no acepta devoluciones (algo común en productos en oferta o de ciertas categorías), lamentablemente no podemos reembolsar el costo del producto.</li>
      </ul>

      <h2>Producto dañado o incorrecto</h2>
      <p>
        Si tu producto llega dañado o es distinto al que compraste,
        escríbenos con fotos a{' '}
        <a href="mailto:soporte@mallforlatam.com">soporte@mallforlatam.com</a>{' '}
        dentro de las 48 horas de recibido, y te ayudamos a gestionar el
        reclamo con la tienda de origen o el transportista correspondiente.
      </p>

      <h2>Tarifa de gestión, envío y provisiones</h2>
      <p>
        La tarifa de gestión M4L y los costos de envío ya ejecutados (producto
        comprado, consolidado o despachado) no son reembolsables, salvo que el
        problema se deba a un error de nuestra parte. Las provisiones (costos
        en EE. UU. e impuestos y gestión aduanera) se concilian con el gasto
        real de cada pedido.
      </p>
    </LegalPage>
  );
}
