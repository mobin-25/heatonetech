import React from 'react';
import { ArrowRight, CheckCircle2, Flame, MessageSquare, SlidersHorizontal } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Product } from '../types';

interface ThermoformingApplicationProps {
  products: Product[];
  onNavigateToTab?: (tab: 'home' | 'products' | 'contact' | 'admin') => void;
}

const PRIMARY_SLUGS = [
  'medium-wave-infrared-heater',
  'twin-tube-carbon-infrared-heaters',
  'ceramic-infrared-heaters',
  'quartz-glass-heating-elements'
];

const RELATED_SLUG = 'ceramic-infrared-panels';

const productSummaries: Record<string, string> = {
  'medium-wave-infrared-heater': 'A medium-wave process heater explicitly listed for plastic packaging thermoforming.',
  'twin-tube-carbon-infrared-heaters': 'A twin-tube carbon format listed for large-scale automotive thermoforming platforms.',
  'ceramic-infrared-heaters': 'Glazed ceramic modules explicitly listed for plastic thermoforming and compounding ovens.',
  'quartz-glass-heating-elements': 'Silica-glass elements explicitly listed for plastic thermoforming ovens.',
  'ceramic-infrared-panels': 'A related ceramic panel option supported by vacuum-forming and deep-draw pressure-molding applications.'
};

const getProductDetails = (product: Product): string[] => [
  product.specifications.power,
  product.specifications.voltage,
  product.specifications.heatedLength,
  product.specifications.wavelength,
  product.specifications.material
].filter(Boolean).slice(0, 4);

