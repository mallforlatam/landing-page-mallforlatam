import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';

export const metadata: Metadata = {
  alternates: { canonical: '/precios' },
  title: 'Precios — Mall for Latam',
  description: 'Cómo se calcula el costo de tu pedido en Mall for Latam: productos, costos en EE. UU., tarifa de gestión, envío a Perú e impuestos y gestión aduanera.',
};

export default function PricingPage() {
  return (
    <LegalPage title="Precios" updatedAt="1 de diciembre de 2026">
      <p>
        En Mall for Latam no cobramos membresía ni cuotas mensuales. Pagas
        solo cuando compras, y vemos el costo total antes de confirmar tu
        pedido — sin sorpresas en soles.
      </p>

      <h2>¿De qué se compone el costo de tu pedido?</h2>
      <p>Antes de pagar te mostramos el total desglosado en cinco conceptos:</p>
      <ul>
        <li>
          <strong>Productos de EE. UU.:</strong> el precio que la tienda de
          origen (Amazon, eBay, Walmart, Tommy Hilfiger, Jomashop, Macy&apos;s
          o Sephora) muestra al agregarlo a tu carrito, con los descuentos
          aplicados.
        </li>
        <li>
          <strong>Costos en EE. UU.:</strong> el impuesto de venta estimado en
          Estados Unidos y una provisión fija para el envío de la tienda a
          nuestro almacén de Miami, según la tarifa de cada tienda. Se suma una
          vez por tienda en cada pedido, aunque la tienda anuncie envío gratis.
          Los gastos reales se concilian al ejecutar el pedido.
        </li>
        <li>
          <strong>Tarifa de gestión M4L:</strong> el 15% del
          valor de los productos, más el IGV (18%) sobre esa tarifa. Cubre la compra
          en tu nombre, la recepción y consolidación en Miami y la
          coordinación de todo el proceso. No se calcula sobre impuestos,
          envíos ni provisiones.
        </li>
        <li>
          <strong>Envío a Perú ($35 USD por pedido):</strong> $25 de
          transporte internacional Miami → Perú y $10 de entrega a domicilio
          en cualquier departamento, para paquetes de hasta 1 kg. Si tu pedido
          supera ese peso, lo revisamos antes de comprar y te contactamos si
          hubiera un costo adicional.
        </li>
        <li>
          <strong>Impuestos y gestión aduanera:</strong> si el valor de los
          productos de tu pedido supera los $200 USD, incluimos un importe
          estimado para los tributos y la gestión de aduanas. Es una
          provisión: el monto definitivo depende de la clasificación, la base
          de cálculo y la liquidación aplicables, y la diferencia se concilia.
        </li>
      </ul>

      <h2>Montos por pedido</h2>
      <p>
        Se evalúa el valor total de los productos de cada pedido, que viaja
        como un solo envío:
      </p>
      <ul>
        <li><strong>Hasta $200 USD:</strong> el concepto de impuestos y gestión aduanera es $0.</li>
        <li>
          <strong>Más de $200 y hasta $2,000 USD:</strong> el resumen incluye
          el importe estimado de impuestos y gestión aduanera antes de pagar.
        </li>
        <li>
          <strong>Más de $2,000 USD:</strong> el pedido no se puede pagar en
          línea; escríbenos y lo evaluamos de forma individual.
        </li>
      </ul>

      <h2>¿En qué moneda pago?</h2>
      <p>
        Todos los precios se calculan en dólares y se te muestra el
        equivalente en soles al tipo de cambio del día antes de confirmar el
        pago, para que sepas exactamente cuánto vas a pagar con Yape, Plin o
        tarjeta.
      </p>

      <h2>Métodos de pago</h2>
      <p>
        Aceptamos <strong>Yape</strong>, <strong>Plin</strong> y{' '}
        <strong>tarjetas de crédito o débito</strong>. Nuestro equipo
        verifica cada pago y te confirma por este medio. No almacenamos
        datos de tu tarjeta — más detalles en nuestra{' '}
        <a href="/privacidad">Política de Privacidad</a>.
      </p>
    </LegalPage>
  );
}
