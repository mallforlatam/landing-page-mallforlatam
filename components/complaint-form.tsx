'use client';

import { FormEvent, useState } from 'react';

// Hoja de Reclamación virtual (Ley 29571, Ley 32495). El envío lo procesa
// el dashboard (registro con código correlativo + constancia por correo).
const API_URL = `${process.env.NEXT_PUBLIC_APP_URL ?? 'https://app.mallforlatam.com'}/api/libro-reclamaciones`;


type Form = {
  first_names: string;
  last_names: string;
  doc_type: string;
  doc_number: string;
  address: string;
  email: string;
  phone: string;
  is_minor: boolean;
  guardian_name: string;
  guardian_doc: string;
  item_type: string;
  claimed_amount: string;
  item_description: string;
  order_code: string;
  kind: string;
  detail: string;
  consumer_request: string;
  accepted: boolean;
  website: string; // campo trampa (oculto)
};

const EMPTY: Form = {
  first_names: '', last_names: '', doc_type: '', doc_number: '', address: '', email: '', phone: '',
  is_minor: false, guardian_name: '', guardian_doc: '', item_type: '', claimed_amount: '',
  item_description: '', order_code: '', kind: '', detail: '', consumer_request: '', accepted: false, website: '',
};

const inputClass =
  'w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-900 shadow-sm focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/30 sm:text-sm';

function Field({
  label, id, max, value, children, hint,
}: { label: string; id: string; max?: number; value?: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-gray-800">
        {label}
      </label>
      {children}
      <div className="flex justify-between text-xs text-gray-400">
        <span>{hint}</span>
        {max != null && <span>{(value ?? '').length}/{max}</span>}
      </div>
    </div>
  );
}

