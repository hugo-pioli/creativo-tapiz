import React, { useState, useEffect } from 'react';
import { X, Save, Lock, Settings, LogOut, AlertCircle } from 'lucide-react';
import { CatalogModel, SiteConfig } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  config: SiteConfig;
  onSaveConfig: (config: SiteConfig) => void;
  models: CatalogModel[];
  onSaveModels: (models: CatalogModel[]) => void;
}

export function AdminPanel({
  isOpen,
  onClose,
  config,
  onSaveConfig,
  models,
  onSaveModels,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'config' | 'models'>('config');
  const [configDraft, setConfigDraft] = useState<SiteConfig>(config);
  const [selectedModelId, setSelectedModelId] = useState<string>(models[0]?.id ?? '');

  useEffect(() => {
    setConfigDraft(config);
  }, [config]);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsAuthenticated(!!session);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  if (!isOpen) return null;

  const selectedModel = models.find((m) => m.id === selectedModelId) ?? models[0];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      setAuthError('Configurá APP_SUPABASE_URL y APP_SUPABASE_ANON_KEY para usar el login.');
      return;
    }
    setLoading(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({
      email: emailInput,
      password: passwordInput,
    });
    setLoading(false);
    if (error) {
      setAuthError('Email o contraseña incorrectos.');
    }
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setPasswordInput('');
  };

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: SiteConfig = {
      ...configDraft,
      whatsapp: configDraft.whatsapp.replace(/\D/g, ''),
      instagram: configDraft.instagram.replace('@', '').trim(),
    };

    if (supabase) {
      const { error } = await supabase.from('site_config').upsert({
        id: 1,
        brand_name: cleaned.brandName,
        instagram: cleaned.instagram,
        whatsapp: cleaned.whatsapp,
        whatsapp_display: cleaned.whatsappDisplay,
        email: cleaned.email,
        hero_title: cleaned.heroTitle,
        hero_subtitle: cleaned.heroSubtitle,
      });
      if (error) {
        alert('Error al guardar en Supabase: ' + error.message);
        return;
      }
    }

    onSaveConfig(cleaned);
    alert('Datos guardados correctamente.');
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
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

  const handleUpdatePrice = (rowIndex: number, newPrice: string) => {
    if (!selectedModel) return;
    const nextModels = models.map((m) =>
      m.id === selectedModel.id
        ? {
            ...m,
            prices: m.prices.map((row, idx) =>
              idx === rowIndex ? { ...row, price: newPrice } : row
            ),
          }
        : m
    );
    onSaveModels(nextModels);
  };

  const handleSaveSelectedModel = async () => {
    if (!selectedModel || !supabase) {
      alert('Cambios aplicados localmente.');
      return;
    }
    const { error } = await supabase.from('catalog_models').upsert({
      id: selectedModel.id,
      sort_order: selectedModel.sortOrder,
      title: selectedModel.title,
      nav_label: selectedModel.navLabel,
      description: selectedModel.description,
      note: selectedModel.note,
      images: selectedModel.images,
      prices: selectedModel.prices,
    });
    if (error) {
      alert('Error al guardar el modelo: ' + error.message);
    } else {
      alert(`Modelo "${selectedModel.title}" actualizado en Supabase.`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 bg-ink text-white">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-brandY" />
            <h2 className="font-semibold text-base">Administración · {config.brandName}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-white/10"
            aria-label="Cerrar panel"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 bg-cream">
          {!isSupabaseConfigured && (
            <div className="mb-4 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
              <AlertCircle size={18} className="shrink-0 mt-0.5" />
              <p>
                Faltan las variables <code>APP_SUPABASE_URL</code> y{' '}
                <code>APP_SUPABASE_ANON_KEY</code> en <code>.env.local</code> (o en Vercel).
                Mientras tanto el catálogo usa los datos cargados del proyecto.
              </p>
            </div>
          )}

          {!isAuthenticated ? (
            <form
              onSubmit={handleLogin}
              className="max-w-sm mx-auto my-8 bg-white p-6 rounded-xl border border-line space-y-3"
            >
              <h3 className="text-lg font-semibold">Acceso administrador</h3>
              <p className="text-sm text-soft">Ingresá con tu usuario de Supabase.</p>
              <input
                required
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Email"
                className="w-full border border-line rounded-lg px-3 py-2 text-sm"
              />
              <input
                required
                type="password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Contraseña"
                className="w-full border border-line rounded-lg px-3 py-2 text-sm"
              />
              {authError && <p className="text-xs text-red-600">{authError}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-ink text-white py-2.5 rounded-full text-sm font-semibold hover:opacity-90 disabled:opacity-50"
              >
                {loading ? 'Ingresando...' : 'Ingresar'}
              </button>
            </form>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveTab('config')}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold ${
                      activeTab === 'config'
                        ? 'bg-ink text-white'
                        : 'bg-white border border-line text-ink'
                    }`}
                  >
                    <Settings size={14} /> Contacto y Contraseña
                  </button>
                  <button
                    onClick={() => setActiveTab('models')}
                    className={`px-3.5 py-2 rounded-full text-sm font-semibold ${
                      activeTab === 'models'
                        ? 'bg-ink text-white'
                        : 'bg-white border border-line text-ink'
                    }`}
                  >
                    Precios por modelo
                  </button>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-xs text-soft hover:text-red-700"
                >
                  <LogOut size={14} /> Cerrar sesión
                </button>
              </div>

              {activeTab === 'config' && (
                <>
                  <form
                    onSubmit={handleSaveConfig}
                    className="bg-white p-4 rounded-xl border border-line space-y-3"
                  >
                    <h3 className="font-semibold">Datos de contacto y encabezado</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label className="text-xs text-soft">
                        WhatsApp (sin +, ej: 59899160534)
                        <input
                          required
                          value={configDraft.whatsapp}
                          onChange={(e) =>
                            setConfigDraft({ ...configDraft, whatsapp: e.target.value })
                          }
                          className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                        />
                      </label>
                      <label className="text-xs text-soft">
                        WhatsApp visible en pie de página
                        <input
                          required
                          value={configDraft.whatsappDisplay}
                          onChange={(e) =>
                            setConfigDraft({ ...configDraft, whatsappDisplay: e.target.value })
                          }
                          className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                        />
                      </label>
                      <label className="text-xs text-soft">
                        Email
                        <input
                          required
                          type="email"
                          value={configDraft.email}
                          onChange={(e) =>
                            setConfigDraft({ ...configDraft, email: e.target.value })
                          }
                          className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                        />
                      </label>
                      <label className="text-xs text-soft">
                        Instagram (sin @)
                        <input
                          required
                          value={configDraft.instagram}
                          onChange={(e) =>
                            setConfigDraft({ ...configDraft, instagram: e.target.value })
                          }
                          className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                        />
                      </label>
                    </div>
                    <div className="flex justify-end pt-1">
                      <button
                        type="submit"
                        className="flex items-center gap-1.5 bg-wa text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90"
                      >
                        <Save size={15} /> Guardar datos
                      </button>
                    </div>
                  </form>

                  <form
                    onSubmit={handleChangePassword}
                    className="bg-white p-4 rounded-xl border border-line space-y-3"
                  >
                    <h3 className="font-semibold">Cambiar contraseña</h3>
                    <input
                      required
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Nueva contraseña (mín. 6 caracteres)"
                      className="w-full max-w-sm border border-line rounded-lg px-3 py-2 text-sm"
                    />
                    <div className="flex justify-end">
                      <button
                        type="submit"
                        className="bg-ink text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90"
                      >
                        Actualizar contraseña
                      </button>
                    </div>
                  </form>
                </>
              )}

              {activeTab === 'models' && selectedModel && (
                <div className="bg-white p-4 rounded-xl border border-line space-y-3">
                  <label className="block text-xs text-soft">
                    Seleccionar modelo
                    <select
                      value={selectedModel.id}
                      onChange={(e) => setSelectedModelId(e.target.value)}
                      className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink bg-white"
                    >
                      {models.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="divide-y divide-line">
                    {selectedModel.prices.map((row, idx) => (
                      <div key={row.label} className="flex items-center justify-between py-2 gap-3">
                        <span className="text-sm">
                          {row.label} <span className="text-soft">({row.width})</span>
                        </span>
                        <input
                          value={row.price}
                          onChange={(e) => handleUpdatePrice(idx, e.target.value)}
                          className="w-28 text-right border border-line rounded-lg px-2 py-1 text-sm font-semibold"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-2">
                    <button
                      type="button"
                      onClick={handleSaveSelectedModel}
                      className="flex items-center gap-1.5 bg-wa text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90"
                    >
                      <Save size={15} /> Guardar precios
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
