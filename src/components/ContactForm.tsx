import React, { useState, useEffect } from 'react';
import { Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { CatalogModel, SiteConfig } from '../types';

interface ContactFormProps {
  config: SiteConfig;
  models: CatalogModel[];
  preselectedModel?: string;
}

export function ContactForm({ config, models, preselectedModel }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [model, setModel] = useState(preselectedModel || '');
  const [size, setSize] = useState('Dos plazas (1,40 m)');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (preselectedModel) {
      setModel(preselectedModel);
    }
  }, [preselectedModel]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setFeedback('');

    const targetEmail = config.email || 'martingomella@gmail.com';
    const subject = `Consulta desde la web — ${model || 'Respaldos Creativo Tapiz'}`;
    const fullBody = [
      `Nombre: ${name}`,
      `Email: ${email}`,
      `Teléfono / WhatsApp: ${phone || 'No indicado'}`,
      `Modelo de interés: ${model || 'Consulta general'}`,
      `Medida aproximada: ${size}`,
      '',
      'Mensaje:',
      message,
    ].join('\n');

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetEmail)}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: subject,
          _template: 'table',
          Nombre: name,
          Email: email,
          Telefono: phone || 'No indicado',
          Modelo: model || 'Consulta general',
          Medida: size,
          Mensaje: message,
        }),
      });

      if (!response.ok) {
        throw new Error('No se pudo enviar automáticamente.');
      }

      setStatus('success');
      setFeedback(`¡Consulta enviada! Te responderemos pronto desde ${targetEmail}.`);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch {
      // Fallback directo a mailto si FormSubmit aún no fue confirmado o falla la red
      setStatus('error');
      setFeedback('No se pudo enviar directo. Se abrirá tu cliente de correo para enviarlo manualmente.');
      const mailtoUrl = `mailto:${targetEmail}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(fullBody)}`;
      window.location.href = mailtoUrl;
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-line rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
    >
      <div className="flex items-center gap-2 text-ink mb-1">
        <Mail size={20} className="text-wa shrink-0" />
        <h3 className="font-semibold text-xl">Envianos tu consulta por email</h3>
      </div>
      <p className="text-sm text-soft font-light -mt-2">
        Completá tus datos y el mensaje llega directo a{' '}
        <span className="font-semibold text-ink">{config.email}</span>.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
          Nombre *
          <input
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Tu nombre"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
          />
        </label>

        <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
          Email *
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
          />
        </label>

        <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
          Teléfono / WhatsApp
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="099 123 456"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
          />
        </label>

        <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
          Modelo de interés
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
          >
            <option value="">Consulta general</option>
            {models.map((m) => (
              <option key={m.id} value={m.title}>
                {m.title}
              </option>
            ))}
            <option value="Decorativos (Almohadones)">Decorativos (Almohadones)</option>
          </select>
        </label>
      </div>

      <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
        Medida
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
        >
          <option>1 plaza (0,90 / 1,00 m)</option>
          <option>Plaza y media (1,10 / 1,20 m)</option>
          <option>Dos plazas (1,40 m)</option>
          <option>Queen (1,60 m)</option>
          <option>King (1,80 m)</option>
          <option>Extra king (2,00 m)</option>
          <option>A medida / Otra</option>
        </select>
      </label>

      <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
        Mensaje *
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Contanos el color, altura o cualquier duda que tengas..."
          className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink resize-y"
        />
      </label>

      {status === 'success' && (
        <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
          <CheckCircle2 size={18} className="shrink-0 mt-0.5 text-emerald-700" />
          <p>{feedback}</p>
        </div>
      )}

      {status === 'error' && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
          <AlertCircle size={18} className="shrink-0 mt-0.5 text-amber-700" />
          <p>{feedback}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full flex items-center justify-center gap-2 rounded-full bg-ink text-white py-3.5 px-6 text-sm font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
      >
        <Send size={16} />
        {status === 'sending' ? 'Enviando consulta...' : 'Enviar consulta por email'}
      </button>
    </form>
  );
}
