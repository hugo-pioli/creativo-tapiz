import { useState, useEffect } from 'react';
import { Settings, MessageCircle, Mail, Instagram } from 'lucide-react';
import { CatalogModel, DecorativeItem, InfoItem, SiteConfig } from './types';
import {
  DEFAULT_CONFIG,
  INITIAL_MODELS,
  INITIAL_DECORATIVES,
  INITIAL_INFO,
} from './data/catalog';
import { AdminPanel } from './components/AdminPanel';
import { ContactForm } from './components/ContactForm';
import { supabase } from './lib/supabase';

export function App() {
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [models, setModels] = useState<CatalogModel[]>(INITIAL_MODELS);
  const [decoratives, setDecoratives] = useState<DecorativeItem[]>(INITIAL_DECORATIVES);
  const [infoItems, setInfoItems] = useState<InfoItem[]>(INITIAL_INFO);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedContactModel, setSelectedContactModel] = useState<string>('');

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

  const handleGoToContact = (modelTitle: string) => {
    setSelectedContactModel(modelTitle);
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Navbar superior para escritorio (web) */}
      <div className="hidden lg:block sticky top-0 z-30 bg-cream/95 backdrop-blur-md border-b border-line">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <a href="#" className="flex items-center gap-3 shrink-0">
            <img
              src="/img/logo.webp"
              alt={config.brandName}
              className="h-9 w-auto object-contain"
            />
          </a>

          <nav aria-label="Principal" className="flex items-center gap-6 text-sm font-semibold">
            <a href="#modelos" className="text-ink hover:text-wa transition-colors">
              Modelos
            </a>
            <a href="#decorativos" className="text-ink hover:text-wa transition-colors">
              Decorativos
            </a>
            <a href="#antes-de-pedir" className="text-ink hover:text-wa transition-colors">
              Antes de pedir
            </a>
            <a href="#contacto" className="text-ink hover:text-wa transition-colors">
              Contacto
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={waLink('Hola, vi el catálogo web y quiero hacer una consulta.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 bg-wa text-white px-4 py-2 rounded-full text-sm font-semibold hover:opacity-95 transition-opacity"
            >
              <MessageCircle size={15} />
              WhatsApp
            </a>
            <button
              onClick={() => setIsAdminOpen(true)}
              className="p-2 rounded-full border border-line bg-white text-soft hover:text-ink transition-colors"
              title="Administrar catálogo"
              aria-label="Administrar catálogo"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-[640px] lg:max-w-6xl mx-auto px-[18px] lg:px-6">
        {/* Header / Hero: vertical en móvil, 2 columnas en escritorio */}
        <header className="text-center lg:text-left py-6 lg:py-12 relative">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="lg:hidden absolute right-0 top-6 p-2 rounded-full border border-line bg-white text-soft hover:text-ink transition-colors"
            title="Administrar catálogo"
            aria-label="Administrar catálogo"
          >
            <Settings size={16} />
          </button>

          <div className="lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
              <img
                src="/img/logo.webp"
                alt={config.brandName}
                width={360}
                height={181}
                className="mx-auto lg:mx-0 mb-4 w-[220px] lg:w-[240px] h-auto"
              />
              <h1 className="font-semibold text-[1.5rem] lg:text-[2.25rem] leading-[1.18]">
                {config.heroTitle}
              </h1>
              <p className="text-soft text-[0.95rem] lg:text-base mt-2">{config.heroSubtitle}</p>

              <div className="hidden lg:flex flex-wrap gap-3 mt-6">
                <a
                  href="#modelos"
                  className="bg-ink text-white px-6 py-3 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  Ver modelos
                </a>
                <a
                  href="#contacto"
                  className="border border-line bg-white text-ink px-6 py-3 rounded-full text-sm font-semibold hover:border-ink transition-colors"
                >
                  Enviar consulta
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <img
                src="/img/portada.webp"
                alt="Respaldo arco en un dormitorio"
                width={1167}
                height={871}
                className="w-full h-auto rounded-[14px] lg:rounded-2xl mt-[18px] lg:mt-0 shadow-sm"
              />
            </div>
          </div>
        </header>

        {/* Índice de modelos: 2 columnas en móvil, 4 columnas en escritorio */}
        <nav
          id="modelos"
          aria-label="Modelos"
          className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-3 scroll-mt-24"
        >
          {models.map((model) => {
            const startingPrice = model.prices[0]?.price ?? '';
            return (
              <a
                key={model.id}
                href={`#${model.id}`}
                className="border border-line bg-white rounded-[10px] py-[10px] px-3 lg:py-3.5 lg:px-4 text-ink no-underline font-semibold hover:border-brandY hover:shadow-sm transition-all"
              >
                {model.navLabel}
                <span className="block font-light text-soft text-[0.9rem]">
                  desde {startingPrice}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Secciones por modelo: vertical en móvil, tarjeta de 2 columnas en escritorio */}
        <div className="space-y-4 lg:space-y-10 lg:mt-10">
          {models.map((model, index) => {
            const isTwoColImgs = model.images.length >= 2;
            const consultMsg = `Hola, quiero consultar por el modelo ${model.title}.`;
            const reverseDesktop = index % 2 === 1;

            return (
              <section
                key={model.id}
                id={model.id}
                className="pt-[42px] lg:pt-0 lg:bg-white lg:border lg:border-line lg:rounded-2xl lg:p-8 lg:shadow-sm scroll-mt-24"
              >
                <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start">
                  {/* Columna de fotos */}
                  <div
                    className={`lg:col-span-6 ${
                      reverseDesktop ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <div
                      className={`grid gap-[10px] my-[14px] lg:my-0 ${
                        isTwoColImgs ? 'grid-cols-2 items-end' : 'grid-cols-1'
                      }`}
                    >
                      {model.images.map((img) => (
                        <figure key={img.src}>
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="w-full h-auto rounded-[12px] object-cover"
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
                  </div>

                  {/* Columna de info, tabla y botones */}
                  <div
                    className={`lg:col-span-6 flex flex-col ${
                      reverseDesktop ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <h2 className="font-semibold text-[1.6rem] lg:text-[1.75rem] mb-[6px] border-l-[5px] border-brandY pl-[10px]">
                      {model.title}
                    </h2>
                    <p className="font-light leading-[1.5] text-ink/90">{model.description}</p>
                    <p className="text-soft text-[0.9rem] mt-3">{model.note}</p>

                    <table className="w-full border-collapse mt-[6px] mb-[18px]">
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
                              {row.label}{' '}
                              <span className="text-soft text-[0.9rem]">{row.width}</span>
                            </td>
                            <td className="py-[9px] px-1 border-b border-line text-right font-semibold tabular-nums">
                              {row.price}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>

                    <div className="flex flex-col sm:flex-row gap-2.5 mt-auto">
                      <a
                        href={waLink(consultMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 text-center bg-wa text-white no-underline font-semibold rounded-full py-[13px] px-5 hover:opacity-95 transition-opacity"
                      >
                        Consultar por WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => handleGoToContact(model.title)}
                        className="flex-1 text-center border border-line bg-white text-ink font-semibold rounded-full py-[11px] px-5 text-[0.9rem] hover:border-ink transition-colors"
                      >
                        Consultar por Email
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Sección Decorativos */}
        <section
          id="decorativos"
          className="pt-[42px] lg:mt-10 lg:bg-white lg:border lg:border-line lg:rounded-2xl lg:p-8 lg:shadow-sm scroll-mt-24"
        >
          <div className="lg:flex lg:items-end lg:justify-between lg:gap-6 mb-4">
            <div>
              <h2 className="font-semibold text-[1.6rem] mb-[6px] border-l-[5px] border-brandY pl-[10px]">
                Decorativos
              </h2>
              <p className="font-light leading-[1.5]">
                Almohadones de 30×50 o 40×40 cm, con costura fija (la funda no es desmontable).
              </p>
            </div>
            <div className="hidden lg:flex gap-2.5 shrink-0">
              <a
                href={waLink('Hola, quiero consultar por los almohadones decorativos.')}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-wa text-white no-underline font-semibold rounded-full py-2.5 px-5 text-sm hover:opacity-95 transition-opacity"
              >
                Consultar por WhatsApp
              </a>
              <button
                type="button"
                onClick={() => handleGoToContact('Decorativos (Almohadones)')}
                className="border border-line bg-white text-ink font-semibold rounded-full py-2.5 px-5 text-sm hover:border-ink transition-colors"
              >
                Consultar por Email
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 items-end gap-[10px] lg:gap-6 my-[14px]">
            {decoratives.map((item) => (
              <figure key={item.id} className="bg-cream/60 rounded-xl p-2 lg:p-4 border border-line/60">
                <img
                  src={item.imageUrl}
                  alt={item.altText}
                  className="w-full h-auto rounded-[10px]"
                  loading="lazy"
                />
                <figcaption className="text-center text-soft text-[0.95rem] pt-2.5">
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
            className="lg:hidden block text-center bg-wa text-white no-underline font-semibold rounded-full py-[13px] hover:opacity-95 transition-opacity"
          >
            Consultar por WhatsApp
          </a>
        </section>

        {/* Antes de pedir + Formulario de Contacto: apilado en móvil, 2 columnas en escritorio */}
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start pt-[42px] lg:pt-12">
          <section id="antes-de-pedir" className="lg:col-span-5 scroll-mt-24">
            <h2 className="font-semibold text-[1.6rem] mb-[6px] border-l-[5px] border-brandY pl-[10px]">
              Antes de pedir
            </h2>
            <div>
              {infoItems.map((item) => (
                <div key={item.id} className="py-3 border-b border-line">
                  <b className="block font-semibold">{item.title}</b>
                  <span className="font-light text-ink/90">{item.body}</span>
                </div>
              ))}
            </div>
          </section>

          <section id="contacto" className="pt-[42px] lg:pt-0 lg:col-span-7 scroll-mt-24">
            <h2 className="font-semibold text-[1.6rem] mb-4 border-l-[5px] border-brandY pl-[10px] lg:hidden">
              Contacto
            </h2>
            <ContactForm
              config={config}
              models={models}
              preselectedModel={selectedContactModel}
            />
          </section>
        </div>

        {/* Footer */}
        <footer className="text-center text-soft pt-[34px] pb-8 lg:pb-12 lg:mt-12 lg:border-t lg:border-line">
          Consultas y pedidos por WhatsApp
          <br />
          <b className="font-semibold text-ink">{config.whatsappDisplay}</b>
          <div className="mt-3 text-sm flex flex-wrap justify-center gap-4">
            <a
              href={`https://instagram.com/${config.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink flex items-center gap-1 underline underline-offset-2"
            >
              <Instagram size={14} /> @{config.instagram}
            </a>
            <a
              href={`mailto:${config.email}`}
              className="hover:text-ink flex items-center gap-1 underline underline-offset-2"
            >
              <Mail size={14} /> {config.email}
            </a>
          </div>
        </footer>
      </main>

      {/* Botón flotante de WhatsApp solo en móvil/tablet */}
      <a
        href={waLink('Hola, vi el catálogo y quiero hacer una consulta.')}
        target="_blank"
        rel="noopener noreferrer"
        className="lg:hidden fixed left-[18px] right-[18px] bottom-[14px] max-w-[604px] mx-auto block text-center bg-wa text-white no-underline font-semibold rounded-full py-[13px] shadow-[0_6px_20px_rgba(0,0,0,0.25)] hover:opacity-95 transition-opacity"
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
