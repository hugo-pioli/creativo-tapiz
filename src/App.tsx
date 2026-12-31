import { useState, useEffect, useMemo } from 'react';
import { Search, Instagram, MessageCircle, Mail, Settings } from 'lucide-react';
import { Product, SiteConfig } from './types';
import { DEFAULT_CONFIG, INITIAL_PRODUCTS } from './data/products';
import { ProductCard } from './components/ProductCard';
import { AdminPanel } from './components/AdminPanel';

const STORAGE_KEYS = {
  products: 'creativo_tapiz_products_v1',
  config: 'creativo_tapiz_config_v1',
};

const CATEGORIES = ['Todos', 'Respaldos', 'Tapizados', 'Puffs'] as const;

export function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.products);
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  const [config, setConfig] = useState<SiteConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.config);
      return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
    } catch {
      return DEFAULT_CONFIG;
    }
  });

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  }, [config]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = selectedCategory === 'Todos' || p.category === selectedCategory;
      const query = search.toLowerCase().trim();
      const matchesSearch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.fabrics.some((f) => f.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, search]);

  const handleResetDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setConfig(DEFAULT_CONFIG);
    localStorage.removeItem(STORAGE_KEYS.products);
    localStorage.removeItem(STORAGE_KEYS.config);
  };

  const genericWaUrl = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(
    `Hola ${config.brandName}, quiero hacer una consulta por un trabajo a medida.`
  )}`;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-stone-900">{config.brandName}</h1>
            <a
              href={`https://instagram.com/${config.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-amber-800 hover:underline flex items-center gap-1"
            >
              <Instagram size={12} /> @{config.instagram}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={genericWaUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 bg-emerald-600 text-white px-3.5 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle size={16} />
              Consultar
            </a>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="flex items-center gap-1.5 border border-stone-300 text-stone-700 px-3 py-2 rounded-lg text-sm font-medium hover:bg-stone-100 transition-colors"
              title="Panel de Administración"
            >
              <Settings size={16} />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>
        </div>
      </header>

      <section className="bg-stone-900 text-stone-50 py-14 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-amber-400 text-xs uppercase tracking-widest font-semibold mb-2">
            Tapicería artesanal y a medida
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            Respaldos de sommier y tapizados que transforman tu espacio
          </h2>
          <p className="text-stone-300 max-w-2xl mx-auto text-sm sm:text-base mb-6">
            Elegí el modelo, la medida y la tela que mejor vaya con tu ambiente. Coordinamos tu pedido directamente por WhatsApp o email, sin carrito ni pasos innecesarios.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={genericWaUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle size={18} />
              Escribir por WhatsApp
            </a>
            <a
              href={`mailto:${config.email}`}
              className="flex items-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-white/20 transition-colors"
            >
              <Mail size={18} />
              Enviar email
            </a>
          </div>
        </div>
      </section>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-stone-900 text-white'
                    : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar modelo o tela..."
              className="w-full pl-9 pr-3 py-2 bg-white border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-amber-700"
            />
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-600 font-medium">No encontramos productos con ese filtro.</p>
            <button
              onClick={() => {
                setSearch('');
                setSelectedCategory('Todos');
              }}
              className="mt-3 text-sm text-amber-800 hover:underline"
            >
              Ver todo el catálogo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} config={config} />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-stone-200 py-6 px-4 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-stone-600">
          <p>© {new Date().getFullYear()} {config.brandName}. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <a
              href={`https://instagram.com/${config.instagram}`}
              target="_blank"
              rel="noreferrer"
              className="hover:text-stone-900 flex items-center gap-1"
            >
              <Instagram size={15} /> @{config.instagram}
            </a>
            <a href={`mailto:${config.email}`} className="hover:text-stone-900 flex items-center gap-1">
              <Mail size={15} /> {config.email}
            </a>
          </div>
        </div>
      </footer>

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        products={products}
        onSaveProducts={setProducts}
        config={config}
        onSaveConfig={setConfig}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}

export default App;
