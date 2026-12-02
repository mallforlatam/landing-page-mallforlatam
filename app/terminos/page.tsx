import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  alternates: { canonical: '/terminos' },
  title: 'Términos y Condiciones — Mall for Latam',
  description: 'Condiciones de uso del servicio de compra internacional de Mall for Latam.',
};

export default function TermsPage() {
  return (
    <LegalPage title="Términos y Condiciones" updatedAt="2 de diciembre de 2026">
      <p>
        Estos Términos y Condiciones regulan el uso de Mall for Latam (&ldquo;M4L&rdquo;),
        la extensión de Chrome y el dashboard en{' '}
        <a href="https://app.mallforlatam.com">app.mallforlatam.com</a>. Al
        crear una cuenta o usar nuestros servicios, aceptas estos términos.
      </p>

      <h2>Identificación del responsable</h2>
      <p>
        {LEGAL.titular}, con RUC {LEGAL.ruc}, que opera bajo el nombre
        comercial «{LEGAL.nombreComercial}», con domicilio en{' '}
        {LEGAL.direccion}, es la parte prestadora del servicio y contratante
        frente al usuario bajo estos Términos y Condiciones.
      </p>

      <h2>1. Qué es Mall for Latam</h2>
      <p>
        M4L es un servicio de intermediación de compras: compramos productos
        por ti en tiendas internacionales que no aceptan tarjetas o envíos
        directos a tu país, los recibimos en nuestro almacén en Miami, y
        coordinamos su envío consolidado hasta tu dirección en Latinoamérica
        (actualmente Perú). Pagas en soles a través de Yape, Plin o tarjeta.
      </p>

      <h2>2. Cómo funciona el pedido</h2>
      <ul>
        <li>Agregas productos a tu carrito desde la extensión de Chrome, en las tiendas compatibles.</li>
        <li>Completas tu dirección de envío y confirmas el pago en el dashboard.</li>
        <li>Si el valor de los productos de un pedido supera los $2,000 USD, no se puede pagar en línea: lo evaluamos de forma individual (ver sección 3).</li>
        <li>Al confirmar tu compra se te asigna un código de pedido único (formato M4L-00001-2026), que identifica tu pedido en todo el proceso: úsalo para consultar su estado y al enviar tu comprobante de pago.</li>
        <li>Verificamos tu pago.</li>
        <li>Compramos los productos, los consolidamos en Miami y los enviamos a tu ciudad; puedes seguir el estado de tu envío desde el dashboard.</li>
      </ul>

      <h2>3. Precios, tarifa de gestión y provisiones</h2>
      <p>
        Antes de confirmar el pago te mostramos el total a pagar en dólares y
        en soles, desglosado en cinco conceptos:
      </p>
      <ul>
        <li>
          <strong>Productos de EE. UU.:</strong> el precio de los productos en
          la tienda de origen, con los descuentos aplicables.
        </li>
        <li>
          <strong>Costos en EE. UU.:</strong> el impuesto de venta estimado en
          Estados Unidos y una provisión para el envío dentro de Estados
          Unidos, según la tarifa vigente de cada tienda, una vez por tienda.
        </li>
        <li>
          <strong>Tarifa de gestión M4L:</strong> nuestra remuneración por
          organizar y gestionar tu compra internacional. Equivale al 15% del
          subtotal de productos, más el IGV (18%) que corresponde a esa
          tarifa. Por ejemplo, con productos por $250 USD la tarifa es $37.50
          más $6.75 de IGV, en total $44.25. La tarifa no se calcula sobre
          impuestos, fletes ni provisiones.
        </li>
        <li>
          <strong>Envío a Perú:</strong> $25 USD de transporte internacional
          Miami → Perú más $10 USD de entrega a domicilio, por pedido, para
          paquetes de hasta 1 kg. Los pedidos de mayor peso se revisan antes
          de ejecutar la compra.
        </li>
        <li>
          <strong>Impuestos y gestión aduanera:</strong> se evalúa sobre el
          valor total de los productos del pedido. Hasta $200 USD es $0. Entre
          $200 y $2,000 USD se incluye un importe estimado para tributos,
          gestión y contingencias de importación. Sobre $2,000 USD el pedido
          requiere una evaluación individual y no se puede pagar en línea.
        </li>
      </ul>
      <p>
        Los costos en EE. UU. y el importe de impuestos y gestión aduanera son
        provisiones: se administran por cuenta del cliente para pagar a
        terceros (tienda, transportista y aduanas), no constituyen ingreso de
        Mall for Latam. Al ejecutar la compra se concilian con el gasto real
        y, si este resulta menor, restituimos el saldo que corresponda, por el
        mismo medio de pago cuando sea posible. Si un costo real supera lo
        autorizado, no hacemos cargos adicionales sin informarte y obtener tu
        nueva aceptación. El total y el tipo de cambio quedan fijados al
        confirmar el pedido y no se recalculan.
      </p>

      <h2>4. Pagos</h2>
      <p>Aceptamos Yape, Plin y tarjetas de crédito o débito, siempre en soles.</p>
      <ul>
        <li>
          <strong>Tarjeta:</strong> el pago se procesa a través de Izipay,
          pasarela de pagos que opera en el Perú, con autenticación segura.
          Ingresas los datos de tu tarjeta
          directamente en el formulario seguro de Izipay; Mall for Latam no ve
          ni guarda el número completo de tu tarjeta. En cuanto Izipay
          confirma el pago, tu pedido pasa a &ldquo;pago verificado&rdquo; de
          forma automática.
        </li>
        <li>
          <strong>Yape y Plin:</strong> envías el comprobante desde tu pedido
          y nuestro equipo lo verifica en un plazo máximo de 48 horas hábiles;
          en cuanto lo confirmamos, tu pedido pasa a &ldquo;pago
          verificado&rdquo;.
        </li>
      </ul>
      <p>Para cualquier consulta sobre tu pago, indica tu código de pedido.</p>

      <h2>5. Envío y entrega</h2>
      <p>
        Una vez comprado el producto, tu pedido pasa por los siguientes
        estados: en almacén del proveedor, en tránsito de Miami a Lima (una
        vez asignado el transportista y número de tracking), y entregado.
        Los tiempos de entrega son estimados y pueden variar por factores
        fuera de nuestro control (aduanas, transportista, disponibilidad del
        producto en la tienda de origen).
      </p>

      <h2>6. Productos que no transportamos</h2>
      <p>
        Por disposición de Aduanas y de las normas de transporte aéreo, no
        podemos gestionar la compra ni el envío de:
      </p>
      <ul>
        <li>Productos inflamables</li>
        <li>Armas, municiones y explosivos</li>
        <li>Ropa y calzado usados</li>
        <li>Autopartes usadas</li>
        <li>Mercancía falsificada</li>
        <li>Drogas</li>
        <li>Bebidas fabricadas en el extranjero con la denominación &ldquo;Pisco&rdquo;</li>
        <li>Medicamentos, salvo que cuentes con receta médica</li>
      </ul>
      {/* Lista basada en la indicación del equipo y en la guía de SUNAT de bienes prohibidos para courier. No agregar restricciones por cuenta propia. */}
      <p>
        Además, algunos productos los aceptamos con condiciones:
      </p>
      <ul>
        <li>Perfumes: máximo 4 unidades por pedido.</li>
        <li>Celulares y equipos con conexión WiFi.</li>
      </ul>
      <p>
        Revisamos estos productos antes de comprarlos. Si alguno requiere un
        trámite, una autorización o un costo adicional para ingresar al
        país, te lo informamos y decides si continúas antes de que hagamos
        la compra.
      </p>
      <p>
        Si un pedido incluye productos no transportables, M4L lo notificará y
        procederá con la devolución del importe correspondiente a tu mismo
        método de pago en un plazo de 5 días hábiles.
      </p>

      <h2>7. Cancelaciones</h2>
      <p>
        Puedes solicitar la cancelación de tu pedido antes de que confirmemos
        la compra en la tienda de origen. Una vez comprado el producto, la
        cancelación depende de la política de devolución de cada tienda, y
        podría no ser posible o generar costos adicionales.
      </p>

      <h2>8. Uso aceptable</h2>
      <p>
        No debes usar M4L para comprar productos ilegales, falsificados, o
        prohibidos de importar a tu país. Nos reservamos el derecho de
        cancelar pedidos que incumplan esta condición o las políticas de las
        tiendas de origen.
      </p>

      <h2>9. Limitación de responsabilidad</h2>
      <p>
        M4L actúa como intermediario de compra y envío. No somos responsables
        por defectos de fabricación de los productos (sujetos a la garantía
        del fabricante o la tienda de origen), ni por retrasos atribuibles a
        aduanas, transportistas o terceros. Estamos en etapa beta: el
        servicio puede presentar cambios o interrupciones mientras seguimos
        desarrollándolo.
      </p>

      <h2>10. Cambios a estos términos</h2>
      <p>
        Podemos actualizar estos términos conforme evoluciona el servicio.
        El uso continuado de M4L después de un cambio implica tu aceptación
        de los nuevos términos.
      </p>

      <h2>11. Ley aplicable</h2>
      <p>
        Estos términos se rigen por las leyes de la República del Perú.
        Cualquier controversia se resolverá ante los tribunales competentes
        de Lima, Perú, salvo que la ley aplicable disponga lo contrario.
      </p>

      <h2>12. Contacto</h2>
      <p>
        Para consultas sobre estos términos, escríbenos a{' '}
        <a href="mailto:soporte@mallforlatam.com">soporte@mallforlatam.com</a>.
      </p>
    </LegalPage>
  );
}
