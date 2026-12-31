import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, Edit2, Save, Lock, Settings, Package, LogOut } from 'lucide-react';
import { Product, SiteConfig } from '../types';
import { supabase } from '../lib/supabase';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSaveProducts: (products: Product[]) => void;
  config: SiteConfig;
  onSaveConfig: (config: SiteConfig) => void;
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
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<'products' | 'config'>('products');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [sizesText, setSizesText] = useState('');
  const [fabricsText, setFabricsText] = useState('');
  const [configDraft, setConfigDraft] = useState<SiteConfig>(config);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (!isOpen) return null;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput,
      password: passwordInput,
    });
    setLoading(false);
    if (error) {
      setAuthError('Email o contraseña incorrectos');
    } else {
      setConfigDraft(config);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setPasswordInput('');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      alert('La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      alert('Error al cambiar la contraseña: ' + error.message);
    } else {
      alert('Contraseña actualizada correctamente.');
      setNewPassword('');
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

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updatedProduct: Product = {
      ...editingProduct,
      sizes: sizesText.split(',').map((s) => s.trim()).filter(Boolean),
      fabrics: fabricsText.split(',').map((f) => f.trim()).filter(Boolean),
    };

    const { error } = await supabase.from('products').upsert(updatedProduct);
    if (error) {
      alert('Error al guardar en Supabase: ' + error.message);
      return;
    }

    const exists = products.some((p) => p.id === updatedProduct.id);
    const nextProducts = exists
      ? products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
      : [updatedProduct, ...products];

    onSaveProducts(nextProducts);
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id: string) => {
    if (!window.confirm('¿Seguro que querés eliminar este producto?')) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      alert('Error al eliminar: ' + error.message);
      return;
    }
    onSaveProducts(products.filter((p) => p.id !== id));
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = {
      id: 1,
      brand_name: configDraft.brandName,
      instagram: configDraft.instagram.replace('@', '').trim(),
      whatsapp: configDraft.whatsapp.replace(/\D/g, ''),
      email: configDraft.email,
    };

    const { error } = await supabase.from('site_config').upsert(cleaned);
    if (error) {
      alert('Error al guardar configuración: ' + error.message);
      return;
    }

    onSaveConfig({
      ...configDraft,
      instagram: cleaned.instagram,
      whatsapp: cleaned.whatsapp,
    });
    alert('Configuración guardada en Supabase.');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-stone-900 text-white">
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-amber-400" />
            <h2 className="font-semibold text-lg">Panel de Administración — {config.brandName}</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-stone-800" title="Cerrar">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 bg-stone-50">
          {!isAuthenticated ? (
            <form onSubmit={handleLogin} className="max-w-sm mx-auto my-12 bg-white p-6 rounded-xl border border-stone-200 shadow-sm space-y-3">
              <h3 className="text-lg font-bold text-stone-900">Acceso administrador</h3>
              <p className="text-sm text-stone-500">Ingresá con tu usuario de Supabase.</p>
              <input
                required
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Email"
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
              />
              <input
                required
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Contraseña"
                className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm"
              />
              {authError && <p className="text-xs text-red-600">{authError}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-stone-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-stone-800 disabled:opacity-50"
              >
                {loading ? 'Ingresando...' : 'Ingresar'}
              </button>
            </form>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-stone-200 pb-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => { setActiveTab('products'); setEditingProduct(null); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'products' ? 'bg-stone-900 text-white' : 'bg-white text-stone-700 border border-stone-200'}`}
                  >
                    <Package size={16} /> Productos ({products.length})
                  </button>
                  <button
                    onClick={() => { setActiveTab('config'); setConfigDraft(config); }}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium ${activeTab === 'config' ? 'bg-stone-900 text-white' : 'bg-white text-stone-700 border border-stone-200'}`}
                  >
                    <Settings size={16} /> Contacto y Contraseña
                  </button>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 text-xs text-stone-600 hover:text-red-700 px-3 py-1.5 rounded-lg border border-stone-200 bg-white"
                >
                  <LogOut size={14} /> Cerrar sesión
                </button>
              </div>

              {activeTab === 'products' && !editingProduct && (
                <div>
                  <div className="flex justify-end mb-4">
                    <button onClick={startNewProduct} className="flex items-center gap-2 bg-amber-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-amber-900">
                      <Plus size={16} /> Nuevo producto
                    </button>
                  </div>
                  <div className="space-y-3">
                    {products.map((product) => (
                      <div key={product.id} className="flex items-center justify-between gap-4 bg-white p-3 rounded-xl border border-stone-200">
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover bg-stone-200 shrink-0" />
                          <div className="min-w-0">
                            <p className="font-semibold text-stone-900 truncate">{product.name}</p>
                            <p className="text-xs text-stone-500">{product.category} · {product.price}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button onClick={() => startEditProduct(product)} className="p-2 text-stone-600 hover:bg-stone-100 rounded-lg"><Edit2 size={16} /></button>
                          <button onClick={() => handleDeleteProduct(product.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 size={16} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'products' && editingProduct && (
                <form onSubmit={handleSaveProduct} className="bg-white p-5 rounded-xl border border-stone-200 space-y-4">
                  <h3 className="font-bold text-stone-900">Editar / Crear producto</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input required type="text" value={editingProduct.name} onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })} placeholder="Nombre" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                    <select value={editingProduct.category} onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as Product['category'] })} className="border border-stone-300 rounded-lg px-3 py-2 text-sm bg-white">
                      <option value="Respaldos">Respaldos</option>
                      <option value="Tapizados">Tapizados</option>
                      <option value="Puffs">Puffs</option>
                    </select>
                    <input required type="text" value={editingProduct.price} onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })} placeholder="Precio" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                    <input required type="url" value={editingProduct.image} onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })} placeholder="URL de imagen" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <textarea required rows={2} value={editingProduct.description} onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })} placeholder="Descripción" className="w-full border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input type="text" value={sizesText} onChange={(e) => setSizesText(e.target.value)} placeholder="Medidas separadas por coma" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                    <input type="text" value={fabricsText} onChange={(e) => setFabricsText(e.target.value)} placeholder="Telas separadas por coma" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2 rounded-lg text-sm border border-stone-300">Cancelar</button>
                    <button type="submit" className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-stone-900 text-white"><Save size={16} /> Guardar</button>
                  </div>
                </form>
              )}

              {activeTab === 'config' && (
                <div className="space-y-4">
                  <form onSubmit={handleSaveConfig} className="bg-white p-5 rounded-xl border border-stone-200 space-y-4">
                    <h3 className="font-bold text-stone-900">Datos del sitio</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input required type="text" value={configDraft.brandName} onChange={(e) => setConfigDraft({ ...configDraft, brandName: e.target.value })} placeholder="Marca" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                      <input required type="text" value={configDraft.instagram} onChange={(e) => setConfigDraft({ ...configDraft, instagram: e.target.value })} placeholder="Instagram (sin @)" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                      <input required type="text" value={configDraft.whatsapp} onChange={(e) => setConfigDraft({ ...configDraft, whatsapp: e.target.value })} placeholder="WhatsApp (ej: 59899123456)" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                      <input required type="email" value={configDraft.email} onChange={(e) => setConfigDraft({ ...configDraft, email: e.target.value })} placeholder="Email" className="border border-stone-300 rounded-lg px-3 py-2 text-sm" />
                    </div>
                    <div className="flex justify-end">
                      <button type="submit" className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium bg-stone-900 text-white"><Save size={16} /> Guardar datos</button>
                    </div>
                  </form>

                  <form onSubmit={handleChangePassword} className="bg-white p-5 rounded-xl border border-stone-200 space-y-3">
                    <h3 className="font-bold text-stone-900">Cambiar contraseña</h3>
                    <input
                      required
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Nueva contraseña (mín. 6 caracteres)"
                      className="w-full max-w-sm border border-stone-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <div className="flex justify-end">
                      <button type="submit" className="px-5 py-2 rounded-lg text-sm font-medium bg-amber-800 text-white hover:bg-amber-900">Actualizar contraseña</button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
