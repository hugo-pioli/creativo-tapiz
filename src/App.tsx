import { useState, useEffect } from 'react';
import { Settings } from 'lucide-react';
import { CatalogModel, DecorativeItem, InfoItem, SiteConfig } from './types';
import {
  DEFAULT_CONFIG,
  INITIAL_MODELS,
  INITIAL_DECORATIVES,
  INITIAL_INFO,
} from './data/catalog';
import { AdminPanel } from './components/AdminPanel';
import { supabase } from './lib/supabase';

export function App() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [models, setModels] = useState<CatalogModel[]>(INITIAL_MODELS);
  const [decoratives, setDecoratives] = useState<DecorativeItem[]>(INITIAL_DECORATIVES);
  const [infoItems, setInfoItems] = useState<InfoItem[]>(INITIAL_INFO);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    async function loadFromSupabase() {
      if (!supabase) return;

      const [cfgRes, modelsRes, decoRes, infoRes] = await Promise.all([
        supabase.from('site_config').select('*').eq('id', 1).maybeSingle(),
        supabase.from('catalog_models').select('*').order('sort_order', { ascending: true }),
        supabase.from('catalog_decoratives').select('*').order('sort_order', { ascending: true }),
        supabase.from('catalog_info').select('*').order('sort_order', { ascending: true }),
      ]);

      if (cfgRes.data) {
        setConfig({
          brandName: cfgRes.data.brand_name,
          instagram: cfgRes.data.instagram,
          whatsapp: cfgRes.data.whatsapp,
          whatsappDisplay: cfgRes.data.whatsapp_display,
          email: cfgRes.data.email,
          heroTitle: cfgRes.data.hero_title,
          heroSubtitle: cfgRes.data.hero_subtitle,
        });
      }

      if (modelsRes.data && modelsRes.data.length > 0) {
        setModels(
          modelsRes.data.map((m) => ({
            id: m.id,
            sortOrder: m.sort_order,
            title: m.title,
            navLabel: m.nav_label,
            description: m.description,
            note: m.note,
            images: m.images,
            prices: m.prices,
          }))
        );
      }

      if (decoRes.data && decoRes.data.length > 0) {
        setDecoratives(
          decoRes.data.map((d) => ({
            id: d.id,
            sortOrder: d.sort_order,
            title: d.title,
            priceText: d.price_text,
            imageUrl: d.image_url,
            altText: d.alt_text,
          }))
        );
      }

      if (infoRes.data && infoRes.data.length > 0) {
        setInfoItems(
          infoRes.data.map((i) => ({
            id: i.id,
            sortOrder: i.sort_order,
            title: i.title,
            body: i.body,
          }))
        );
      }
    }

    loadFromSupabase();
  }, []);

  const waLink = (text: string) =>
    `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;

  const mailLink = (subject: string, body: string) =>
    `mailto:${config.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return (
    <>
      <main className="max-w-[640px] mx-auto px-[18px]">
        {/* Header idéntico al catálogo */}
        <header className="text-center py-6 relative">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="absolute right-0 top-6 p-2 rounded-full border border-line bg-white text-soft hover:text-ink transition-colors"
            title="Administrar catálogo"
            aria-label="Administrar catálogo"
          >
            <Settings size={16} />
          </button>

          <img
            src="/img/logo.webp"
            alt={config.brandName}
            width={360}
            height={181}
            className="mx-auto mb-4 w-[220px] h-auto"
          />
          <h1 className="font-semibold text-[1.5rem] leading-[1.2]">{config.heroTitle}</h1>
          <p className="text-soft text-[0.9rem] mt-1">{config.heroSubtitle}</p>
          <img
            src="/img/portada.webp"
            alt="Respaldo arco en un dormitorio"
            width={1167}
            height={871}
            className="w-full h-auto rounded-[14px] mt-[18px]"
          />
        </header>

        {/* Índice de modelos */}
        <nav aria-label="Modelos" className="grid grid-cols-2 gap-2">
          {models.map((model) => {
            const startingPrice = model.prices[0]?.price ?? '';
            return (
              <a
                key={model.id}
                href={`#${model.id}`}
                className="border border-line bg-white rounded-[10px] py-[10px] px-3 text-ink no-underline font-semibold hover:border-brandY transition-colors"
              >
                {model.navLabel}
                <span className="block font-light text-soft text-[0.9rem]">
                  desde {startingPrice}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Secciones por modelo */}
        {models.map((model) => {
          const isTwoCol = model.images.length >= 2;
          const consultMsg = `Hola, quiero consultar por el modelo ${model.title}.`;
          return (
            <section key={model.id} id={model.id} className="pt-[42px]">
              <h2 className="font-semibold text-[1.6rem] mb-[6px] border-l-[5px] border-brandY pl-[10px]">
                {model.title}
              </h2>
              <p className="font-light leading-[1.5]">{model.description}</p>

              <div
                className={`grid gap-[10px] my-[14px] ${
                  isTwoCol ? 'grid-cols-2 items-end' : 'grid-cols-1'
                }`}
              >
                {model.images.map((img) => (
                  <figure key={img.src}>
                    <img
                      src={img.src}
                      alt={img.alt}
                      className="w-full h-auto rounded-[12px]"
                      loading="lazy"
                    />
                    {img.caption && (
                      <figcaption className="text-center text-soft text-[0.95rem] pt-[6px]">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>

              <p className="text-soft text-[0.9rem]">{model.note}</p>

              <table className="w-full border-collapse mt-[6px] mb-[14px]">
                <thead>
                  <tr>
                    <th className="py-[9px] px-1 border-b border-line text-left font-semibold">
                      Medida
                    </th>
                    <th className="py-[9px] px-1 border-b border-line text-right font-semibold">
                      Precio
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {model.prices.map((row) => (
                    <tr key={`${model.id}-${row.label}`}>
                      <td className="py-[9px] px-1 border-b border-line text-left">
                        {row.label} <span className="text-soft text-[0.9rem]">{row.width}</span>
                      </td>
                      <td className="py-[9px] px-1 border-b border-line text-right font-semibold tabular-nums">
                        {row.price}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex flex-col gap-2">
                <a
                  href={waLink(consultMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-wa text-white no-underline font-semibold rounded-full py-[13px] hover:opacity-95 transition-opacity"
                >
                  Consultar por WhatsApp
                </a>
                <a
                  href={mailLink(`Consulta: ${model.title}`, consultMsg)}
                  className="block text-center border border-line bg-white text-ink no-underline font-semibold rounded-full py-[10px] text-[0.9rem] hover:border-ink transition-colors"
                >
                  Consultar por Email
                </a>
              </div>
            </section>
          );
        })}

        {/* Sección Decorativos */}
        <section id="decorativos" className="pt-[42px]">
          <h2 className="font-semibold text-[1.6rem] mb-[6px] border-l-[5px] border-brandY pl-[10px]">
            Decorativos
          </h2>
          <p className="font-light leading-[1.5]">
            Almohadones de 30×50 o 40×40 cm, con costura fija (la funda no es desmontable).
          </p>

          <div className="grid grid-cols-2 items-end gap-[10px] my-[14px]">
            {decoratives.map((item) => (
              <figure key={item.id}>
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  className="w-full h-auto rounded-[12px]"
                  loading="lazy"
                />
                <figcaption className="text-center text-soft text-[0.95rem] pt-[6px]">
                  <b className="font-semibold text-ink">{item.title}</b>
                  <br />
                  {item.priceText}
                </figcaption>
              </figure>
            ))}
          </div>

          <a
            href={waLink('Hola, quiero consultar por los almohadones decorativos.')}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-center bg-wa text-white no-underline font-semibold rounded-full py-[13px] hover:opacity-95 transition-opacity"
          >
            Consultar por WhatsApp
          </a>
        </section>

        {/* Antes de pedir */}
        <section className="pt-[42px]">
          <h2 className="font-semibold text-[1.6rem] mb-[6px] border-l-[5px] border-brandY pl-[10px]">
            Antes de pedir
          </h2>
          <div>
            {infoItems.map((item) => (
              <div key={item.id} className="py-3 border-b border-line">
                <b className="block font-semibold">{item.title}</b>
                <span className="font-light">{item.body}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-soft pt-[34px] pb-[10px]">
          Consultas y pedidos por WhatsApp
          <br />
          <b className="font-semibold text-ink">{config.whatsappDisplay}</b>
          <div className="mt-2 text-sm flex justify-center gap-4">
            <a
              href={`https://instagram.com/${config.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink underline underline-offset-2"
            >
              @{config.instagram}
            </a>
            <a href={`mailto:${config.email}`} className="hover:text-ink underline underline-offset-2">
              {config.email}
            </a>
          </div>
        </footer>
      </main>

      {/* Botón flotante de WhatsApp */}
      <a
        href={waLink('Hola, vi el catálogo y quiero hacer una consulta.')}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed left-[18px] right-[18px] bottom-[14px] max-w-[604px] mx-auto block text-center bg-wa text-white no-underline font-semibold rounded-full py-[13px] shadow-[0_6px_20px_rgba(0,0,0,0.25)] hover:opacity-95 transition-opacity"
      >
        Consultar por WhatsApp
      </a>

      <AdminPanel
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        config={config}
        onSaveConfig={setConfig}
        models={models}
        onSaveModels={setModels}
      />
    </>
  );
}

export default App;
