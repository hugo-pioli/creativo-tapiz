import React, { useState } from 'react';
import { X, Plus, Trash2, Edit2, Save, RotateCcw, Lock, Settings, Package } from 'lucide-react';
import { Product, SiteConfig } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSaveProducts: (products: Product[]) => void;
  config: SiteConfig;
  onSaveConfig: (config: SiteConfig) => void;
  onResetDefaults: () => void;
}

const EMPTY_PRODUCT: Product = {
  id: '',
  name: '',
  category: 'Respaldos',
  price: '',
  description: '',
  image: '',
  sizes: ['1 Plaza', '2 Plazas', 'Queen', 'King'],
  fabrics: ['Pana antimanchas', 'Lino'],
};

export function AdminPanel({
  isOpen,
  onClose,
  products,
  onSaveProducts,
  config,
  onSaveConfig,
  onResetDefaults,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<'products' | 'config'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [sizesText, setSizesText] = useState('');
  const [fabricsText, setFabricsText] = useState('');

  const [configDraft, setConfigDraft] = useState<SiteConfig>(config);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === config.adminPassword) {
      setIsAuthenticated(true);
      setAuthError('');
      setConfigDraft(config);
    } else {
      setAuthError('Contraseña incorrecta');
    }
  };

  const startNewProduct = () => {
    setEditingProduct({ ...EMPTY_PRODUCT, id: Date.now().toString() });
    setSizesText(EMPTY_PRODUCT.sizes.join(', '));
    setFabricsText(EMPTY_PRODUCT.fabrics.join(', '));
  };

  const startEditProduct = (product: Product) => {
    setEditingProduct({ ...product });
    setSizesText(product.sizes.join(', '));
    setFabricsText(product.fabrics.join(', '));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const cleanSizes = sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const cleanFabrics = fabricsText
      .split(',')
      .map((f) => f.trim())
      .filter(Boolean);

    const updatedProduct: Product = {
      ...editingProduct,
      sizes: cleanSizes.length > 0 ? cleanSizes : ['A medida'],
      fabrics: cleanFabrics.length > 0 ? cleanFabrics : ['A elección'],
    };

    const exists = products.some((p) => p.id === updatedProduct.id);
    const nextProducts = exists
      ? products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
      : [updatedProduct, ...products];

    onSaveProducts(nextProducts);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('¿Seguro que querés eliminar este producto?')) {
      onSaveProducts(products.filter((p) => p.id !== id));
    }
  };

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig({
      ...configDraft,
      whatsapp: configDraft.whatsapp.replace(/\D/g, ''),
      instagram: configDraft.instagram.replace('@', '').trim(),
    });
    alert('Configuración guardada correctamente.');
  };

  const handleClose = () => {
    setEditingProduct(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-stone-900 text-white">
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-amber-400" />
            <h2 className="font-semibold text-lg">Panel de Administración — {config.brandName}</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-stone-800 transition-colors"
            title="Cerrar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-stone-50">
          {!isAuthenticated ? (
            <form onSubmit={handleLogin} className="max-w-sm mx-auto my-12 bg-white p-6 rounded-xl border border-stone-200 shadow-sm">
              <h3 className="text-lg font-bold text-stone-900 mb-1">Acceso restringido</h3>
              <p className="text-sm text-stone-500 mb-4">Ingresá tu contraseña de administrador para gestionar el catálogo.</p>
              <input
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Contraseña"
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-amber-700"
                autoFocus
              />
              {authError && <p className="text-xs text-red-600 mb-3">{authError}</p>}
              <button
                type="submit"
                className="w-full bg-stone-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-stone-800 transition-colors"
              >
                Ingresar
              </button>
            </form>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-stone-200 pb-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setActiveTab('products');
                      setEditingProduct(null);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === 'products'
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Package size={16} />
                    Productos ({products.length})
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('config');
                      setConfigDraft(config);
                    }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeTab === 'config'
                        ? 'bg-stone-900 text-white'
                        : 'bg-white text-stone-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <Settings size={16} />
                    Contacto y Marca
                  </button>
                </div>

                <button
                  onClick={() => {
                    if (window.confirm('¿Querés restaurar los productos y datos iniciales? Se perderán los cambios guardados en este navegador.')) {
                      onResetDefaults();
                    }
                  }}
                  className="flex items-center gap-1.5 text-xs text-stone-600 hover:text-red-700 px-3 py-1.5 rounded-lg border border-stone-200 bg-white"
                >
                  <RotateCcw size={14} />
                  Restaurar datos
                </button>
              </div>

              {activeTab === 'products' && !editingProduct && (
                <div>
                  <div className="flex justify-end mb-4">
                    <button
                      onClick={startNewProduct}
                      className="flex items-center gap-2 bg-amber-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-900 transition-colors"
                    >
                      <Plus size={16} />
                      Nuevo producto
                    </button>
                  </div>

                  <div className="space-y-3">
                    {products.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between gap-4 bg-white p-3 rounded-xl border border-stone-200"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-14 h-14 rounded-lg object-cover bg-stone-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-900 truncate">{product.name}</p>
                            <p className="text-xs text-stone-500">
                              {product.category} · {product.price}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => startEditProduct(product)}
                            className="p-2 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-lg"
                            title="Editar"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(product.id)}
                            className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg"
                            title="Eliminar"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'products' && editingProduct && (
                <form onSubmit={handleSaveProduct} className="bg-white p-5 rounded-xl border border-stone-200 space-y-4">
                  <h3 className="font-bold text-stone-900">
                    {products.some((p) => p.id === editingProduct.id) ? 'Editar producto' : 'Nuevo producto'}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Nombre</label>
                      <input
                        required
                        type="text"
                        value={editingProduct.name}
                        onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="Ej: Respaldo Capitoné"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Categoría</label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) =>
                          setEditingProduct({
                            ...editingProduct,
                            category: e.target.value as Product['category'],
                          })
                        }
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white"
                      >
                        <option value="Respaldos">Respaldos</option>
                        <option value="Tapizados">Tapizados</option>
                        <option value="Puffs">Puffs</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Precio</label>
                      <input
                        required
                        type="text"
                        value={editingProduct.price}
                        onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="Ej: $8.900"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">URL de Imagen</label>
                      <input
                        required
                        type="url"
                        value={editingProduct.image}
                        onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="https://..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-600 mb-1">Descripción</label>
                    <textarea
                      required
                      rows={2}
                      value={editingProduct.description}
                      onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                      className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">
                        Medidas (separadas por coma)
                      </label>
                      <input
                        type="text"
                        value={sizesText}
                        onChange={(e) => setSizesText(e.target.value)}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="1 Plaza, 2 Plazas, Queen, King"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">
                        Telas (separadas por coma)
                      </label>
                      <input
                        type="text"
                        value={fabricsText}
                        onChange={(e) => setFabricsText(e.target.value)}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="Pana antimanchas, Lino, Cuero ecológico"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-4 py-2 rounded-lg text-sm border border-stone-300 text-stone-700 hover:bg-stone-100"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-stone-900 text-white hover:bg-stone-800"
                    >
                      <Save size={16} />
                      Guardar producto
                    </button>
                  </div>
                </form>
              )}

              {activeTab === 'config' && (
                <form onSubmit={handleSaveConfig} className="bg-white p-5 rounded-xl border border-stone-200 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Nombre de la marca</label>
                      <input
                        required
                        type="text"
                        value={configDraft.brandName}
                        onChange={(e) => setConfigDraft({ ...configDraft, brandName: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Instagram (sin @)</label>
                      <input
                        required
                        type="text"
                        value={configDraft.instagram}
                        onChange={(e) => setConfigDraft({ ...configDraft, instagram: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">
                        WhatsApp (código país + número, sin +)
                      </label>
                      <input
                        required
                        type="text"
                        value={configDraft.whatsapp}
                        onChange={(e) => setConfigDraft({ ...configDraft, whatsapp: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                        placeholder="59899123456"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Email de consultas</label>
                      <input
                        required
                        type="email"
                        value={configDraft.email}
                        onChange={(e) => setConfigDraft({ ...configDraft, email: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-stone-600 mb-1">Contraseña del panel</label>
                      <input
                        required
                        type="text"
                        value={configDraft.adminPassword}
                        onChange={(e) => setConfigDraft({ ...configDraft, adminPassword: e.target.value })}
                        className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium bg-stone-900 text-white hover:bg-stone-800"
                    >
                      <Save size={16} />
                      Guardar configuración
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
