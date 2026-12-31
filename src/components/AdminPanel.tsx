import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  Lock,
  Settings,
  LogOut,
  AlertCircle,
  Plus,
  Trash2,
  Edit2,
  Database,
  ArrowLeft,
} from 'lucide-react';
import { CatalogModel, ModelImage, PriceRow, SiteConfig } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  INITIAL_MODELS,
  INITIAL_DECORATIVES,
  INITIAL_INFO,
  DEFAULT_CONFIG,
} from '../data/catalog';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  config: SiteConfig;
  onSaveConfig: (config: SiteConfig) => void;
  models: CatalogModel[];
  onSaveModels: (models: CatalogModel[]) => void;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || `modelo-${Date.now()}`;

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
  const [syncing, setSyncing] = useState(false);
  const [activeTab, setActiveTab] = useState<'models' | 'config'>('models');
  const [configDraft, setConfigDraft] = useState<SiteConfig>(config);
  const [editingModel, setEditingModel] = useState<CatalogModel | null>(null);
  const [isNewModel, setIsNewModel] = useState(false);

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
    setEditingModel(null);
  };

  const handleSeedDatabase = async () => {
    if (!supabase) {
      alert('Supabase no está configurado en las variables de entorno.');
      return;
    }
    if (
      !window.confirm(
        '¿Querés cargar/actualizar todos los datos iniciales del catálogo (modelos, decorativos, info y contacto) en tu base de datos de Supabase?'
      )
    ) {
      return;
    }
    setSyncing(true);
    try {
      const cfgPayload = {
        id: 1,
        brand_name: config.brandName || DEFAULT_CONFIG.brandName,
        instagram: config.instagram || DEFAULT_CONFIG.instagram,
        whatsapp: config.whatsapp || DEFAULT_CONFIG.whatsapp,
        whatsapp_display: config.whatsappDisplay || DEFAULT_CONFIG.whatsappDisplay,
        email: config.email || DEFAULT_CONFIG.email,
        hero_title: config.heroTitle || DEFAULT_CONFIG.heroTitle,
        hero_subtitle: config.heroSubtitle || DEFAULT_CONFIG.heroSubtitle,
      };
      const modelsPayload = INITIAL_MODELS.map((m) => ({
        id: m.id,
        sort_order: m.sortOrder,
        title: m.title,
        nav_label: m.navLabel,
        description: m.description,
        note: m.note,
        images: m.images,
        prices: m.prices,
      }));
      const decoPayload = INITIAL_DECORATIVES.map((d) => ({
        id: d.id,
        sort_order: d.sortOrder,
        title: d.title,
        price_text: d.priceText,
        image_url: d.imageUrl,
        alt_text: d.altText,
      }));
      const infoPayload = INITIAL_INFO.map((i) => ({
        id: i.id,
        sort_order: i.sortOrder,
        title: i.title,
        body: i.body,
      }));

      const [r1, r2, r3, r4] = await Promise.all([
        supabase.from('site_config').upsert(cfgPayload),
        supabase.from('catalog_models').upsert(modelsPayload),
        supabase.from('catalog_decoratives').upsert(decoPayload),
        supabase.from('catalog_info').upsert(infoPayload),
      ]);

      const firstErr = r1.error || r2.error || r3.error || r4.error;
      if (firstErr) {
        alert('Error al sincronizar: ' + firstErr.message);
      } else {
        onSaveModels(INITIAL_MODELS);
        alert('¡Catálogo inicial cargado correctamente en Supabase!');
      }
    } finally {
      setSyncing(false);
    }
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
    alert('Datos de contacto guardados correctamente.');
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

  const startNewModel = () => {
    const nextOrder = models.length > 0 ? Math.max(...models.map((m) => m.sortOrder)) + 1 : 1;
    setEditingModel({
      id: '',
      sortOrder: nextOrder,
      title: '',
      navLabel: '',
      description: 'Aéreo para colgar de 60 cm de altura, o entero hasta el piso de 1,20 m.',
      note: 'Tapizado Easy Clean',
      images: [{ src: '/img/portada.webp', alt: 'Nuevo modelo', caption: '' }],
      prices: [
        { label: '1 plaza', width: '0,90 m', price: '$5.990' },
        { label: 'Plaza y media', width: '1,10 m', price: '$6.990' },
        { label: 'Dos plazas', width: '1,40 m', price: '$7.990' },
        { label: 'Queen', width: '1,60 m', price: '$8.990' },
        { label: 'King', width: '1,80 m', price: '$9.990' },
        { label: 'Extra king', width: '2,00 m', price: '$10.990' },
      ],
    });
    setIsNewModel(true);
  };

  const startEditModel = (model: CatalogModel) => {
    setEditingModel(JSON.parse(JSON.stringify(model)));
    setIsNewModel(false);
  };

  const handleSaveModel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingModel) return;

    const finalId = editingModel.id.trim() || slugify(editingModel.navLabel || editingModel.title);
    const cleanedModel: CatalogModel = {
      ...editingModel,
      id: finalId,
      navLabel: editingModel.navLabel.trim() || editingModel.title.trim(),
      images: editingModel.images.filter((img) => img.src.trim() !== ''),
      prices: editingModel.prices.filter((p) => p.label.trim() !== '' && p.price.trim() !== ''),
    };

    if (cleanedModel.images.length === 0) {
      alert('Agregá al menos una imagen con su ruta o URL.');
      return;
    }

    if (supabase) {
      const { error } = await supabase.from('catalog_models').upsert({
        id: cleanedModel.id,
        sort_order: cleanedModel.sortOrder,
        title: cleanedModel.title,
        nav_label: cleanedModel.navLabel,
        description: cleanedModel.description,
        note: cleanedModel.note,
        images: cleanedModel.images,
        prices: cleanedModel.prices,
      });
      if (error) {
        alert('Error al guardar en Supabase: ' + error.message);
        return;
      }
    }

    const exists = models.some((m) => m.id === cleanedModel.id);
    const nextModels = (
      exists
        ? models.map((m) => (m.id === cleanedModel.id ? cleanedModel : m))
        : [...models, cleanedModel]
    ).sort((a, b) => a.sortOrder - b.sortOrder);

    onSaveModels(nextModels);
    setEditingModel(null);
    setIsNewModel(false);
    alert(`Modelo "${cleanedModel.title}" guardado correctamente.`);
  };

  const handleDeleteModel = async (model: CatalogModel) => {
    if (!window.confirm(`¿Seguro que querés eliminar el modelo "${model.title}"?`)) return;

    if (supabase) {
      const { error } = await supabase.from('catalog_models').delete().eq('id', model.id);
      if (error) {
        alert('Error al eliminar en Supabase: ' + error.message);
        return;
      }
    }

    onSaveModels(models.filter((m) => m.id !== model.id));
  };

  const updateImage = (idx: number, field: keyof ModelImage, value: string) => {
    if (!editingModel) return;
    const nextImages = editingModel.images.map((img, i) =>
      i === idx ? { ...img, [field]: value } : img
    );
    setEditingModel({ ...editingModel, images: nextImages });
  };

  const addImage = () => {
    if (!editingModel) return;
    setEditingModel({
      ...editingModel,
      images: [...editingModel.images, { src: '', alt: editingModel.title, caption: '' }],
    });
  };

  const removeImage = (idx: number) => {
    if (!editingModel) return;
    setEditingModel({
      ...editingModel,
      images: editingModel.images.filter((_, i) => i !== idx),
    });
  };

  const updatePrice = (idx: number, field: keyof PriceRow, value: string) => {
    if (!editingModel) return;
    const nextPrices = editingModel.prices.map((row, i) =>
      i === idx ? { ...row, [field]: value } : row
    );
    setEditingModel({ ...editingModel, prices: nextPrices });
  };

  const addPrice = () => {
    if (!editingModel) return;
    setEditingModel({
      ...editingModel,
      prices: [...editingModel.prices, { label: '', width: '', price: '' }],
    });
  };

  const removePrice = (idx: number) => {
    if (!editingModel) return;
    setEditingModel({
      ...editingModel,
      prices: editingModel.prices.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 bg-ink text-white">
          <div className="flex items-center gap-2">
            <Lock size={16} className="text-brandY" />
            <h2 className="font-semibold text-base">Administración · {config.brandName}</h2>
          </div>
          <button
            onClick={() => {
              setEditingModel(null);
              onClose();
            }}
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
              {/* Barra de pestañas */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => {
                      setActiveTab('models');
                      setEditingModel(null);
                    }}
                    className={`px-3.5 py-2 rounded-full text-sm font-semibold ${
                      activeTab === 'models'
                        ? 'bg-ink text-white'
                        : 'bg-white border border-line text-ink'
                    }`}
                  >
                    Modelos y Precios ({models.length})
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab('config');
                      setEditingModel(null);
                    }}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-semibold ${
                      activeTab === 'config'
                        ? 'bg-ink text-white'
                        : 'bg-white border border-line text-ink'
                    }`}
                  >
                    <Settings size={14} /> Contacto y Contraseña
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleSeedDatabase}
                    disabled={syncing}
                    className="flex items-center gap-1 text-xs font-semibold text-wa hover:underline disabled:opacity-50"
                    title="Carga los 8 modelos, decorativos y condiciones en Supabase"
                  >
                    <Database size={14} />
                    {syncing ? 'Cargando...' : 'Cargar catálogo en BD'}
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1 text-xs text-soft hover:text-red-700"
                  >
                    <LogOut size={14} /> Salir
                  </button>
                </div>
              </div>

              {/* Lista de Modelos */}
              {activeTab === 'models' && !editingModel && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-soft">
                      Editá precios, textos o fotos, o agregá un modelo nuevo.
                    </p>
                    <button
                      type="button"
                      onClick={startNewModel}
                      className="flex items-center gap-1.5 bg-wa text-white px-4 py-2 rounded-full text-sm font-semibold hover:opacity-95"
                    >
                      <Plus size={15} /> Nuevo modelo
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {models.map((m) => (
                      <div
                        key={m.id}
                        className="flex items-center justify-between gap-3 bg-white border border-line rounded-xl p-3"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={m.images[0]?.src || '/img/portada.webp'}
                            alt={m.title}
                            className="w-12 h-12 rounded-lg object-cover bg-cream shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-sm truncate">
                              #{m.sortOrder} · {m.title}
                            </p>
                            <p className="text-xs text-soft truncate">
                              desde {m.prices[0]?.price || '—'} · {m.prices.length} medidas
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditModel(m)}
                            className="p-2 rounded-lg border border-line text-ink hover:bg-cream"
                            title="Editar modelo"
                          >
                            <Edit2 size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteModel(m)}
                            className="p-2 rounded-lg border border-line text-red-600 hover:bg-red-50"
                            title="Eliminar modelo"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Editor de Modelo (Crear / Editar) */}
              {activeTab === 'models' && editingModel && (
                <form
                  onSubmit={handleSaveModel}
                  className="bg-white border border-line rounded-xl p-4 sm:p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setEditingModel(null)}
                      className="flex items-center gap-1 text-xs font-semibold text-soft hover:text-ink"
                    >
                      <ArrowLeft size={14} /> Volver a la lista
                    </button>
                    <span className="text-xs font-semibold text-wa">
                      {isNewModel ? 'Nuevo modelo' : `Editando: ${editingModel.id}`}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="text-xs text-soft sm:col-span-2">
                      Título del modelo *
                      <input
                        required
                        value={editingModel.title}
                        onChange={(e) =>
                          setEditingModel({ ...editingModel, title: e.target.value })
                        }
                        placeholder="Ej: Respaldo Venecia"
                        className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                      />
                    </label>
                    <label className="text-xs text-soft">
                      Orden
                      <input
                        required
                        type="number"
                        value={editingModel.sortOrder}
                        onChange={(e) =>
                          setEditingModel({
                            ...editingModel,
                            sortOrder: Number(e.target.value) || 0,
                          })
                        }
                        className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                      />
                    </label>
                    <label className="text-xs text-soft sm:col-span-2">
                      Nombre corto en el menú (nav)
                      <input
                        value={editingModel.navLabel}
                        onChange={(e) =>
                          setEditingModel({ ...editingModel, navLabel: e.target.value })
                        }
                        placeholder="Ej: Venecia"
                        className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                      />
                    </label>
                    <label className="text-xs text-soft">
                      Nota / Tela
                      <input
                        value={editingModel.note}
                        onChange={(e) =>
                          setEditingModel({ ...editingModel, note: e.target.value })
                        }
                        placeholder="Tapizado Easy Clean"
                        className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                      />
                    </label>
                  </div>

                  <label className="block text-xs text-soft">
                    Descripción *
                    <textarea
                      required
                      rows={2}
                      value={editingModel.description}
                      onChange={(e) =>
                        setEditingModel({ ...editingModel, description: e.target.value })
                      }
                      className="mt-1 w-full border border-line rounded-lg px-3 py-2 text-sm text-ink"
                    />
                  </label>

                  {/* Imágenes */}
                  <div className="space-y-2 border-t border-line pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wide text-soft">
                        Fotos del modelo
                      </span>
                      <button
                        type="button"
                        onClick={addImage}
                        className="text-xs font-semibold text-wa flex items-center gap-1 hover:underline"
                      >
                        <Plus size={13} /> Agregar foto
                      </button>
                    </div>
                    {editingModel.images.map((img, idx) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                        <input
                          required
                          value={img.src}
                          onChange={(e) => updateImage(idx, 'src', e.target.value)}
                          placeholder="/img/modelo.webp o https://..."
                          className="sm:col-span-6 border border-line rounded-lg px-2.5 py-1.5 text-xs"
                        />
                        <input
                          value={img.alt}
                          onChange={(e) => updateImage(idx, 'alt', e.target.value)}
                          placeholder="Texto alt"
                          className="sm:col-span-3 border border-line rounded-lg px-2.5 py-1.5 text-xs"
                        />
                        <input
                          value={img.caption || ''}
                          onChange={(e) => updateImage(idx, 'caption', e.target.value)}
                          placeholder="Epígrafe (opc.)"
                          className="sm:col-span-2 border border-line rounded-lg px-2.5 py-1.5 text-xs"
                        />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="sm:col-span-1 p-1.5 text-red-600 hover:bg-red-50 rounded-lg flex justify-center"
                          title="Quitar foto"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Precios */}
                  <div className="space-y-2 border-t border-line pt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wide text-soft">
                        Medidas y precios
                      </span>
                      <button
                        type="button"
                        onClick={addPrice}
                        className="text-xs font-semibold text-wa flex items-center gap-1 hover:underline"
                      >
                        <Plus size={13} /> Agregar medida
                      </button>
                    </div>
                    {editingModel.prices.map((row, idx) => (
                      <div key={idx} className="grid grid-cols-12 gap-2 items-center">
                        <input
                          required
                          value={row.label}
                          onChange={(e) => updatePrice(idx, 'label', e.target.value)}
                          placeholder="Ej: Queen"
                          className="col-span-5 border border-line rounded-lg px-2.5 py-1.5 text-xs"
                        />
                        <input
                          value={row.width}
                          onChange={(e) => updatePrice(idx, 'width', e.target.value)}
                          placeholder="Ej: 1,60 m"
                          className="col-span-3 border border-line rounded-lg px-2.5 py-1.5 text-xs"
                        />
                        <input
                          required
                          value={row.price}
                          onChange={(e) => updatePrice(idx, 'price', e.target.value)}
                          placeholder="Ej: $8.990"
                          className="col-span-3 border border-line rounded-lg px-2.5 py-1.5 text-xs font-semibold text-right"
                        />
                        <button
                          type="button"
                          onClick={() => removePrice(idx)}
                          className="col-span-1 p-1.5 text-red-600 hover:bg-red-50 rounded-lg flex justify-center"
                          title="Quitar medida"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end gap-2 pt-2 border-t border-line">
                    <button
                      type="button"
                      onClick={() => setEditingModel(null)}
                      className="px-4 py-2 rounded-full text-sm border border-line text-ink"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-1.5 bg-wa text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-95"
                    >
                      <Save size={15} /> Guardar modelo
                    </button>
                  </div>
                </form>
              )}

              {/* Contacto y Contraseña */}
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
                        Email receptor de consultas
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
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
