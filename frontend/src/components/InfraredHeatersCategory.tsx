import React from 'react';
import { ArrowRight, CheckCircle2, Flame, MessageSquare, SlidersHorizontal } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Product } from '../types';
import { getProductSeo } from '../utils/productSeo';
import { getCatalogImageUrl } from '../utils/imageUrl';

const INFRARED_SLUGS = [
  'short-wave-infrared-heaters',
  'medium-wave-infrared-heater',
  'twin-tube-carbon-infrared-heaters',
  'ceramic-infrared-panels',
  'ceramic-infrared-heaters',
  'quartz-glass-heating-elements'
];

interface InfraredHeatersCategoryProps {
  products: Product[];
  onSelectProductId?: (id: string | null) => void;
  onNavigateToTab?: (tab: 'home' | 'products' | 'contact' | 'admin') => void;
}

const getProductSummary = (product: Product): string => {
  const summaries: Record<string, string> = {
    'short-wave-infrared-heaters': 'Fast-response lamps for direct heating processes where rapid heat convergence is required.',
    'medium-wave-infrared-heater': 'Medium-wave process heaters for thermoforming, oven curing, packaging, and shrink-wrap lines.',
    'twin-tube-carbon-infrared-heaters': 'Twin-tube carbon elements for broader radiant coverage in bonding, lamination, and thermoforming.',
    'ceramic-infrared-panels': 'Glazed ceramic panels for large or shaped heating areas in forming, curing, and warming systems.',
    'ceramic-infrared-heaters': 'Individual glazed ceramic emitters for thermoforming, conveyor preheating, and heat-sealing systems.',
    'quartz-glass-heating-elements': 'Silica-glass elements for uniform medium-wave heating in packaging, warming, laboratory, and forming equipment.'
  };
  return summaries[product.slug] || product.description;
};

const getSupportedDetails = (product: Product): string[] => {
  const details: string[] = [];
  if (product.specifications?.wavelength) details.push(product.specifications.wavelength);
  if (product.specifications?.power) details.push(product.specifications.power);
  if (product.specifications?.material) details.push(product.specifications.material);
  return details.slice(0, 3);
};

