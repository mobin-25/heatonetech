import React from 'react';
import { ArrowRight, CheckCircle2, Flame, MessageSquare, SlidersHorizontal } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Product } from '../types';

interface PetPreformHeatingApplicationProps {
  products: Product[];
  onNavigateToTab?: (tab: 'home' | 'products' | 'contact' | 'admin') => void;
}

const shortWaveSlug = 'short-wave-infrared-heaters';

export default function PetPreformHeatingApplication({ products, onNavigateToTab }: PetPreformHeatingApplicationProps) {
  const shortWaveHeater = products.find(product => product.slug === shortWaveSlug);

  return (
    <>
      <Helmet>
        <title>Infrared Heating for PET Preform Processing | Heat One Technology</title>
        <meta
          name="description"
          content="Explore infrared heating for PET preform and bottle blow-molding preheating, including short-wave heater specifications, selection factors, and technical guidance from Heat One Technology."
        />
        <link rel="canonical" href="https://www.heatonetechnology.live/applications/pet-preform-heating" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Infrared Heating for PET Preform Processing | Heat One Technology" />
        <meta property="og:description" content="Short-wave infrared heating guidance for PET preform and bottle blow-molding preheating." />
        <meta property="og:url" content="https://www.heatonetechnology.live/applications/pet-preform-heating" />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://www.heatonetechnology.live/images/logo.webp" />
        <meta name="twitter:title" content="Infrared Heating for PET Preform Processing | Heat One Technology" />
        <meta name="twitter:description" content="Short-wave infrared heating guidance for PET preform and bottle blow-molding preheating." />
        <meta name="twitter:image" content="https://www.heatonetechnology.live/images/logo.webp" />
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.heatonetechnology.live/' },
              { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.heatonetechnology.live/products' },
              { '@type': 'ListItem', position: 3, name: 'Infrared Heaters', item: 'https://www.heatonetechnology.live/products/infrared-heaters' },
              { '@type': 'ListItem', position: 4, name: 'PET Preform Heating', item: 'https://www.heatonetechnology.live/applications/pet-preform-heating' }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: 'Infrared Heating for PET Preform Processing',
            url: 'https://www.heatonetechnology.live/applications/pet-preform-heating',
            description: 'Application guidance for infrared heating in PET preform and bottle blow-molding preheating.'
          })}
        </script>
      </Helmet>

      <main className="bg-[#060608] min-h-screen text-zinc-100 py-16 px-4 md:px-8" id="pet-preform-heating-page">
        <div className="max-w-7xl mx-auto">
          <header className="max-w-4xl mb-14">
            <div className="flex items-center gap-2 text-orange-500 font-mono text-xs uppercase tracking-wider mb-3">
              <Flame className="w-4 h-4" />
              <span>Application Guidance</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-medium text-white uppercase tracking-tight">Infrared Heating for PET Preform Processing</h1>
            <p className="text-zinc-300 text-base md:text-lg leading-relaxed mt-6 max-w-3xl">
              PET preform heating is a controlled preheating stage in bottle blow-molding. The current Heat One Technology catalog explicitly identifies short-wave infrared heaters for PET bottle blow-molding preheating, making that product the primary starting point for this process requirement.
            </p>
            <div className="flex flex-wrap gap-3 mt-7">
              <a href="/products/short-wave-infrared-heaters" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-orange-600 text-sm font-semibold text-white hover:bg-orange-500 transition-colors">Review the PET-relevant heater <ArrowRight className="w-4 h-4" /></a>
              <a href="/products/infrared-heaters" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-700 text-sm text-zinc-200 hover:border-orange-500 hover:text-orange-400 transition-colors">Compare infrared heater types <ArrowRight className="w-4 h-4" /></a>
            </div>
          </header>

          <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-16" aria-labelledby="pet-process-overview">
            <div className="lg:col-span-2 bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 id="pet-process-overview" className="text-2xl font-display text-orange-400 uppercase tracking-wide mb-4">PET Preform Heating Overview</h2>
              <p className="text-zinc-300 leading-relaxed">
                PET preforms must be heated before they are formed into bottles or jars. The catalog evidence for this use case points to short-wave infrared heating as the relevant product direction for preheating PET bottle material before blow molding. The process page therefore focuses on heater selection information rather than presenting every infrared product as interchangeable.
              </p>
            </div>
            <div className="bg-orange-950/20 border border-orange-500/20 rounded-xl p-6">
              <h2 className="text-lg font-display text-white uppercase tracking-wide mb-4">Process Factors</h2>
              <ul className="space-y-3 text-sm text-zinc-300">
                {['Preform material and target heating area', 'Heating response required by the line', 'Lamp power and electrical supply', 'Heated length and installation space', 'Quartz and coating configuration'].map(factor => (
                  <li key={factor} className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-orange-500 mt-0.5 shrink-0" />{factor}</li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-16" aria-labelledby="pet-heating-requirements">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4"><SlidersHorizontal className="w-5 h-5 text-orange-500" /><h2 id="pet-heating-requirements" className="text-xl font-display text-white uppercase tracking-wide">Heating Requirements for PET Processing</h2></div>
              <p className="text-sm text-zinc-400 leading-relaxed">The live short-wave product record provides the parameters a buyer should discuss when specifying a PET preform heating solution:</p>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300 list-disc pl-5">
                <li>Power: {shortWaveHeater?.specifications.power || 'confirm required power for the line'}</li>
                <li>Voltage: {shortWaveHeater?.specifications.voltage || 'confirm the available supply'}</li>
                <li>Heated length: {shortWaveHeater?.specifications.heatedLength || 'confirm the heated zone'}</li>
                <li>Wavelength: {shortWaveHeater?.specifications.wavelength || 'confirm the required heating behavior'}</li>
                <li>Material and coating: {shortWaveHeater?.specifications.material || 'confirm the required construction'}</li>
              </ul>
            </div>
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-display text-white uppercase tracking-wide mb-4">How to Select the Right Solution</h2>
              <ol className="space-y-3 text-sm text-zinc-300 list-decimal pl-5">
                <li>Describe the preform or bottle format and the area that must be heated.</li>
                <li>Confirm the available electrical supply and the power range required by the process.</li>
                <li>Share the available installation length and lamp diameter constraints.</li>
                <li>Discuss the required heating response and the specified short-wave range.</li>
                <li>Provide the line application, production context, and any coating or configuration preference.</li>
              </ol>
            </div>
          </section>

          <section className="mb-16" aria-labelledby="pet-solutions">
            <h2 id="pet-solutions" className="text-2xl md:text-3xl font-display text-white uppercase tracking-wide mb-6">Suitable Heat One Technology Solution</h2>
            <div className="max-w-3xl bg-[#0b0c10] border border-orange-500/20 rounded-xl p-6 md:p-8">
              <h3 className="text-xl font-semibold text-white">{shortWaveHeater?.name || 'Short Wave Infrared Heaters'}</h3>
              <p className="text-zinc-400 leading-relaxed mt-3">This is the directly supported catalog match because its live applications explicitly include PET bottle blow-molding preheating. The record also includes short-wave wavelength information, lamp power, voltage, heated length, and clear quartz with gold or ruby coating.</p>
              <a href="/products/short-wave-infrared-heaters" className="inline-flex items-center gap-2 mt-5 text-orange-400 hover:text-orange-300">View Short Wave Infrared Heaters <ArrowRight className="w-4 h-4" /></a>
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5" aria-labelledby="pet-next-steps">
            <div className="bg-[#0b0c10] border border-zinc-900 rounded-xl p-6 md:p-8">
              <h2 id="pet-next-steps" className="text-xl font-display text-white uppercase tracking-wide mb-4">Related Infrared Heating Information</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">For a broader comparison of short-wave, medium-wave, carbon, ceramic, panel, and quartz glass formats, review the infrared heating solutions category.</p>
              <a href="/products/infrared-heaters" className="inline-flex items-center gap-2 mt-5 text-orange-400 hover:text-orange-300">Explore Infrared Heating Solutions <ArrowRight className="w-4 h-4" /></a>
            </div>
            <div className="bg-orange-950/20 border border-orange-500/20 rounded-xl p-6 md:p-8">
              <h2 className="text-xl font-display text-white uppercase tracking-wide mb-4">Need Help Selecting a PET Heating Solution?</h2>
              <p className="text-sm text-zinc-400 leading-relaxed">Share the preform format, heated area, power, voltage, heated length, and line requirements with the technical team.</p>
              <a href="/contact" onClick={() => onNavigateToTab?.('contact')} className="inline-flex items-center gap-2 mt-5 px-5 py-3 rounded-lg bg-orange-600 text-sm font-semibold text-white hover:bg-orange-500 transition-colors">Contact the technical team <MessageSquare className="w-4 h-4" /></a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
