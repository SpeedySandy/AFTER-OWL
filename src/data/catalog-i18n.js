import { norm } from '../lib/sheet.js';

// ─── Product copy in Spanish and German ─────────────────────────────────────
//
// catalog.json holds the English product names, descriptions and materials.
// Spanish and German names and descriptions live in product-copy.js, keyed by
// the same product key; this file holds the shared words (materials, sizes,
// options, categories). Anything missing falls back to the English in
// catalog.json, so a new product shows up in English until someone adds its
// translation.
//
// House rules, same as content.js:
// • Translate the words, never the facts. Sizes, weights and counts stay exactly
//   as they are in catalog.json. If the English is wrong, fix it there first.
// • Names printed on the product (FC Ballern München, KETA Horse, "OH SHIT KIT",
//   the slogans on the totes) stay as they are.
// • Brand voice: "crew", never "tribe" — in every language.
// • Spanish uses tú, German uses du, like the rest of the site.

/** Shared material words. Per-product `materials` in product-copy.js wins over this. */
export const MATERIALS = {
  'Plastic': { es: 'Plástico', de: 'Kunststoff' },
  'Aluminium': { es: 'Aluminio', de: 'Aluminium' },
  'Stainless steel': { es: 'Acero inoxidable', de: 'Edelstahl' },
  'Canvas': { es: 'Lona', de: 'Canvas' },
  'Acrylic + mirror': { es: 'Acrílico + espejo', de: 'Acryl + Spiegel' },
  'Glass': { es: 'Cristal', de: 'Glas' },
  'Fabric': { es: 'Tela', de: 'Stoff' },
  'Nylon': { es: 'Nailon', de: 'Nylon' },
  'Mixed fabric': { es: 'Mezcla de tejidos', de: 'Stoffmix' },
  'Cotton blend': { es: 'Mezcla de algodón', de: 'Baumwollmischung' },
  'Plastic + LED': { es: 'Plástico + LED', de: 'Kunststoff + LED' },
  'Resin': { es: 'Resina', de: 'Resin' },
  'Metal alloy': { es: 'Aleación metálica', de: 'Metalllegierung' },
  'Plastic + glass': { es: 'Plástico + cristal', de: 'Kunststoff + Glas' },
  'Metal': { es: 'Metal', de: 'Metall' },
  'Fabric + bamboo': { es: 'Tela + bambú', de: 'Stoff + Bambus' },
  'Resin + gold leaf': { es: 'Resina + pan de oro', de: 'Resin + Blattgold' },
  'Holographic fabric': { es: 'Tela holográfica', de: 'Holografischer Stoff' },
  'Resin + rocks': { es: 'Resina + piedras', de: 'Resin + Steine' },
  'Resin + mirror + wood': { es: 'Resina + espejo + madera', de: 'Resin + Spiegel + Holz' },
  'Resin + mirror': { es: 'Resina + espejo', de: 'Resin + Spiegel' },
  'Resin + ceramic': { es: 'Resina + cerámica', de: 'Resin + Keramik' },
  'Glass + sticker + paint': { es: 'Cristal + pegatina + pintura', de: 'Glas + Sticker + Farbe' },
  'Glass + metal': { es: 'Cristal + metal', de: 'Glas + Metall' },
  'Glass + plastic': { es: 'Cristal + plástico', de: 'Glas + Kunststoff' },
  'Metal + accessories': { es: 'Metal + accesorios', de: 'Metall + Zubehör' },
  'Glass + box': { es: 'Cristal + caja', de: 'Glas + Box' },
  'ABS + electronics': { es: 'ABS + electrónica', de: 'ABS + Elektronik' },
  'Nylon + metal': { es: 'Nailon + metal', de: 'Nylon + Metall' },
  'Laser fabric': { es: 'Tela efecto láser', de: 'Stoff in Laser-Optik' },
  'Metallic fabric + bamboo': { es: 'Tela metalizada + bambú', de: 'Metallic-Stoff + Bambus' },
  'Canvas polyester': { es: 'Lona de poliéster', de: 'Polyester-Canvas' },
  'polyester, metal': { es: 'Poliéster, metal', de: 'Polyester, Metall' },
  'Insulated fabric': { es: 'Tela aislante', de: 'Isolierstoff' },
  'Silicone': { es: 'Silicona', de: 'Silikon' },
  'Mesh fabric': { es: 'Tejido de malla', de: 'Netzstoff' },
  'Washed cotton': { es: 'Algodón lavado', de: 'Gewaschene Baumwolle' },
  'Cotton': { es: 'Algodón', de: 'Baumwolle' },
  'ABS plastic': { es: 'Plástico ABS', de: 'ABS-Kunststoff' },
  'Short plush': { es: 'Peluche de pelo corto', de: 'Kurzflor-Plüsch' },
  'mixed materials': { es: 'Materiales mixtos', de: 'Materialmix' },
  'Enamel + metal': { es: 'Esmalte + metal', de: 'Emaille + Metall' },
  'Embroidered fabric': { es: 'Tela bordada', de: 'Bestickter Stoff' },
  'Titanium steel': { es: 'Acero de titanio', de: 'Titanstahl' },
  'Resin, glitter, mirror': { es: 'Resina, purpurina, espejo', de: 'Resin, Glitzer, Spiegel' },
  'Resin, mirror, LED': { es: 'Resina, espejo, LED', de: 'Resin, Spiegel, LED' },
  'Fabric, zipper': { es: 'Tela, cremallera', de: 'Stoff, Reißverschluss' },
  'Mirror': { es: 'Espejo', de: 'Spiegel' },
};