export default function InfraredHeatersCategory({ products, onSelectProductId, onNavigateToTab }: InfraredHeatersCategoryProps) {
  const infraredProducts = INFRARED_SLUGS
    .map(slug => products.find(product => product.slug === slug))
    .filter(Boolean) as Product[];

  const openProduct = (product: Product) => {
    onSelectProductId?.(product.id);
    window.history.pushState({}, '', `/products/${product.slug}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Infrared Heater Manufacturer in India | Heat One Technology</title>
        <meta
          name="description"
          content="Heat One Technology supplies industrial infrared heating solutions in India, including short wave, medium wave, carbon, ceramic, panel, and quartz glass heaters for forming, drying, curing, packaging, and process heating."
        />
        <meta name="keywords" content="infrared heater manufacturer in India, industrial infrared heaters, short wave infrared heaters, medium wave infrared heaters, ceramic infrared heaters" />
        <link rel="canonical" href="https://www.heatonetechnology.live/products/infrared-heaters" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Infrared Heater Manufacturer in India | Heat One Technology" />
        <meta property="og:description" content="Industrial infrared heating solutions including short wave, medium wave, carbon, ceramic, panel, and quartz glass heaters." />
        <meta property="og:url" content="https://www.heatonetechnology.live/products/infrared-heaters" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.heatonetechnology.live/images/logo.webp" />
        <meta name="twitter:title" content="Infrared Heater Manufacturer in India | Heat One Technology" />
        <meta name="twitter:description" content="Industrial infrared heating solutions for forming, drying, curing, packaging, and process heating." />
        <meta name="twitter:image" content="https://www.heatonetechnology.live/images/logo.webp" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.heatonetechnology.live/' },
              { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.heatonetechnology.live/products' },
              { '@type': 'ListItem', position: 3, name: 'Infrared Heaters', item: 'https://www.heatonetechnology.live/products/infrared-heaters' }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Industrial Infrared Heating Solutions',
            numberOfItems: infraredProducts.length,
            itemListElement: infraredProducts.map((product, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: product.name,
              url: `https://www.heatonetechnology.live/products/${product.slug}`
            }))
          })}
        </script>
      </Helmet>

      <main className="bg-[#060608] min-h-screen text-zinc-100 py-16 px-4 md:px-8" id="infrared-category-page">
        <div className="max-w-7xl mx-auto">
          <header className="max-w-4xl mb-14">
            <div className="flex items-center gap-2 text-orange-500 font-mono text-xs uppercase tracking-wider mb-3">
              <Flame className="w-4 h-4" />
              <span>Industrial Heating Solutions</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-medium text-white uppercase tracking-tight">
              Infrared Heater Manufacturer in India
            </h1>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed mt-6 max-w-3xl">
              Heat One Technology supplies industrial infrared heating solutions for processes that require controlled radiant heat. Explore short wave, medium wave, carbon, ceramic, panel, and quartz glass formats, then compare the configuration and application details for your equipment.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="/products" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-200 hover:border-orange-500 hover:text-orange-400 transition-colors">
                Browse complete catalog <ArrowRight className="w-4 h-4" />
              </a>
              <a href="/contact" onClick={() => onNavigateToTab?.('contact')} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-orange-600 text-sm font-semibold text-white hover:bg-orange-500 transition-colors">
                Request infrared guidance <MessageSquare className="w-4 h-4" />
              </a>
              <a href="/applications/pet-preform-heating" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-200 hover:border-orange-500 hover:text-orange-400 transition-colors">
                PET preform heating guidance <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16" aria-labelledby="industrial-infrared-heating">
            <div className="lg:col-span-2 bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 id="industrial-infrared-heating" className="text-2xl font-display text-orange-400 uppercase tracking-wide mb-4">Industrial Infrared Heating Solutions</h2>
              <p className="text-zinc-300 leading-relaxed">
                Infrared heaters transfer radiant energy to a target surface or process area. In the current catalog, the available formats cover fast-response short wave lamps, medium-wave process heaters, twin-tube carbon elements, glazed ceramic emitters and panels, and quartz glass heating elements. The right choice depends on the process material, heated area, installation format, power and voltage requirements, and the heating behavior required by the equipment.
              </p>
            </div>
            <div className="bg-orange-950/20 border border-orange-500/20 rounded-xl p-6">
              <h2 className="text-lg font-display text-white uppercase tracking-wide mb-4">Where These Systems Are Used</h2>
              <ul className="space-y-3 text-sm text-zinc-300">
                {['PET preheating and bottle forming', 'Thermoforming and plastic processing', 'Paint, lacquer, and coating drying', 'Paper and textile web drying', 'Packaging and shrink-wrap lines', 'Industrial ovens and curing processes'].map(application => (
                  <li key={application} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />{application}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="infrared-heater-types">
            <div className="flex items-end justify-between gap-4 mb-6">
              <div>
                <h2 id="infrared-heater-types" className="text-2xl md:text-3xl font-display text-white uppercase tracking-wide">Types of Infrared Heaters</h2>
                <p className="text-zinc-500 text-sm mt-2">Compare the existing product formats by construction, process role, and supported applications.</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {infraredProducts.map(product => {
                const seo = getProductSeo(product);
                return (
                  <article key={product.id} className="bg-[#0b0c10] border border-zinc-900 rounded-xl overflow-hidden flex flex-col">
                    <div className="h-40 bg-zinc-950 border-b border-zinc-900 flex items-center justify-center overflow-hidden">
                      {product.imageUrl ? <img src={getCatalogImageUrl(product.imageUrl, 480)} alt={product.name} className="w-full h-full object-cover" loading="eager" decoding="async" referrerPolicy="no-referrer" /> : <Flame className="w-10 h-10 text-zinc-700" />}
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      <p className="text-sm text-zinc-400 leading-relaxed mt-3">{getProductSummary(product)}</p>
                      <ul className="mt-4 space-y-2 text-xs text-zinc-500 flex-1">
                        {getSupportedDetails(product).map(detail => <li key={detail} className="flex gap-2"><span className="text-orange-500">•</span>{detail}</li>)}
                      </ul>
                      <a href={`/products/${product.slug}`} onClick={(event) => { event.preventDefault(); openProduct(product); }} className="inline-flex items-center gap-2 text-sm text-orange-400 hover:text-orange-300 mt-5 self-start">
                        View {seo.h1} <ArrowRight className="w-4 h-4" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-16" aria-labelledby="infrared-selection-guide">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4"><SlidersHorizontal className="w-5 h-5 text-orange-500" /><h2 id="infrared-selection-guide" className="text-xl font-display text-white uppercase tracking-wide">How to Select an Infrared Heater</h2></div>
              <p className="text-sm text-zinc-400 leading-relaxed mb-5">Start with the process and target material, then compare the physical and electrical requirements shown on each product page.</p>
              <ol className="space-y-3 text-sm text-zinc-300 list-decimal pl-5">
                <li>Define the heating process, target material, and heated area.</li>
                <li>Choose the appropriate format: lamp, tube, emitter, panel, or oven system.</li>
                <li>Compare wavelength or heater type where the product specification provides it.</li>
                <li>Confirm power, voltage, dimensions, material, and installation format.</li>
                <li>Review the listed applications and request configuration guidance for custom requirements.</li>
              </ol>
            </div>
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-display text-white uppercase tracking-wide mb-4">Need Help Selecting a Solution?</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">Share the process, target material, heating area, power, voltage, dimensions, and application requirements with the Heat One Technology team.</p>
              <a href="/contact" onClick={() => onNavigateToTab?.('contact')} className="inline-flex items-center gap-2 mt-6 px-5 py-3 rounded-lg bg-orange-600 text-sm font-semibold text-white hover:bg-orange-500 transition-colors">Contact the technical team <MessageSquare className="w-4 h-4" /></a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
