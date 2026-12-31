import React, { useState, useEffect } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { CatalogModel, SiteConfig } from '../types';

interface ContactFormProps {
  config: SiteConfig;
  models: CatalogModel[];
  preselectedModel?: string;
}

export function ContactForm({ config, models, preselectedModel }: ContactFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [model, setModel] = useState(preselectedModel || '');
  const [size, setSize] = useState('Dos plazas (1,40 m)');
  const [color, setColor] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (preselectedModel) {
      setModel(preselectedModel);
    }
  }, [preselectedModel]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const waNumber = (config.whatsapp || '59899160534').replace(/\D/g, '');
    const lines = [
      `Hola ${config.brandName}, quiero hacer una consulta:`,
      '',
      `*Nombre:* ${name.trim()}`,
      phone.trim() ? `*Teléfono:* ${phone.trim()}` : null,
      `*Modelo:* ${model || 'Consulta general'}`,
      `*Medida:* ${size}`,
      color.trim() ? `*Color / Tela:* ${color.trim()}` : null,
      message.trim() ? `*Mensaje:* ${message.trim()}` : null,
    ].filter(Boolean);

    const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-line rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
    >
      <div className="flex items-center gap-2 text-ink mb-1">
        <MessageCircle size={22} className="text-wa shrink-0" />
        <h3 className="font-semibold text-xl">Consultanos por WhatsApp</h3>
      </div>
      <p className="text-sm text-soft font-light -mt-2">
        Completá tus datos y te redirigimos a nuestro WhatsApp ({config.whatsappDisplay}) con el mensaje ya armado.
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
          Tu teléfono (opcional)
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="099 123 456"
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
          />
        </label>

        <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
          Modelo de interés *
          <select
            required
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
          >
            <option value="">Elegí un modelo...</option>
            {models.map((m) => (
              <option key={m.id} value={m.title}>
                {m.title}
              </option>
            ))}
            <option value="Decorativos (Almohadones)">Decorativos (Almohadones)</option>
            <option value="Consulta general">Consulta general / A medida</option>
          </select>
        </label>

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
      </div>

      <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
        Color o tela deseada (opcional)
        <input
          type="text"
          value={color}
          onChange={(e) => setColor(e.target.value)}
          placeholder="Ej: Arena, gris claro, Easy Clean o tusor..."
          className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink"
        />
      </label>

      <label className="block text-xs font-semibold text-soft uppercase tracking-wide">
        Comentarios / dudas
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Si querés modificar la altura, consultar por envío o cualquier detalle..."
          className="mt-1.5 w-full rounded-xl border border-line bg-cream/60 px-3.5 py-2.5 text-sm font-light text-ink focus:outline-none focus:ring-2 focus:ring-brandY focus:border-ink resize-y"
        />
      </label>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 rounded-full bg-wa text-white py-3.5 px-6 text-sm font-semibold hover:opacity-95 transition-opacity"
      >
        <Send size={16} />
        Enviar consulta por WhatsApp
      </button>
    </form>
  );
}
