import { Product } from '../types';

export interface ProductSeo {
  title: string;
  h1: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  selectionGuidance: string;
  relatedSlugs: string[];
}

type SeoOverride = Omit<ProductSeo, 'relatedSlugs'> & { relatedSlugs: string[] };

const SITE_NAME = 'Heat One Technology';
const DEFAULT_TITLE_SUFFIX = `Manufacturer in India | ${SITE_NAME}`;

const SEO_OVERRIDES: Record<string, SeoOverride> = {
  'short-wave-infrared-heaters': {
    title: `Short Wave Infrared Heaters Manufacturer in India | ${SITE_NAME}`,
    h1: 'Short Wave Infrared Heaters',
    description: 'Ultra-fast short wave infrared heaters for PET, automotive paint drying, web processing, and industrial applications. Custom power, voltage, and lengths available.',
    primaryKeyword: 'short wave infrared heaters',
    secondaryKeywords: ['shortwave IR heaters', 'rapid response infrared heaters', 'PET preform heating', 'paint drying heaters'],
    selectionGuidance: 'Select this product by lamp power, supply voltage, heated length, wavelength range, and coating choice. The live specification supports 0.8-1.4 um operation and clear quartz with gold or ruby coating options.',
    relatedSlugs: ['medium-wave-infrared-heater', 'ceramic-infrared-heaters', 'quartz-glass-heating-elements']
  },
  'medium-wave-infrared-heater': {
    title: `Medium Wave Infrared Heaters for Industrial Heating | ${SITE_NAME}`,
    h1: 'Medium Wave Infrared Heaters',
    description: 'Medium wave infrared heaters for thermoforming, oven curing, packaging, and shrink wrap applications. Custom industrial process heater configurations.',
    primaryKeyword: 'medium wave infrared heaters',
    secondaryKeywords: ['medium wave radiant heater', 'industrial drying heater', 'thermoforming heater', 'packaging process heater'],
    selectionGuidance: 'Select this heater by medium-wave range, power, voltage, heated length, and the required terminal or mounting arrangement. The live record specifies a medium-wave 2.5 um configuration and high-alumina ceramic with a stainless terminal block; quartz is not used as the main positioning claim.',
    relatedSlugs: ['short-wave-infrared-heaters', 'quartz-glass-heating-elements', 'ceramic-infrared-heaters']
  },
  'twin-tube-carbon-infrared-heaters': {
    title: `Twin Tube Carbon Infrared Heaters | ${SITE_NAME}`,
    h1: 'Twin Tube Carbon Infrared Heaters',
    description: 'Twin tube carbon infrared heaters for thermoforming, bonding, lamination, veneering, and industrial curing applications.',
    primaryKeyword: 'twin tube carbon infrared heaters',
    secondaryKeywords: ['twin tube IR heater', 'carbon infrared heating element', 'twin quartz tube heater', 'industrial radiant heater'],
    selectionGuidance: 'Select the twin-tube configuration by power, voltage, heated length, cross-section, wavelength, and coating. The live specification supports a 2.0-4.5 um medium-wave range and a figure-8 high-strength silica construction.',
    relatedSlugs: ['short-wave-infrared-heaters', 'medium-wave-infrared-heater', 'infrared-batch-conveyor-ovens']
  },
  'ceramic-infrared-panels': {
    title: `Ceramic Infrared Heating Panels for Industrial Heating | ${SITE_NAME}`,
    h1: 'Ceramic Infrared Heating Panels',
    description: 'Glazed ceramic infrared heating panels for vacuum forming, thermo-molding, curing, warming, and heavy-duty industrial heating.',
    primaryKeyword: 'ceramic infrared heating panels',
    secondaryKeywords: ['ceramic IR panel heater', 'long wave infrared panel', 'thermoforming panel heater', 'radiant panel heater'],
    selectionGuidance: 'Select panels by active face size, power, voltage, long-wave range, and the required flat or system-zone layout. The live record supports 122 mm x 122 mm and 245 mm x 60 mm glazed ceramic formats.',
    relatedSlugs: ['ceramic-infrared-heaters', 'medium-wave-infrared-heater', 'infrared-batch-conveyor-ovens']
  },
  'standard-band-heaters': {
    title: `Mica Band Heaters for Plastic Machines | ${SITE_NAME}`,
    h1: 'Mica Band Heaters for Plastic Machines',
    description: 'Flexible mica band heaters for plastic injection molding, extruders, blow molding barrels, nozzles, molds, and industrial cylinders.',
    primaryKeyword: 'mica band heaters',
    secondaryKeywords: ['mica band heater for plastic machines', 'barrel band heater', 'nozzle band heater', 'injection molding heater'],
    selectionGuidance: 'Select a mica band heater by barrel or nozzle diameter, heated width, power, voltage, clamping arrangement, and the up-to-300 C operating range shown in the live specification.',
    relatedSlugs: ['ceramic-band-heaters', 'high-density-cartridge-heaters', 'micro-tubular-heaters']
  },
  'ceramic-band-heaters': {
    title: `Ceramic Band Heaters for Industrial Barrels | ${SITE_NAME}`,
    h1: 'Ceramic Band Heaters for Industrial Barrels',
    description: 'High-temperature ceramic band heaters for extrusion barrels, chemical vessels, dies, resin compounding, and plastic processing machinery.',
    primaryKeyword: 'ceramic band heaters',
    secondaryKeywords: ['ceramic barrel heater', 'ceramic heater for extruder', 'high-temperature band heater', 'plastic processing heater'],
    selectionGuidance: 'Select the ceramic band configuration by barrel diameter, heated width, power, voltage, serrated housing fit, and operating temperature. The live specification supports up to 700 C and ceramic tiles in a stainless-steel housing.',
    relatedSlugs: ['standard-band-heaters', 'high-density-cartridge-heaters', 'ceramic-infrared-heaters']
  },
  'ceramic-infrared-heaters': {
    title: `Ceramic Infrared Heaters for Thermoforming | ${SITE_NAME}`,
    h1: 'Ceramic Infrared Heaters for Thermoforming',
    description: 'High-emissivity ceramic infrared heaters for thermoforming, conveyor preheating, packaging heat sealing, curing, and drying.',
    primaryKeyword: 'ceramic infrared heaters',
    secondaryKeywords: ['ceramic IR emitter', 'long wave ceramic heater', 'thermoforming infrared heater', 'glazed ceramic heater'],
    selectionGuidance: 'Select individual ceramic emitters by module size, power, voltage, flat or curved format, surface temperature, and long-wave range. The live record supports 122 mm x 122 mm or 245 mm x 60 mm ceramic modules up to 720 C surface limit.',
    relatedSlugs: ['ceramic-infrared-panels', 'medium-wave-infrared-heater', 'quartz-glass-heating-elements']
  },
  'quartz-glass-heating-elements': {
    title: `Quartz Glass Heating Elements for Industrial Heating | ${SITE_NAME}`,
    h1: 'Quartz Glass Heating Elements',
    description: 'Quartz glass heating elements for uniform medium-wave infrared heating in food warming, packaging, laboratories, and thermoforming ovens.',
    primaryKeyword: 'quartz glass heating elements',
    secondaryKeywords: ['quartz infrared heater', 'fused silica heating element', 'medium wave quartz heater', 'quartz tube heater'],
    selectionGuidance: 'Select the element by silica tube type, diameter, heated length, power, voltage, and wavelength. The live specification supports clear or milky silica glass, 8 mm to 22 mm custom options, and 1.5-3.0 um operation.',
    relatedSlugs: ['medium-wave-infrared-heater', 'short-wave-infrared-heaters', 'ceramic-infrared-heaters']
  },
  'infrared-batch-conveyor-ovens': {
    title: `Infrared Batch and Conveyor Ovens | ${SITE_NAME}`,
    h1: 'Infrared Batch and Conveyor Ovens',
    description: 'Custom infrared batch and conveyor ovens for powder coating, rubber preheating, glass processing, varnishing, curing, and industrial drying.',
    primaryKeyword: 'infrared industrial ovens',
    secondaryKeywords: ['infrared batch oven', 'conveyor oven', 'industrial curing oven', 'infrared drying oven', 'thermal processing tunnel'],
    selectionGuidance: 'Select an oven system by product size, tunnel or chamber length, power, three-phase supply, adjustable temperature, heating zones, and material handling requirements. The live record supports 15 kW to 250 kW custom-engineered systems and 1.5 m to 12 m tunnels.',
    relatedSlugs: ['finned-air-heaters', 'short-wave-infrared-heaters', 'medium-wave-infrared-heater']
  },
  'high-density-cartridge-heaters': {
    title: `High Density Cartridge Heaters for Industrial Equipment | ${SITE_NAME}`,
    h1: 'High Density Cartridge Heaters',
    description: 'Industrial cartridge heaters with SS304 or Incoloy sheaths and optional thermocouples for molds, dies, packaging, and process equipment.',
    primaryKeyword: 'cartridge heaters',
    secondaryKeywords: ['high density cartridge heaters', 'industrial cartridge heater', 'SS304 cartridge heater', 'cartridge heater with thermocouple'],
    selectionGuidance: 'Select a cartridge heater by bore diameter, heated length, wattage, voltage, sheath material, termination, and Type J or K thermocouple requirement. The live record supports 6 mm to 32 mm diameters, 40 mm to 1000 mm heated lengths, and SS304 or Incoloy sheaths.',
    relatedSlugs: ['micro-tubular-heaters', 'standard-band-heaters', 'ceramic-band-heaters']
  },
  'small-immersion-heater-clusters': {
    title: `Small Immersion Heater Clusters for Fluid Heating | ${SITE_NAME}`,
    h1: 'Small Immersion Heater Clusters',
    description: 'Compact threaded immersion heater clusters for water heaters, laboratory baths, oil heating, sterilization, and process fluids.',
    primaryKeyword: 'small immersion heaters',
    secondaryKeywords: ['compact immersion heater', 'threaded immersion heater', 'brass immersion heater', 'tank fluid heater'],
    selectionGuidance: 'Select a cluster by fluid type, thread size, power, voltage, heated length, sheath material, and terminal protection. The live record supports 1/2 inch or 1 inch NPT brass threads and up to 350 C operation.',
    relatedSlugs: ['bobbin-heaters', 'finned-air-heaters', 'infrared-batch-conveyor-ovens']
  },
  'finned-air-heaters': {
    title: `Finned Air Heaters for Industrial Ovens and Ducts | ${SITE_NAME}`,
    h1: 'Finned Air Heaters for Industrial Ovens and Ducts',
    description: 'Finned air heaters for packaging tunnels, paint curing cabinets, food dehydration, ventilation systems, ducts, and industrial ovens.',
    primaryKeyword: 'finned air heaters',
    secondaryKeywords: ['finned tubular heater', 'air duct heater', 'finned heater for industrial oven', 'convection heater'],
    selectionGuidance: 'Select by airflow path, core diameter, fin configuration, heated length, power, voltage, sheath material, and the up-to-450 C convective process range in the live specification.',
    relatedSlugs: ['infrared-batch-conveyor-ovens', 'small-immersion-heater-clusters', 'micro-tubular-heaters']
  },
  'bobbin-heaters': {
    title: `Ceramic Bobbin Heaters for Industrial Equipment | ${SITE_NAME}`,
    h1: 'Ceramic Bobbin Heaters for Industrial Equipment',
    description: 'Ceramic bobbin heaters for asphalt tanks, industrial boilers, paraffin containers, electroplating baths, and liquid heating systems.',
    primaryKeyword: 'bobbin heaters',
    secondaryKeywords: ['ceramic bobbin heater', 'coiled bobbin heating element', 'replacement bobbin heater', 'compact resistance heater'],
    selectionGuidance: 'Select a bobbin heater by bobbin diameter, heated length, power, voltage phase, tube compatibility, and process temperature. The live record supports 24 mm, 31 mm, 37 mm, and 45 mm bobbins with up to 650 C process operation.',
    relatedSlugs: ['small-immersion-heater-clusters', 'high-density-cartridge-heaters', 'ceramic-band-heaters']
  },
  'micro-tubular-heaters': {
    title: `Micro Tubular Heaters for Injection Molds | ${SITE_NAME}`,
    h1: 'Micro Tubular Heaters for Injection Molds',
    description: 'Compact micro tubular heaters for injection molds, hot runner tips, nozzle warmers, heated valves, and packaging sealing pins.',
    primaryKeyword: 'micro tubular heaters',
    secondaryKeywords: ['miniature tubular heater', 'coiled tubular heater', 'injection mold heater', 'nozzle heater', 'compact cartridge alternative'],
    selectionGuidance: 'Select by mold cavity, cross-section, coil form, power, voltage, sheath material, and lead or termination arrangement. The live record supports 3.0 mm, 3.2 mm, and 4.2 mm flat profiles and up to 600 C constant operation.',
    relatedSlugs: ['high-density-cartridge-heaters', 'standard-band-heaters', 'ceramic-band-heaters']
  }
};

