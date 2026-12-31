import { useState } from 'react';
import { MessageCircle, Mail } from 'lucide-react';
import { Product, SiteConfig } from '../types';

interface Props {
  product: Product;
  config: SiteConfig;
}

export function ProductCard({ product, config }: Props) {
  const [size, setSize] = useState(product.sizes[0] || '');
  const [fabric, setFabric] = useState(product.fabrics[0] || '');

  const message = `Hola ${config.brandName}, me interesa consultar por el producto: ${product.name} (${size}, tela: ${fabric}).`;
  const waUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  const mailUrl = `mailto:${config.email}?subject=${encodeURIComponent(`Consulta: ${product.name}`)}&body=${encodeURIComponent(message)}`;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col">
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover bg-stone-100" />
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div>
          <span className="text-xs uppercase tracking-wider text-amber-800 font-semibold">{product.category}</span>
          <h3 className="text-lg font-bold text-stone-900">{product.name}</h3>
          <p className="text-sm text-stone-600 mt-1">{product.description}</p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm mt-auto">
          <select
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="border border-stone-300 rounded-lg p-1.5 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-amber-700"
          >
            {product.sizes.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <select
            value={fabric}
            onChange={(e) => setFabric(e.target.value)}
            className="border border-stone-300 rounded-lg p-1.5 bg-stone-50 focus:outline-none focus:ring-2 focus:ring-amber-700"
          >
            {product.fabrics.map((f) => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-stone-100">
          <span className="font-bold text-stone-900">{product.price}</span>
          <div className="flex gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              title="Consultar por WhatsApp"
            >
              <MessageCircle size={18} />
            </a>
            <a
              href={mailUrl}
              className="p-2 bg-stone-800 text-white rounded-lg hover:bg-stone-900 transition-colors"
              title="Consultar por Email"
            >
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