/** Variant pickers: "Color: Black". The option values come from the sheet. */
export const VARIANT_LABELS = {
  'Color': { es: 'Color', de: 'Farbe' },
  'Colour': { es: 'Color', de: 'Farbe' },
  'Size': { es: 'Tamaño', de: 'Größe' },
  'Edition': { es: 'Edición', de: 'Edition' },
  'Style': { es: 'Estilo', de: 'Stil' },
  'Design': { es: 'Diseño', de: 'Design' },
  'Length': { es: 'Largo', de: 'Länge' },
  'Option': { es: 'Opción', de: 'Option' },
};

/** Category labels. The English name stays the internal key everywhere else. */
export const CATEGORY_LABELS = {
  'Handmade Limited Edition': { es: 'Edición limitada hecha a mano', de: 'Handgemacht & limitiert' },
  'Sets': { es: 'Sets', de: 'Sets' },
  'Tubes': { es: 'Tubos', de: 'Röhrchen' },
  'Cards': { es: 'Tarjetas', de: 'Karten' },
  'Dispenser': { es: 'Dosificadores', de: 'Spender' },
  'Spoons': { es: 'Cucharillas', de: 'Löffel' },
  'Tools': { es: 'Herramientas', de: 'Tools' },
  'Mirror': { es: 'Espejos', de: 'Spiegel' },
  'Secret Stash': { es: 'Secret Stash', de: 'Secret Stash' },
  'Festival & Clubbing Gear': { es: 'Equipo de festival y club', de: 'Festival- & Club-Gear' },
  'Bags': { es: 'Bolsas', de: 'Taschen' },
  'Accessories': { es: 'Accesorios', de: 'Accessoires' },
  'Clothing': { es: 'Ropa', de: 'Kleidung' },
  'Caps & Hats': { es: 'Gorras y sombreros', de: 'Caps & Hüte' },
  'Lights': { es: 'Luces', de: 'Lichter' },
  'Other': { es: 'Otros', de: 'Sonstiges' },
};

export function categoryLabel(category, lang) {
  return (lang !== 'en' && CATEGORY_LABELS[category]?.[lang]) || category;
}

/**
 * Variant options come from the sheet ("82 mm · Round top · Black"). The sheet
 * value stays the variant's name, because the bag, order messages and stock
 * matching all key off it; only the label on the button is translated, piece by
 * piece between the " · " separators. Unknown pieces stay as they are.
 */
export const OPTION_WORDS = {
  'Black': { es: 'Negro', de: 'Schwarz' },
  'White': { es: 'Blanco', de: 'Weiß' },
  'Blue': { es: 'Azul', de: 'Blau' },
  'Brown': { es: 'Marrón', de: 'Braun' },
  'Gold': { es: 'Dorado', de: 'Gold' },
  'Green': { es: 'Verde', de: 'Grün' },
  'Grey': { es: 'Gris', de: 'Grau' },
  'Leopard': { es: 'Leopardo', de: 'Leopard' },
  'Lila': { es: 'Lila', de: 'Lila' },
  'Pink': { es: 'Rosa', de: 'Rosa' },
  'Purple': { es: 'Morado', de: 'Lila' },
  'Red': { es: 'Rojo', de: 'Rot' },
  'Silver': { es: 'Plata', de: 'Silber' },
  'Rainbow': { es: 'Arcoíris', de: 'Regenbogen' },
  'Flat top': { es: 'Punta plana', de: 'Flache Spitze' },
  'Round top': { es: 'Punta redonda', de: 'Runde Spitze' },
  'Big': { es: 'Grande', de: 'Groß' },
  'Small': { es: 'Pequeño', de: 'Klein' },
  'Classic': { es: 'Clásico', de: 'Classic' },
  'Personalised': { es: 'Personalizada', de: 'Personalisiert' },
  'Summer': { es: 'Verano', de: 'Sommer' },
  'Winter Fleece': { es: 'Forro polar de invierno', de: 'Winter-Fleece' },
  // Edition names (Shop Edition, The Good One, Budget Buddy) and sizes (S, M, L, XL) stay as they are.
};