function Section({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-gray-200 p-5">
      <legend className="px-2 text-sm font-bold uppercase tracking-wide text-gray-900">
        {n}. {title}
      </legend>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

function Choice({
  name, value, current, label, onChange,
}: { name: string; value: string; current: string; label: string; onChange: (v: string) => void }) {
  const active = current === value;
  return (
    <label
      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors ${
        active ? 'border-brand-blue bg-brand-blue/10 text-brand-blue' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
      }`}
    >
      <input type="radio" name={name} value={value} checked={active} onChange={() => onChange(value)} required className="accent-brand-blue" />
      {label}
    </label>
  );
}

export function ComplaintForm() {
  const [form, setForm] = useState<Form>(EMPTY);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ code: string; created_at: string } | null>(null);

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'No pudimos registrar tu hoja. Intenta de nuevo.');
      setResult(data);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'No pudimos registrar tu hoja. Intenta de nuevo.');
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    const date = new Date(result.created_at).toLocaleString('es-PE', { timeZone: 'America/Lima', dateStyle: 'long', timeStyle: 'short' });
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6" role="status">
        <h2 className="text-lg font-bold text-emerald-900">Registramos tu hoja de reclamación</h2>
        <p className="mt-2 text-sm text-emerald-900">
          Código: <strong className="text-base">{result.code}</strong>
          <br />
          Fecha: {date}
        </p>
        <p className="mt-3 text-sm text-emerald-900">
          Te enviamos la constancia con todos los datos a <strong>{form.email}</strong>. Responderemos en un plazo no
          mayor a quince (15) días hábiles.
        </p>
        <button
          type="button"
          onClick={() => window.print()}
          className="mt-4 rounded-lg border border-emerald-300 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-emerald-100"
        >
          Imprimir o guardar constancia
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 not-prose">
      <p className="text-sm text-gray-500">
        Fecha: {new Date().toLocaleDateString('es-PE', { timeZone: 'America/Lima', dateStyle: 'long' })} · El código
        correlativo se asigna al enviar.
      </p>

      <Section n={1} title="Identificación del consumidor reclamante">
        <Field label="Nombres" id="first_names" max={100} value={form.first_names}>
          <input id="first_names" className={inputClass} maxLength={100} required value={form.first_names} onChange={(e) => set('first_names', e.target.value)} autoComplete="given-name" />
        </Field>
        <Field label="Apellidos" id="last_names" max={100} value={form.last_names}>
          <input id="last_names" className={inputClass} maxLength={100} required value={form.last_names} onChange={(e) => set('last_names', e.target.value)} autoComplete="family-name" />
        </Field>
        <Field label="Tipo de documento" id="doc_type">
          <select id="doc_type" className={inputClass} required value={form.doc_type} onChange={(e) => set('doc_type', e.target.value)}>
            <option value="">— Escoge —</option>
            <option value="DNI">DNI</option>
            <option value="CE">Carné de extranjería</option>
            <option value="PASAPORTE">Pasaporte</option>
            <option value="RUC">RUC</option>
          </select>
        </Field>
        <Field label="Número de documento" id="doc_number" max={20} value={form.doc_number}>
          <input id="doc_number" className={inputClass} minLength={5} maxLength={20} required value={form.doc_number} onChange={(e) => set('doc_number', e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Domicilio" id="address" max={200} value={form.address}>
            <input id="address" className={inputClass} maxLength={200} required value={form.address} onChange={(e) => set('address', e.target.value)} autoComplete="street-address" />
          </Field>
        </div>
        <Field label="Correo electrónico" id="email" hint="Aquí recibirás la constancia y la respuesta.">
          <input id="email" type="email" className={inputClass} maxLength={200} required value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" />
        </Field>
        <Field label="Celular" id="phone">
          <input id="phone" type="tel" inputMode="tel" className={inputClass} minLength={6} maxLength={20} required value={form.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" />
        </Field>
        <label className="flex items-center gap-2 text-sm text-gray-700 sm:col-span-2">
          <input type="checkbox" checked={form.is_minor} onChange={(e) => set('is_minor', e.target.checked)} className="h-4 w-4 accent-brand-blue" />
          Soy menor de edad
        </label>
        {form.is_minor && (
          <>
            <Field label="Nombre del padre, madre o apoderado" id="guardian_name">
              <input id="guardian_name" className={inputClass} maxLength={200} required value={form.guardian_name} onChange={(e) => set('guardian_name', e.target.value)} />
            </Field>
            <Field label="Documento del padre, madre o apoderado" id="guardian_doc">
              <input id="guardian_doc" className={inputClass} maxLength={20} required value={form.guardian_doc} onChange={(e) => set('guardian_doc', e.target.value)} />
            </Field>
          </>
        )}
      </Section>

      <Section n={2} title="Identificación del bien contratado">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-sm font-medium text-gray-800">Tipo de bien</span>
          <div className="flex flex-wrap gap-2">
            <Choice name="item_type" value="producto" current={form.item_type} label="Producto" onChange={(v) => set('item_type', v)} />
            <Choice name="item_type" value="servicio" current={form.item_type} label="Servicio" onChange={(v) => set('item_type', v)} />
          </div>
        </div>
        <Field label="Monto reclamado (opcional)" id="claimed_amount" max={20} value={form.claimed_amount} hint="Ej. S/ 120.00 o US$ 35.00">
          <input id="claimed_amount" className={inputClass} maxLength={20} value={form.claimed_amount} onChange={(e) => set('claimed_amount', e.target.value)} />
        </Field>
        <Field label="Código de pedido (opcional)" id="order_code" hint="Ej. M4L-00008-2026">
          <input id="order_code" className={inputClass} maxLength={30} value={form.order_code} onChange={(e) => set('order_code', e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Field label="Descripción" id="item_description" max={200} value={form.item_description}>
            <input id="item_description" className={inputClass} maxLength={200} required value={form.item_description} onChange={(e) => set('item_description', e.target.value)} />
          </Field>
        </div>
      </Section>

      <Section n={3} title="Detalle de la reclamación y pedido del consumidor">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-sm font-medium text-gray-800">Tipo de reclamación</span>
          <div className="flex flex-wrap gap-2">
            <Choice name="kind" value="reclamo" current={form.kind} label="Reclamo ¹" onChange={(v) => set('kind', v)} />
            <Choice name="kind" value="queja" current={form.kind} label="Queja ²" onChange={(v) => set('kind', v)} />
          </div>
        </div>
        <div className="sm:col-span-2">
          <Field label="Detalle" id="detail" max={1000} value={form.detail}>
            <textarea id="detail" rows={5} className={inputClass} maxLength={1000} required value={form.detail} onChange={(e) => set('detail', e.target.value)} />
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field label="Pedido" id="consumer_request" max={400} value={form.consumer_request} hint="¿Qué solución solicitas?">
            <textarea id="consumer_request" rows={3} className={inputClass} maxLength={400} required value={form.consumer_request} onChange={(e) => set('consumer_request', e.target.value)} />
          </Field>
        </div>
      </Section>

      {/* Campo trampa: oculto para personas y lectores de pantalla. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Sitio web</label>
        <input id="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={(e) => set('website', e.target.value)} />
      </div>

      <div className="flex flex-col gap-1 text-xs text-gray-500">
        <p>¹ <strong>Reclamo:</strong> disconformidad relacionada con los productos o servicios.</p>
        <p>² <strong>Queja:</strong> disconformidad no relacionada con los productos o servicios, o malestar respecto a la atención al público.</p>
      </div>

      <label className="flex items-start gap-2 text-sm text-gray-700">
        <input type="checkbox" checked={form.accepted} onChange={(e) => set('accepted', e.target.checked)} required className="mt-0.5 h-4 w-4 shrink-0 accent-brand-blue" />
        <span>
          Acepto ingresar esta Hoja de Reclamación y que Mall for Latam use estos datos para atenderla, según su{' '}
          <a href="/privacidad" className="text-brand-blue hover:underline">Política de Privacidad</a>.
        </span>
      </label>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="self-start rounded-full bg-gradient-to-r from-brand-blue to-brand-purple px-8 py-3 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? 'Enviando…' : 'Enviar hoja de reclamación'}
      </button>
    </form>
  );
}