const getRecordValue = (product: Product, snakeName: string, camelName: string): string | undefined => {
  const record = product as Product & Record<string, unknown>;
  const value = record[snakeName] ?? record[camelName];
  return typeof value === 'string' && value.trim() ? value.trim() : undefined;
};

export function getProductSeo(product: Product): ProductSeo {
  const safeName = (product?.name || 'Industrial Heating Element').trim();
  const safeSlug = (product?.slug || '').trim().toLowerCase();
  const safeDescription = (product?.description || '').trim();
  const override = safeSlug ? SEO_OVERRIDES[safeSlug] : undefined;
  const primaryKeyword =
    getRecordValue(product, 'primary_keyword', 'primaryKeyword') ||
    override?.primaryKeyword ||
    safeName.toLowerCase();
  const secondaryKeywordSource =
    getRecordValue(product, 'secondary_keywords', 'secondaryKeywords') ||
    override?.secondaryKeywords?.join(', ') ||
    '';
  const secondaryKeywords = secondaryKeywordSource
    .split(',')
    .map(keyword => keyword.trim())
    .filter(Boolean);
  const defaultDescription = `Heat One Technology manufactures ${safeName} for industrial heating applications. ${safeDescription} Custom sizes and specifications available.`;

  return {
    title: getRecordValue(product, 'seo_title', 'seoTitle') || override?.title || `${safeName} ${DEFAULT_TITLE_SUFFIX}`,
    h1: override?.h1 || safeName,
    description: getRecordValue(product, 'seo_description', 'seoDescription') || override?.description || defaultDescription,
    primaryKeyword,
    secondaryKeywords,
    selectionGuidance: override?.selectionGuidance || `Select this product by the available power, voltage, dimensions, material, and application requirements shown in the product specifications.`,
    relatedSlugs: override?.relatedSlugs || []
  };
}