export default function ThermoformingApplication({ products, onNavigateToTab }: ThermoformingApplicationProps) {
  const primaryProducts = PRIMARY_SLUGS
    .map(slug => products.find(product => product.slug === slug))
    .filter(Boolean) as Product[];
  const relatedProduct = products.find(product => product.slug === RELATED_SLUG);
  const linkedProducts = relatedProduct ? [...primaryProducts, relatedProduct] : primaryProducts;

  return (
    <>
      <Helmet>
        <title>Infrared Heaters for Thermoforming | Heat One Technology</title>
        <meta
          name="description"
          content="Explore infrared heating solutions for plastic thermoforming, including medium-wave, twin-tube carbon, ceramic, quartz glass, and panel formats supported by Heat One Technology."
        />
        <link rel="canonical" href="https://www.heatonetechnology.live/applications/thermoforming" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Infrared Heaters for Thermoforming | Heat One Technology" />
        <meta property="og:description" content="Infrared heating solutions for plastic thermoforming, with medium-wave, carbon, ceramic, quartz glass, and related panel formats." />
        <meta property="og:url" content="https://www.heatonetechnology.live/applications/thermoforming" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://www.heatonetechnology.live/images/logo.webp" />
        <meta name="twitter:title" content="Infrared Heaters for Thermoforming | Heat One Technology" />
        <meta name="twitter:description" content="Infrared heating solutions for plastic thermoforming and related forming applications." />
        <meta name="twitter:image" content="https://www.heatonetechnology.live/images/logo.webp" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.heatonetechnology.live/' },
              { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.heatonetechnology.live/products' },
              { '@type': 'ListItem', position: 3, name: 'Infrared Heaters', item: 'https://www.heatonetechnology.live/products/infrared-heaters' },
              { '@type': 'ListItem', position: 4, name: 'Thermoforming', item: 'https://www.heatonetechnology.live/applications/thermoforming' }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Infrared Heaters for Thermoforming',
            url: 'https://www.heatonetechnology.live/applications/thermoforming',
            description: 'Application guidance for infrared heating solutions used in plastic thermoforming and related forming processes.'
          })}
        </script>
      </Helmet>

      <main className="bg-[#060608] min-h-screen text-zinc-100 py-16 px-4 md:px-8" id="thermoforming-application-page">
        <div className="max-w-7xl mx-auto">
          <header className="max-w-4xl mb-14">
            <div className="flex items-center gap-2 text-orange-500 font-mono text-xs uppercase tracking-wider mb-3">
              <Flame className="w-4 h-4" />
              <span>Application Guidance</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-medium text-white uppercase tracking-tight">Infrared Heaters for Thermoforming</h1>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed mt-6 max-w-3xl">
              Heat One Technology lists several infrared heating formats for plastic thermoforming, thermoforming ovens, and related forming equipment. Use the process requirements and supported product data below to identify which heater format deserves a closer technical review.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="/products" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-200 hover:border-orange-500 hover:text-orange-400 transition-colors">Browse complete catalog <ArrowRight className="w-4 h-4" /></a>
              <a href="/products/infrared-heaters" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-orange-600 text-sm font-semibold text-white hover:bg-orange-500 transition-colors">Explore infrared heating solutions <ArrowRight className="w-4 h-4" /></a>
            </div>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16" aria-labelledby="thermoforming-overview">
            <div className="lg:col-span-2 bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 id="thermoforming-overview" className="text-2xl font-display text-orange-400 uppercase tracking-wide mb-4">Overview: Infrared Heating for Thermoforming</h2>
              <p className="text-zinc-300 leading-relaxed">
                Thermoforming uses heat to prepare plastic material for forming over or into a tool. The current catalog explicitly connects medium-wave, twin-tube carbon, ceramic, and quartz glass heating formats with thermoforming or thermoforming-oven applications. The appropriate choice depends on the heated area, heater format, electrical requirements, installation dimensions, and the product configuration being considered.
              </p>
            </div>
            <div className="bg-orange-950/20 border border-orange-500/20 rounded-xl p-6">
              <h2 className="text-lg font-display text-white uppercase tracking-wide mb-4">Process Considerations</h2>
              <ul className="space-y-3 text-sm text-zinc-300">
                {['Heated area and forming arrangement', 'Required heater format', 'Power and electrical supply', 'Installation dimensions', 'Wavelength where specified'].map(item => (
                  <li key={item} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-16" aria-labelledby="thermoforming-requirements">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4"><SlidersHorizontal className="w-5 h-5 text-orange-500" /><h2 id="thermoforming-requirements" className="text-xl font-display text-white uppercase tracking-wide">Heating Requirements for Thermoforming</h2></div>
              <p className="text-sm text-zinc-400 leading-relaxed">Before selecting a heater, document the process and equipment information that determines fit:</p>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300 list-disc pl-5">
                <li>Material and forming process</li>
                <li>Target heated area and existing oven or platform configuration</li>
                <li>Required power and available voltage</li>
                <li>Available heated length, diameter, cross-section, or module dimensions</li>
                <li>Wavelength or heater type where the product specification provides it</li>
                <li>Material, installation format, and replacement constraints</li>
              </ul>
            </div>
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-display text-white uppercase tracking-wide mb-4">How to Select a Thermoforming Heater</h2>
              <ol className="space-y-3 text-sm text-zinc-300 list-decimal pl-5">
                <li>Describe the forming process, target material, and heated area.</li>
                <li>Choose whether the equipment needs a process element, twin-tube format, ceramic module, quartz element, or related panel.</li>
                <li>Compare the available power and voltage range with the equipment supply.</li>
                <li>Confirm dimensions, installation format, and any existing oven or platform constraints.</li>
                <li>Share the specification and application details with the technical team before final selection.</li>
              </ol>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="thermoforming-products">
            <h2 id="thermoforming-products" className="text-2xl md:text-3xl font-display text-white uppercase tracking-wide mb-6">Thermoforming Heater Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {linkedProducts.map(product => (
                <article key={product.id} className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 flex flex-col">
                  <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3">{productSummaries[product.slug]}</p>
                  <ul className="mt-4 space-y-2 text-xs text-zinc-500 flex-1">
                    {getProductDetails(product).map(detail => <li key={detail} className="flex gap-2"><span className="text-orange-500">•</span>{detail}</li>)}
                  </ul>
                  <a href={`/products/${product.slug}`} className="inline-flex items-center gap-2 mt-5 text-sm text-orange-400 hover:text-orange-300">View product details <ArrowRight className="w-4 h-4" /></a>
                </article>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5" aria-labelledby="thermoforming-next-steps">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 id="thermoforming-next-steps" className="text-xl font-display text-white uppercase tracking-wide mb-4">Related Process Guidance</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">PET preform heating is a separate application path in the catalog. Review it when the process involves PET bottle blow-molding preheating rather than general thermoforming equipment.</p>
              <a href="/applications/pet-preform-heating" className="inline-flex items-center gap-2 mt-5 text-orange-400 hover:text-orange-300">Review PET preform heating guidance <ArrowRight className="w-4 h-4" /></a>
            </div>
            <div className="bg-orange-950/20 border border-orange-500/20 rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-display text-white uppercase tracking-wide mb-4">Need Help Selecting a Thermoforming Heater?</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">Share the material/process, heated area, power, voltage, dimensions, heater format, and existing oven or platform configuration with the technical team.</p>
              <a href="/contact" onClick={() => onNavigateToTab?.('contact')} className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-lg bg-orange-600 text-sm font-semibold text-white hover:bg-orange-500 transition-colors">Contact the technical team <MessageSquare className="w-4 h-4" /></a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