/** Decimal point → comma for Spanish and German: "7.5 cm" → "7,5 cm". */
const decimalComma = s => s.replace(/(\d)\.(\d)/g, '$1,$2');

export function optionLabel(value, lang) {
  if (!value || lang === 'en') return value;
  return decimalComma(value.split(' · ').map(part => OPTION_WORDS[part]?.[lang] || part).join(' · '));
}

/**
 * Size and weight text. Whole phrases first; anything not listed keeps its
 * words and only gets the decimal comma. The numbers are never touched, so a
 * size fixed in catalog.json shows up here unchanged.
 */
export const MEASURE_PHRASES = {
  'Car key format': { es: 'Formato llave de coche', de: 'Autoschlüssel-Format' },
  'Flat pocket format': { es: 'Formato de bolsillo plano', de: 'Flaches Taschenformat' },
  'Handheld': { es: 'De mano', de: 'Handlich' },
  'Keychain format': { es: 'Formato llavero', de: 'Schlüsselanhänger-Format' },
  'Large jar format': { es: 'Formato bote grande', de: 'Großes Döschen-Format' },
  'Large pocket format': { es: 'Formato de bolsillo grande', de: 'Großes Taschenformat' },
  'Large tote': { es: 'Tote grande', de: 'Große Tote' },
  'Micro format': { es: 'Formato micro', de: 'Mikroformat' },
  'One size': { es: 'Talla única', de: 'Einheitsgröße' },
  'One size, adjustable': { es: 'Talla única, ajustable', de: 'Einheitsgröße, verstellbar' },
  'Pendant format': { es: 'Formato colgante', de: 'Anhänger-Format' },
  'Pocket format': { es: 'Formato de bolsillo', de: 'Taschenformat' },
  'Round plate': { es: 'Plancha redonda', de: 'Runde Platte' },
  'Square plate': { es: 'Plancha cuadrada', de: 'Quadratische Platte' },
  'Small': { es: 'Pequeño', de: 'Klein' },
};

const MEASURE_WORDS = [
  [/(~?[\d.,]+\s?cm) chain\b/, { es: 'cadena de $1', de: '$1 Kette' }],
  [/^(~?[\d.,]+\s?cm) tubes$/, { es: 'tubos de $1', de: '$1 Röhrchen' }],
  [/\bcollapsed\b/, { es: 'cerrado', de: 'eingefahren' }],
  [/\bopen\b/, { es: 'abierto', de: 'offen' }],
  [/\bPendant\b/, { es: 'Colgante', de: 'Anhänger' }],
  [/\bchain\b/, { es: 'cadena', de: 'Kette' }],
  [/\bor\b/, { es: 'o', de: 'oder' }],
];

export function localizeMeasure(text, lang) {
  if (!text || lang === 'en') return text;
  const phrase = MEASURE_PHRASES[text.trim()]?.[lang];
  if (phrase) return phrase;
  let out = text;
  for (const [re, words] of MEASURE_WORDS) out = out.replace(new RegExp(re, 'g'), words[lang]);
  return decimalComma(out);
}

/** Names and descriptions per product key, from product-copy.js. Empty until
 *  that file is loaded (it is lazy-loaded for ES/DE visitors only), so English
 *  copy shows until then. */
let PRODUCT_COPY = {};
export function registerProductCopy(copy) { PRODUCT_COPY = copy || {}; }

/**
 * Returns the product with its words in `lang`. English stays as it is.
 * `nameEn` keeps the catalog name, for order messages and anything else that
 * has to match the inventory sheet.
 */
export function localizeProduct(product, lang) {
  if (!product || lang === 'en') return product;
  const copy = PRODUCT_COPY[product.key]?.[lang] || {};
  const materials = copy.materials || MATERIALS[product.materials]?.[lang] || product.materials;
  const variantLabel = product.variantLabel
    ? VARIANT_LABELS[product.variantLabel]?.[lang] || product.variantLabel
    : product.variantLabel;
  return {
    ...product,
    nameEn: product.nameEn || product.name,
    name: copy.name || product.name,
    description: copy.description || product.description,
    materials,
    size: localizeMeasure(product.size, lang),
    weight: localizeMeasure(product.weight, lang),
    variantLabel,
    categoryLabel: categoryLabel(product.category, lang),
    // `name` stays the sheet value (bag, messages, stock); `label` is what's shown.
    variants: product.variants.map(v => ({ ...v, label: optionLabel(v.name, lang) })),
    alt: copy.name && product.alt ? product.alt.replace(product.name, copy.name) : product.alt,
    // keep the English words searchable too, so "mirror" still finds "Espejo"
    searchText: [product.searchText, norm(copy.name), norm(copy.description), norm(materials)].filter(Boolean).join(' '),
  };
}

export function localizeProducts(products, lang) {
  return lang === 'en' ? products : products.map(p => localizeProduct(p, lang));
}
