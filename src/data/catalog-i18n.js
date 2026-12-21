import { norm } from '../lib/sheet.js';

// ─── Product copy in Spanish and German ─────────────────────────────────────
//
// catalog.json holds the English product names, descriptions and materials.
// This file holds the Spanish and German versions, keyed by the same product
// key. Anything missing here falls back to the English in catalog.json, so a
// new product shows up in English until someone adds its translation.
//
// House rules, same as content.js:
// • Translate the words, never the facts. Sizes, weights and counts stay exactly
//   as they are in catalog.json. If the English is wrong, fix it there first.
// • Names printed on the product (FC Ballern München, KETA Horse, "OH SHIT KIT",
//   the slogans on the totes) stay as they are.
// • Brand voice: "crew", never "tribe" — in every language.
// • Spanish uses tú, German uses du, like the rest of the site.

/** Shared material words. Per-product `materials` in PRODUCT_COPY wins over this. */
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

/** Names and descriptions, per product key. */
export const PRODUCT_COPY = {
  'gold-leaf-box': {
    es: {
      name: 'Cajita de resina con pan de oro',
      description: `Hecha a mano. Pan de oro. Un caramelo serio para la mesa.

Cajita cuadrada hecha a mano con incrustaciones de pan de oro auténtico bajo un acabado de resina transparente: para anillos, colgantes, monedas, dados y pequeños recuerdos.

Detalles:
- Resina moldeada con incrustación de pan de oro
- Cuadrada, ~10x10cm; con tapa
- Interior sin fieltro; acabado pulido
- Hecha a mano; cada pieza es ligeramente única

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Schmuckdose aus Resin mit Blattgold',
      description: `Handgemacht. Blattgold. Ernsthafte Tisch-Süßigkeit.

Handgefertigte quadratische Schmuckdose mit echter Blattgold-Einlage unter klarem Resin – für Ringe, Anhänger, Münzen, Würfel und kleine Erinnerungsstücke.

Details:
- Gegossenes Resin mit Blattgold-Einlage
- Quadratisch, ~10x10cm; mit Deckel
- Innen ohne Filz; polierte Oberfläche
- Handgemacht; jedes Stück ist ein bisschen anders

Getestet von der OG AFTER OWL.`,
    },
  },
  'green-square-box': {
    es: {
      name: 'Caja cuadrada verde',
      description: `Verde intenso. Poco espacio. Pieza única.

Caja cuadrada de resina hecha a mano en un verde que salta a la vista: un detalle compacto para casa, para anillos, colgantes, dados y pequeños recuerdos.

Detalles:
- Resina moldeada
- Formato cuadrado compacto
- Hecha a mano; pequeñas variaciones hacen única cada pieza

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Grüne quadratische Box',
      description: `Sattes Grün. Kleine Stellfläche. Ein Unikat.

Handgemachte quadratische Resin-Box in knalligem Grün – ein kompaktes Deko-Stück für Ringe, Anhänger, Würfel und kleine Erinnerungsstücke.

Details:
- Gegossenes Resin
- Kompaktes quadratisches Format
- Handgemacht; kleine Abweichungen machen jedes Stück einzigartig

Getestet von der OG AFTER OWL.`,
    },
  },
  'shiny-kangaroo-hip-bag': {
    es: {
      name: 'Riñonera canguro brillante',
      description: `Brillo holográfico. Energía de bolsa de canguro.

Riñonera plateada y brillante con correa ajustable y un bolsillo frontal amplio: hecha para llevar lo esencial del festival y pillar todas las luces de la pista.

Detalles:
- Exterior plateado holográfico
- Correa ajustable a la cintura o cruzada
- Compartimento principal con cremallera + bolsillo frontal

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Glänzende Känguru-Bauchtasche',
      description: `Holografischer Glanz. Känguru-Beutel-Energie.

Glänzend silberne Bauchtasche mit verstellbarem Gurt und geräumiger Fronttasche – gemacht für deine Festival-Essentials und dafür, auf dem Dancefloor das Licht einzufangen.

Details:
- Holografisch-silberne Außenseite
- Verstellbarer Gurt für Hüfte oder crossbody
- Hauptfach mit Reißverschluss + Fronttasche

Getestet von der OG AFTER OWL.`,
    },
  },
  'fire-asher': {
    es: {
      name: 'Cenicero de resina Fire Rocks',
      description: `Resina hecha a mano, colores con energía de fuego.

Cenicero de resina hecho a mano en capas de naranja, rojo, amarillo y plata: un detalle único para escritorios, mesitas y coleccionistas.

Detalles:
- Resina moldeada a mano; patrón de color único
- ~10-12cm de diámetro; base pesada
- Superficie lisa y pulida; se limpia con un paño
- También sirve como vaciabolsillos para llaves, monedas o joyas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Fire Rocks Resin-Aschenbecher',
      description: `Handgemachtes Resin in Feuerfarben.

Handgefertigter Aschenbecher aus Resin in Schichten aus Orange, Rot, Gelb und Silber – ein Einzelstück für Schreibtisch, Beistelltisch und Sammler.

Details:
- Handgegossenes Resin; einzigartiges Farbmuster
- ~10-12cm Durchmesser; schwerer Boden
- Glatte, polierte Oberfläche; einfach abwischen
- Taugt auch als Ablage für Schlüssel, Münzen oder Schmuck

Getestet von der OG AFTER OWL.`,
    },
  },
  'silver-pillow-mirror': {
    es: {
      name: 'Espejo almohada Energy Recovery',
      description: `Sueños cromados, silueta blandita de almohada.

Espejo almohada Energy Recovery hecho a mano: una pieza decorativa con acabado cromado inspirada en las almohadas hinchables, con una silueta de cojín que destaca en cualquier pared.

Detalles:
- Acabado cromado; silueta inspirada en una almohada
- ~20-25cm de ancho; ranura para colgar en la parte trasera
- Superficie reflectante: límpiala con un paño seco
- Hecho a mano; las pequeñas variaciones son parte de su encanto

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Energy Recovery Kissenspiegel',
      description: `Chromträume in weicher Kissenform.

Handgemachter Energy Recovery Kissenspiegel – ein verchromtes Deko-Stück im Stil aufblasbarer Kissen, dessen weiche Polster-Silhouette an jeder Wand auffällt.

Details:
- Verchromte Oberfläche; Kissen-Silhouette
- ~20-25cm breit; Aufhängung auf der Rückseite
- Spiegelnde Front – mit einem trockenen Tuch abwischen
- Handgemacht; kleine Abweichungen gehören zum Charme

Getestet von der OG AFTER OWL.`,
    },
  },
  'spinning-lines': {
    es: {
      name: 'Spinning Lines – Bandeja giratoria de resina',
      description: `Bandeja giratoria con base de espejo y líneas en blanco y negro rellenas de resina.

Hazla girar para decidir a quién le toca. Hecha a mano por la crew de AFTER OWL, pieza única.

Detalles:
• Mecanismo giratorio
• Base de espejo auténtico
• Arte en resina blanco y negro
• Pieza única`,
    },
    de: {
      name: 'Spinning Lines – Drehbares Resin-Tablett',
      description: `Drehbares Tablett mit Spiegelboden und schwarz-weißer Linienkunst in Resin.

Dreh es, um zu entscheiden, wer als Nächstes dran ist. Handgemacht von der AFTER OWL Crew – ein Unikat.

Details:
• Drehmechanismus
• Boden aus echtem Spiegel
• Schwarz-weiße Resin-Kunst
• Einzelstück`,
    },
  },
  'hidden-smiley': {
    es: {
      name: 'Bandeja de resina Hidden Smiley',
      description: `Bandeja de resina con espejo y un smiley escondido.

Hay una carita sonriente escondida en la resina: la encuentras si miras bien. Bandeja con espejo hecha a mano, pieza única.

Detalles:
• Motivo de smiley escondido en la resina
• Base de espejo auténtico
• Pieza única`,
    },
    de: {
      name: 'Hidden Smiley Resin-Tablett',
      description: `Resin-Tablett mit Spiegel und verstecktem Smiley.

Im Resin versteckt sich ein Smiley – wer genau hinschaut, findet ihn. Handgemachtes Spiegeltablett, ein Unikat.

Details:
• Verstecktes Smiley-Motiv im Resin
• Boden aus echtem Spiegel
• Einzelstück`,
    },
  },
  'fcb-art-plate': {
    es: {
      name: 'Plancha de cristal FC Ballern München',
      description: `Plancha de cristal cuadrada de 20×20cm con el arte del FC Ballern München, en pegatina y pintura.

Hecha a mano por la crew de AFTER OWL. Representa al club con arte que se usa.

Detalles:
• Cristal cuadrado de 20 × 20 cm
• Diseño FC Ballern München aplicado a mano
• Acabado de pegatina + pintura`,
    },
    de: {
      name: 'FC Ballern München Glasplatte',
      description: `Quadratische Glasplatte, 20×20cm, mit FC Ballern München Artwork – Sticker und Farbe.

Handgemacht von der AFTER OWL Crew. Zeig Vereinsliebe mit Kunst, die man benutzt.

Details:
• Quadratisches Glas, 20 × 20 cm
• Von Hand aufgebrachtes FC Ballern München Design
• Finish aus Sticker + Farbe`,
    },
  },
  'aluminium-tube': {
    es: {
      name: 'Tubo de aluminio',
      description: `Sencillo, llamativo y de bolsillo.

Tubo metálico de coleccionista, limpio y sin logo, de la serie de tubos AFTER OWL, en negro, azul, dorado o plata.

Detalles:
- Tubo de aluminio anodizado de ~80mm
- Acabado liso, sin estampado
- Pieza de colección
- Embalaje listo para regalar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Aluminium-Röhrchen',
      description: `Schlicht, auffällig, hosentaschentauglich.

Cleanes Sammler-Röhrchen aus Metall ohne Logo aus der AFTER OWL Tube-Serie, in Schwarz, Blau, Gold oder Silber.

Details:
- ~80mm Röhrchen aus eloxiertem Aluminium
- Glatte Oberfläche, ohne Druck
- Sammlerstück
- Geschenkfertig verpackt

Getestet von der OG AFTER OWL.`,
    },
  },
  'embrace-tube': {
    es: {
      name: 'Tubo EMBRACE',
      description: `El tubo colab de la crew de EMBRACE.

Tubo metálico de coleccionista con el grabado «EMBRACE», una pieza limitada AFTER OWL × EMBRACE Collective. Elige color: negro, plata, azul o verde.

Detalles:
- Tubo de aluminio anodizado de ~80mm
- Marca EMBRACE
- Pieza de colección
- Embalaje listo para regalar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'EMBRACE Röhrchen',
      description: `Das Collab-Röhrchen der EMBRACE Crew.

Sammler-Röhrchen aus Metall mit „EMBRACE"-Gravur, ein limitiertes Stück AFTER OWL × EMBRACE Collective. Such dir die Farbe aus: Schwarz, Silber, Blau oder Grün.

Details:
- ~80mm Röhrchen aus eloxiertem Aluminium
- EMBRACE Branding
- Sammlerstück
- Geschenkfertig verpackt

Getestet von der OG AFTER OWL.`,
    },
  },
  'after-owl-tube': {
    es: {
      name: 'Tubo AFTER OWL',
      description: `El tubo de la casa, directo del búho.

Tubo metálico de colores con la marca AFTER OWL, en el diseño clásico o en la edición Shop. Una pieza de colección de bolsillo para fans de la marca.

Detalles:
- Tubo de aluminio de ~80mm
- Estampado AFTER OWL
- Pieza de colección
- Embalaje listo para regalar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'AFTER OWL Röhrchen',
      description: `Das Signature-Röhrchen, direkt von der Eule.

Buntes Metallröhrchen mit AFTER OWL Branding, im klassischen Design oder als Shop-Edition. Ein Sammlerstück für die Hosentasche, für Fans der Marke.

Details:
- ~80mm Aluminium-Röhrchen
- AFTER OWL Print
- Sammlerstück
- Geschenkfertig verpackt

Getestet von der OG AFTER OWL.`,
    },
  },
  'the-gentlemen': {
    es: {
      name: 'The Gentlemen – Tubo telescópico',
      description: `De punta en blanco. Afilado como siempre.

Pieza de colección AFTER OWL en formato tubo con la temática «The Gentlemen»: cuerpo de metal pulido y gráfico temático impreso, lista para exhibir o regalar.

Detalles:
- Tubo de aluminio pulido de ~80mm
- Arte impreso con la temática «The Gentlemen»
- Pieza de colección
- Embalaje listo para regalar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'The Gentlemen – Teleskop-Röhrchen',
      description: `Herausgeputzt. Scharf wie immer.

AFTER OWL Sammlerstück im Röhrchenformat mit „The Gentlemen"-Motiv – polierter Metallkörper, bedruckte Grafik, bereit zum Ausstellen oder Verschenken.

Details:
- ~80mm poliertes Aluminium-Röhrchen
- Aufgedrucktes „The Gentlemen"-Motiv
- Sammlerstück
- Geschenkfertig verpackt

Getestet von der OG AFTER OWL.`,
    },
  },
  'the-fine-lady': {
    es: {
      name: 'The Fine Lady – Tubo telescópico',
      description: `Informal. Y aun así, fina.

Pieza de colección AFTER OWL en formato tubo con la temática «The Fine Lady»: cuerpo de metal pulido y arte temático impreso, lista para exhibir o regalar.

Detalles:
- Tubo de aluminio pulido de ~80mm
- Arte impreso con la temática «The Fine Lady»
- Pieza de colección
- Embalaje listo para regalar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'The Fine Lady – Teleskop-Röhrchen',
      description: `Lässig angezogen. Trotzdem fein.

AFTER OWL Sammlerstück im Röhrchenformat mit „The Fine Lady"-Motiv – polierter Metallkörper, bedruckte Grafik, bereit zum Ausstellen oder Verschenken.

Details:
- ~80mm poliertes Aluminium-Röhrchen
- Aufgedrucktes „The Fine Lady"-Motiv
- Sammlerstück
- Geschenkfertig verpackt

Getestet von der OG AFTER OWL.`,
    },
  },
  'fcb-card': {
    es: {
      name: 'Tarjeta FC Ballern München',
      description: `Tarjeta de colección de edición limitada.

Tarjeta de acero inoxidable para la cartera con el arte del FC Ballern München grabado a láser en metal cepillado, en una caja regalo negra mate. Clásica o personalizada, tú eliges.

Detalles:
- Acero inoxidable cepillado; grabado láser
- Formato tarjeta de crédito; cabe en cualquier ranura
- Caja regalo negra mate incluida
- Edición personalizada bajo pedido

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'FC Ballern München Karte',
      description: `Limitierte Sammelkarte.

Karte aus Edelstahl fürs Portemonnaie mit dem FC Ballern München Artwork, gelasert in gebürstetes Metall, in einer matt-schwarzen Geschenkbox. Klassisch oder personalisiert.

Details:
- Gebürsteter Edelstahl; lasergraviert
- Kreditkartenformat; passt in jedes Kartenfach
- Matt-schwarze Geschenkbox inklusive
- Personalisierte Edition auf Anfrage

Getestet von der OG AFTER OWL.`,
    },
  },
  'powder-rangers-card': {
    es: {
      name: 'Tarjeta Powder Rangers',
      description: `Salva a los rangers. Salva la cartera.

Tarjeta de aluminio de edición limitada con el arte de Powder Rangers grabado a láser en metal cepillado: una pieza de colección para la cartera de cualquier fan de AFTER OWL.

Detalles:
- Aluminio cepillado; grabado láser
- Formato tarjeta de crédito; entra en las ranuras normales de la cartera
- Caja regalo negra mate incluida
- Tirada limitada; pensada para coleccionistas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Powder Rangers Karte',
      description: `Rettet die Rangers. Rettet das Portemonnaie.

Limitierte Karte aus Aluminium mit dem Powder Rangers Artwork, gelasert in gebürstetes Metall – ein Sammlerstück fürs Portemonnaie aller AFTER OWL Fans.

Details:
- Gebürstetes Aluminium; lasergraviert
- Kreditkartenformat; passt in normale Kartenfächer
- Matt-schwarze Geschenkbox inklusive
- Limitierte Auflage; für Sammler

Getestet von der OG AFTER OWL.`,
    },
  },
  'monkey-spoon': {
    es: {
      name: 'Cucharilla Monkey',
      description: `Cucharilla mono. Con personalidad incluida.

Cucharilla de metal en miniatura con mango de mono: una pala de colección para manualidades, exhibición o hobby, con mucho carácter.

Detalles:
- Cucharilla de metal pulido con mango temático
- ~7-8cm de largo; cazoleta compacta
- Lavar a mano
- Pieza decorativa / de manualidades / de colección

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Monkey Löffel',
      description: `Affenlöffel. Charakter inklusive.

Miniatur-Metalllöffel mit Affen-Griff – ein Löffelchen mit Persönlichkeit für Basteln, Hobby und die Sammlervitrine.

Details:
- Polierter Metalllöffel mit Motivgriff
- ~7-8cm lang; kompakte Laffe
- Handwäsche
- Deko- / Bastel- / Sammlerstück

Getestet von der OG AFTER OWL.`,
    },
  },
  'kings-silver-spoon': {
    es: {
      name: 'Cucharilla plateada del Rey',
      description: `Cucharilla pequeña. Energía de plata.

Cucharilla de metal en miniatura en tono plata: una micropala de colección, hobby o manualidades con una silueta clásica y regia.

Detalles:
- Cucharilla de metal pulido; ~7-8cm de largo
- Cazoleta compacta tipo cazo
- Lavar a mano
- Pieza decorativa / de manualidades / de colección

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Silberlöffel des Königs',
      description: `Kleiner Löffel. Silberne Energie.

Miniatur-Löffel aus silberfarbenem Metall – ein Mini-Löffelchen für Sammler, Hobby und Basteln, mit klassisch royaler Silhouette.

Details:
- Polierter Metalllöffel; ~7-8cm lang
- Kompakte Schöpf-Laffe
- Handwäsche
- Deko- / Bastel- / Sammlerstück

Getestet von der OG AFTER OWL.`,
    },
  },
  'advanced-shovel': {
    es: {
      name: 'Advanced Shovel – Minipala',
      description: `Pala diminuta. Precisión enorme.

Minipala de metal con forma de pala en miniatura: para manualidades, bisutería, acuarios y dosificar con precisión en la cocina.

Detalles:
- Construcción en metal tipo acero inoxidable
- ~6-7cm de largo total
- Mango cómodo con apoyo para el pulgar
- Lavar a mano

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Advanced Shovel – Mini-Schaufel',
      description: `Winzige Schaufel. Große Präzision.

Mini-Löffel aus Metall in Form einer Miniaturschaufel – für Basteln, Schmuckherstellung, Aquaristik und genaues Dosieren in der Küche.

Details:
- Metall in Edelstahl-Optik
- ~6-7cm Gesamtlänge
- Bequemer Griff mit Daumenauflage
- Handwäsche

Getestet von der OG AFTER OWL.`,
    },
  },
  'ok-hole-shovel': {
    es: {
      name: 'Pala OK-Hole',
      description: `Pala más pequeña. La misma ambición.

Minipala de metal compacta, con silueta de pala diminuta, para manualidades, grava de acuario, bisutería y dosificar con precisión en la cocina.

Detalles:
- Construcción en metal tipo acero inoxidable
- ~5-6cm de largo total
- Mango con apoyo para el pulgar
- Lavar a mano

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'OK-Hole Schaufel',
      description: `Kleinere Schaufel. Gleicher Ehrgeiz.

Kompakter Mini-Löffel aus Metall in winziger Schaufelform – für Basteln, Aquarienkies, Schmuckherstellung und genaues Dosieren in der Küche.

Details:
- Metall in Edelstahl-Optik
- ~5-6cm Gesamtlänge
- Griff mit Daumenauflage
- Handwäsche

Getestet von der OG AFTER OWL.`,
    },
  },
  'mini-lab-spoon': {
    es: {
      name: 'Cucharilla de laboratorio',
      description: `Cucharilla diminuta. Pinta de laboratorio.

Minicucharilla de acero inoxidable con la silueta clásica de laboratorio de química: para manualidades, bisutería, acuarios y dosificar con precisión en la cocina.

Detalles:
- Acero inoxidable; acabado liso
- ~8cm de largo total, cazoleta estrecha
- Ligera, cabe en un estuche
- Lavar a mano

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Laborlöffel',
      description: `Winziger Löffel. Labor-Look.

Mini-Löffel aus Edelstahl mit klassischer Chemielabor-Silhouette – für Basteln, Schmuckherstellung, Aquaristik und genaues Dosieren in der Küche.

Details:
- Edelstahl; glatte Oberfläche
- ~8cm Gesamtlänge, schmale Laffe
- Leicht, passt ins Federmäppchen
- Handwäsche

Getestet von der OG AFTER OWL.`,
    },
  },
  'silver-glass-dispenser': {
    es: {
      name: 'Dosificador de cristal plateado con cucharilla',
      description: `Botecito mini. Cucharilla mini. Monada máxima.

Pequeño dosificador de cristal con tapa en acabado plata y minicucharilla integrada: para sales de baño, purpurina de manualidades, mezclas de especias o té a granel.

Detalles:
- Cuerpo de cristal con tapa de rosca en tono plata
- Minicucharilla integrada en la tapa
- Rellenable; cierre hermético
- Se vende vacío

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Silberner Glasspender mit Löffel',
      description: `Winziges Glas. Winziger Löffel. Maximal süß.

Kleiner Glasspender mit silberfarbenem Deckel und integriertem Mini-Löffel – für Badesalz, Bastelglitzer, Gewürzmischungen oder losen Tee.

Details:
- Glaskörper mit silberfarbenem Schraubdeckel
- Mini-Löffel im Deckel integriert
- Nachfüllbar; luftdicht
- Wird leer verkauft

Getestet von der OG AFTER OWL.`,
    },
  },
  'g1-dispenser': {
    es: {
      name: 'Dosificador G1 – Bote de viaje de bolsillo',
      description: `El G1. Cabe en la palma y va directo al bolsillo.

Minibote rellenable con pala integrada: bote de viaje de bolsillo para sales de baño, material de manualidades, hierbas o té a granel.

Detalles:
- Cuerpo compacto con tapa de rosca
- Minipala integrada en la tapa
- El cierre hermético mantiene el contenido seco
- Se vende vacío; rellenable

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'G1 Spender – Reisedöschen für die Tasche',
      description: `Der G1. Handflächengroß und taschenfertig.

Nachfüllbares Mini-Döschen mit integriertem Löffel – Reisedöschen für die Tasche, für Badesalz, Bastelbedarf, Kräuter oder losen Tee.

Details:
- Kompakter Körper mit Schraubdeckel
- Mini-Löffel im Deckel integriert
- Luftdichter Verschluss hält den Inhalt trocken
- Wird leer verkauft; nachfüllbar

Getestet von der OG AFTER OWL.`,
    },
  },
  'g2-dispenser': {
    es: {
      name: 'Dosificador G2 – Bote de viaje de bolsillo',
      description: `G2. Un poco más amplio, un poco más elegante.

Dosificador compacto y rellenable con pala integrada: bote de viaje de bolsillo para sales de baño, purpurina de manualidades, mezclas de hierbas o té a granel.

Detalles:
- Cuerpo compacto; tapa de rosca
- Pala integrada en la tapa
- El cierre hermético mantiene el contenido seco
- Se vende vacío; rellenable

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'G2 Spender – Reisedöschen für die Tasche',
      description: `G2. Ein bisschen geräumiger, ein bisschen schicker.

Kompakter, nachfüllbarer Spender mit eingebautem Löffel – Reisedöschen für die Tasche, für Badesalz, Bastelglitzer, Kräutermischungen oder losen Tee.

Details:
- Kompakter Körper; Schraubdeckel
- Löffel im Deckel integriert
- Luftdichter Verschluss hält den Inhalt trocken
- Wird leer verkauft; nachfüllbar

Getestet von der OG AFTER OWL.`,
    },
  },
  'quick-dispenser': {
    es: {
      name: 'Dosificador Quick',
      description: `Diminuto. Hermético. Sorprendentemente práctico.

Vial de cristal rellenable con tapón de rosca, en 36mm o 51mm, para sales de baño, purpurina de manualidades, muestras de especias o para guardar cosas en viaje.

Detalles:
- Cuerpo de cristal con tapón de rosca
- Cierre hermético
- Miniembudo incluido para rellenarlo fácilmente
- Se vende vacío

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Quick Spender',
      description: `Winzig. Dicht. Überraschend praktisch.

Nachfüllbares Glasfläschchen mit Schraubverschluss, in 36mm oder 51mm, für Badesalz, Bastelglitzer, Gewürzproben oder als Reiseaufbewahrung.

Details:
- Glaskörper mit Schraubverschluss
- Luftdicht
- Mini-Trichter zum einfachen Befüllen inklusive
- Wird leer verkauft

Getestet von der OG AFTER OWL.`,
    },
  },
  'weekend-dispenser': {
    es: {
      name: 'Dosificador The Weekender',
      description: `Tu finde, resuelto.

Bote metálico de rosca del tamaño de la palma con cucharilla extensible, perfecto para sales de baño, hierbas sueltas o pequeños suministros para llevar.

Detalles:
- Carcasa metálica con tapa de rosca
- Cámara rellenable, cierre hermético
- De bolsillo, con llavero
- Se vende vacío

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'The Weekender Spender',
      description: `Dein Wochenende, sortiert.

Handflächengroßes Metalldöschen mit Schraubdeckel und ausziehbarem Löffel, perfekt für Badesalz, lose Kräuter oder Kleinkram unterwegs.

Details:
- Metallgehäuse mit Schraubdeckel
- Nachfüllbare Kammer, luftdicht
- Taschenformat, mit Schlüsselring
- Wird leer verkauft

Getestet von der OG AFTER OWL.`,
    },
  },
  'silver-square-box': {
    es: {
      name: 'Kit caja cuadrada plateada',
      description: `Un cuadradito de metal que se gana su sitio en el bolsillo.

Estuche cuadrado y fino con acabado plata y cierre de presión seguro: lleva ordenados materiales de manualidades, piezas de bisutería, pastillas, púas o pequeños coleccionables.

Detalles:
- Acabado efecto acero cepillado; cierre a presión
- 8 × 8 cm; perfil fino, cabe en el bolsillo
- Compartimento interior para pequeños accesorios
- Organizador decorativo; contenido no incluido

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Silberne quadratische Box (Kit)',
      description: `Ein kleines Metallquadrat, das sich seinen Platz in der Tasche verdient.

Flaches, silberfarbenes quadratisches Etui mit sicherem Schnappverschluss – für Bastelkram, Schmuckteile, Tabletten, Plektren oder Sammelstücke, ordentlich sortiert.

Details:
- Finish in gebürsteter Stahloptik; Schnappverschluss
- 8 × 8 cm; flach, hosentaschentauglich
- Innenfach für kleines Zubehör
- Deko-Organizer – Inhalt nicht inklusive

Getestet von der OG AFTER OWL.`,
    },
  },
  'glass-tubes-set': {
    es: {
      name: 'Set de tubos de cristal',
      description: `Cinco tubitos, un estuche ordenado.

Set de 5 tubos de cristal de colores en una caja negra, disponible en 7,6cm o 10,1cm.

Detalles:
- 5 tubos de cristal borosilicato
- Estuche negro protector
- Dos largos
- Set para manualidades y coleccionistas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Glasröhrchen-Set',
      description: `Fünf kleine Röhrchen, ein ordentliches Etui.

Set aus 5 bunten Glasröhrchen in einer schwarzen Aufbewahrungsbox, erhältlich in 7,6cm oder 10,1cm.

Details:
- 5 Röhrchen aus Borosilikatglas
- Schützendes schwarzes Etui
- Zwei Längen
- Bastel- und Sammlerset

Getestet von der OG AFTER OWL.`,
    },
  },
  'storage-grinder': {
    es: {
      name: 'Molinillo con depósito',
      description: `Muele arriba. Guarda abajo.

Molinillo de cocina dos en uno con base de almacenaje desenroscable: muele hierbas y especias arriba y guarda lo molido bien ordenado abajo.

Detalles:
- Cuerpo de aleación de zinc con dientes afilados
- Base roscada para guardar lo molido limpio
- Compacto, ~40mm de diámetro; ideal para viajar
- Los colores varían; envío surtido

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Grinder mit Vorratsbehälter',
      description: `Oben mahlen. Unten lagern.

Zwei-in-eins Küchengrinder mit abschraubbarem Vorratsboden – oben Kräuter und Gewürze mahlen, unten das Gemahlene ordentlich aufbewahren.

Details:
- Körper aus Zinklegierung mit scharfen Mahlzähnen
- Gewindeboden für saubere Aufbewahrung des Gemahlenen
- Kompakt, ~40mm Durchmesser; reisefreundlich
- Farben variieren – Versand sortiert

Getestet von der OG AFTER OWL.`,
    },
  },
  'hand-crank-machine': {
    es: {
      name: 'Máquina de manivela',
      description: `Molienda de la vieja escuela. Acabado de la nueva.

Molinillo manual de manivela para hierbas y especias: cabe en un cajón, viaja en la mochila y muele con textura uniforme en unas pocas vueltas.

Detalles:
- Cuerpo de aleación de zinc apta para alimentos, con dientes de acero inoxidable
- Parte superior extraíble para cargar y limpiar fácilmente
- Manivela ergonómica plegable
- Cámara superior apta para lavavajillas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Kurbelmühle',
      description: `Old-School-Mahlen. New-School-Finish.

Manueller Kurbelgrinder für Kräuter und Gewürze – passt in die Schublade, reist im Rucksack mit und mahlt mit ein paar Umdrehungen gleichmäßig fein.

Details:
- Körper aus lebensmittelechter Zinklegierung mit Edelstahlzähnen
- Abnehmbares Oberteil zum einfachen Befüllen und Reinigen
- Ergonomische, einklappbare Kurbel
- Obere Kammer spülmaschinenfest

Getestet von der OG AFTER OWL.`,
    },
  },
  '4in1-mirror': {
    es: {
      name: 'Espejo plegable 4 en 1',
      description: `Cuatro ángulos. Un espejo de bolsillo.

Un ingenioso espejo plegable con cuatro superficies interiores (normal, de aumento y en ángulo) para retoques rápidos en cualquier parte.

Detalles:
- Diseño plegable de 4 paneles; varios ángulos de visión
- Carcasa fina de plástico; cabe en el bolsillo
- Espejos resistentes a los arañazos
- Incluye un pequeño paño de limpieza

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '4-in-1 Klappspiegel',
      description: `Vier Winkel. Ein Taschenspiegel.

Ein cleverer Klappspiegel mit vier Spiegelflächen innen – normal, vergrößernd und geneigt – für schnelles Nachbessern überall.

Details:
- Klappbares 4-Flächen-Design; mehrere Blickwinkel
- Flache Kunststoffschale; passt in die Hosentasche
- Kratzfeste Spiegelflächen
- Mit kleinem Putztuch

Getestet von der OG AFTER OWL.`,
    },
  },
  'after-owl-mirror': {
    es: {
      name: 'Espejo plegable AFTER OWL',
      description: `El espejo de bolsillo con el búho.

Espejo de bolsillo plegable de doble cara en dos ediciones: The Good One (construcción mejorada, bisagra más suave, espejo más grueso) y Budget Buddy (cumple y cuesta menos).

Detalles:
- Doble espejo interior
- Carcasa fina que cabe en cualquier bolsillo
- Logo AFTER OWL
- Ideal para viajar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'AFTER OWL Klappspiegel',
      description: `Der Taschenspiegel mit der Eule drauf.

Doppelseitiger Klapp-Taschenspiegel in zwei Editionen: The Good One (bessere Verarbeitung, sanfteres Scharnier, dickerer Spiegel) und Budget Buddy (macht den Job, kostet weniger).

Details:
- Zwei Spiegel innen
- Flache Schale, passt in jede Tasche
- AFTER OWL Logo
- Reisefreundlich

Getestet von der OG AFTER OWL.`,
    },
  },
  'keta-horse-mirror': {
    es: {
      name: 'Espejo plegable KETA Horse',
      description: `Espejo plegable. Mucha energía KETA Horse.

Espejo plegable de bolsillo con un gráfico «KETA Horse» bien potente: ábrelo para un retoque rápido, ciérralo y al bolsillo.

Detalles:
- Diseño plegable con doble bisagra; compacto cerrado (~8x8cm)
- Espejo resistente a los arañazos
- Carcasa ligera de plástico con gráfico impreso
- Cabe en cualquier funda, riñonera o bolsillo

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'KETA Horse Klappspiegel',
      description: `Klappspiegel. Viel KETA-Horse-Energie.

Klappspiegel im Taschenformat mit kräftiger „KETA Horse"-Grafik – aufklappen zum schnellen Nachbessern, zuklappen und ab in die Tasche.

Details:
- Klappdesign mit Doppelscharnier; geschlossen kompakt (~8x8cm)
- Kratzfeste Spiegelfläche
- Leichte Kunststoffschale mit bedruckter Grafik
- Passt in jedes Etui, jede Bauchtasche und Hosentasche

Getestet von der OG AFTER OWL.`,
    },
  },
  'heavy-glass-plate': {
    es: {
      name: 'Plancha de cristal pesada',
      description: `Cristal con peso. Líneas limpias. Sorprendentemente útil.

Una plancha redonda de cristal transparente con borde martillado y facetado que vive en tu escritorio como posavasos, bandeja para liar hierbas, vaciabolsillos para joyas o pieza decorativa.

Detalles:
- Cristal transparente redondo; borde martillado/facetado
- Sensación sólida y pesada
- Hace de posavasos, bandeja o joyero
- Se limpia con un paño suave

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Schwere Glasplatte',
      description: `Gewichtiges Glas. Klare Linien. Überraschend nützlich.

Eine runde, klare Glasplatte mit gehämmertem, facettiertem Rand – auf dem Schreibtisch als Untersetzer, Drehunterlage für Kräuter, Schmuckablage oder Deko-Stück.

Details:
- Rundes Klarglas; gehämmerter/facettierter Rand
- Massiv und schwer in der Hand
- Auch als Untersetzer, Tablett oder Schmuckschale
- Mit einem weichen Tuch abwischen

Getestet von der OG AFTER OWL.`,
    },
  },
  'line-king-plate': {
    es: {
      name: 'Plancha de cristal cuadrada The Line King',
      description: `Plana, pesada y preciosamente rara.

Una pequeña bandeja cuadrada de cristal con el arte de The Line King: vive en tu escritorio como posavasos, joyero o bandeja para liar hierbas.

Detalles:
- Plancha de cristal cuadrada
- Arte de The Line King
- Posavasos / vaciabolsillos / bandeja para hierbas
- Se limpia con un paño suave

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'The Line King quadratische Glasplatte',
      description: `Flach, schwer, wunderbar schräg.

Ein kleines quadratisches Glastablett mit dem The Line King Artwork – auf dem Schreibtisch als Untersetzer, Schmuckschale oder Drehunterlage für Kräuter.

Details:
- Quadratische Glasplatte
- The Line King Artwork
- Untersetzer / Ablage / Kräuterunterlage
- Mit einem weichen Tuch abwischen

Getestet von der OG AFTER OWL.`,
    },
  },
  'keta-pan-plate': {
    es: {
      name: 'Plancha de cristal cuadrada KETA Pan',
      description: `Plana, pesada y preciosamente rara.

Una pequeña bandeja cuadrada de cristal con el arte de KETA Pan: vive en tu escritorio como posavasos, joyero o bandeja para liar hierbas.

Detalles:
- Plancha de cristal cuadrada
- Arte de KETA Pan
- Posavasos / vaciabolsillos / bandeja para hierbas
- Se limpia con un paño suave

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'KETA Pan quadratische Glasplatte',
      description: `Flach, schwer, wunderbar schräg.

Ein kleines quadratisches Glastablett mit dem KETA Pan Artwork – auf dem Schreibtisch als Untersetzer, Schmuckschale oder Drehunterlage für Kräuter.

Details:
- Quadratische Glasplatte
- KETA Pan Artwork
- Untersetzer / Ablage / Kräuterunterlage
- Mit einem weichen Tuch abwischen

Getestet von der OG AFTER OWL.`,
    },
  },
  'keta-horse-plate': {
    es: {
      name: 'Plancha de cristal KETA Horse',
      description: `Plana, pesada y preciosamente rara.

Una pequeña bandeja cuadrada de cristal ahumado con el icónico gráfico de KETA Horse impreso: vive en tu escritorio como posavasos, joyero o bandeja para liar hierbas.

Detalles:
- Cristal grueso tipo templado de ~10x10cm
- Arte KETA Horse impreso; cantos pulidos
- Posavasos / vaciabolsillos / bandeja para hierbas
- Se limpia con un paño suave

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'KETA Horse Glasplatte',
      description: `Flach, schwer, wunderbar schräg.

Ein kleines quadratisches Tablett aus Rauchglas mit der ikonischen KETA Horse Grafik – auf dem Schreibtisch als Untersetzer, Schmuckschale oder Drehunterlage für Kräuter.

Details:
- ~10x10cm dickes Glas in Hartglas-Art
- Aufgedrucktes KETA Horse Artwork; polierte Kanten
- Untersetzer / Ablage / Kräuterunterlage
- Mit einem weichen Tuch abwischen

Getestet von der OG AFTER OWL.`,
    },
  },
  'car-key-scale': {
    es: {
      name: 'Báscula llave de coche "The G"',
      description: `Precisión en la palma de la mano.

Una báscula digital de bolsillo dentro de una carcasa con forma de llave de coche: para joyas, coleccionables, especias y manualidades que necesitan un peso exacto, hasta 0,01g.

Detalles:
- Rango de precisión: 0,01g – 100g
- Carcasa con forma de llave de coche y tapa protectora
- Botones de tara/unidad/modo; pantalla LED
- Funciona con pilas (incluidas)

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„The G" Autoschlüssel-Waage',
      description: `Präzision in deiner Handfläche.

Eine digitale Taschenwaage in einem Gehäuse im Autoschlüssel-Look – für Schmuck, Sammelstücke, Gewürze und Bastelkram, der aufs Gramm genau sein muss, bis 0,01g.

Details:
- Messbereich: 0,01g – 100g
- Gehäuse in Autoschlüsselform mit Schutzdeckel
- Tara-/Einheiten-/Modustasten; LED-Display
- Batteriebetrieben (Batterien inklusive)

Getestet von der OG AFTER OWL.`,
    },
  },
  'fire-leash': {
    es: {
      name: 'Fire Leash',
      description: `Lleva lo esencial bien atado.

Cordón en espiral con estampado de llamas y un mosquetón resistente: engancha llaves, acreditaciones o una funda y llévalas sujetas a la trabilla del cinturón.

Detalles:
- Cordón en espiral elástico con mosquetón metálico y anilla
- Estampado de llamas; acabado rojo/naranja intenso
- Se estira hasta ~60cm
- Se engancha a trabillas, correas de bolso y cremalleras

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Fire Leash',
      description: `Halt deine Essentials an der kurzen Leine.

Spiral-Lanyard mit Flammen-Print und robustem Karabiner – Schlüssel, Badges oder ein Etui einhängen und sicher an der Gürtelschlaufe tragen.

Details:
- Dehnbares Spiral-Lanyard mit Metallkarabiner und Schlüsselring
- Flammen-Print; kräftiges Rot/Orange
- Dehnt sich auf ~60cm
- Hält an Gürtelschlaufen, Taschengurten und Reißverschlüssen

Getestet von der OG AFTER OWL.`,
    },
  },
  'laser-hip-bag': {
    es: {
      name: 'Riñonera Laser',
      description: `Líneas láser con alma de riñonera.

Riñonera con acabado láser brillante y correa ajustable: caben el móvil, la cartera y lo esencial del festival, y refleja cada destello del escenario.

Detalles:
- Exterior de PU con acabado láser reflectante
- Correa ajustable a la cintura o cruzada
- Compartimento principal con cremallera + bolsillo interior
- Carcasa exterior resistente al agua

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Laser Bauchtasche',
      description: `Laserlinien treffen Bauchtaschen-Leben.

Glänzende Bauchtasche im Laser-Finish mit verstellbarem Gurt – fasst Handy, Portemonnaie und Festival-Essentials und fängt jeden Bühnenblitz ein.

Details:
- Reflektierende PU-Außenseite im Laser-Finish
- Verstellbarer Gurt für Hüfte oder crossbody
- Hauptfach mit Reißverschluss + Innentasche
- Wasserabweisende Außenhülle

Getestet von der OG AFTER OWL.`,
    },
  },
  'fan-mushrooms': {
    es: {
      name: 'Abanico rave PsyShroom',
      description: `Brisa de bolsillo con mucho estilo.

Abanico plegable de festival con estampado de setas neón: 33cm abierto, del tamaño de la palma cerrado, hecho para pistas calientes y colas largas.

Detalles:
- Se abre a 33cm con varillas suaves tipo bambú
- Estampado de setas neón a todo color sobre tela de nailon
- Con un pequeño cordón para la muñeca
- Se pliega plano y cabe en una riñonera

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'PsyShroom Rave-Fächer',
      description: `Eine Brise für die Tasche, mit ordentlich Style.

Faltbarer Festival-Fächer mit Neon-Pilz-Print – 33cm offen, handflächengroß zusammengeklappt, gemacht für heiße Dancefloors und lange Schlangen.

Details:
- Öffnet sich auf 33cm, mit glatten Stäben in Bambus-Optik
- Vollfarbiger Neon-Pilz-Print auf Nylonstoff
- Mit kleiner Handschlaufe
- Lässt sich flach in die Bauchtasche falten

Getestet von der OG AFTER OWL.`,
    },
  },
  'fan-electric-waves': {
    es: {
      name: 'Abanico – Electric Waves',
      description: `Ondas eléctricas. Pista eléctrica.

Abanico plegable de festival con estampado ondulado «Electric Waves»: se abre a 33cm para mover aire de verdad y se pliega plano para la riñonera.

Detalles:
- Se abre a 33cm; varillas plegables suaves
- Estampado de ondas sobre tela de nailon
- Cordón de muñeca para tenerlo a mano
- Ligero y fácil de llevar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Fächer – Electric Waves',
      description: `Elektrische Wellen. Elektrischer Dancefloor.

Faltbarer Festival-Fächer mit welligem „Electric Waves"-Print – öffnet sich auf 33cm für richtig Luft, faltet sich flach für die Bauchtasche.

Details:
- Öffnet sich auf 33cm; glatte Faltstäbe
- Wellenmuster auf Nylonstoff
- Handschlaufe für schnellen Zugriff
- Leicht und gut zu verstauen

Getestet von der OG AFTER OWL.`,
    },
  },
  'fan-shining-silver': {
    es: {
      name: 'Abanico – Shining Silver',
      description: `Un destello plateado, un golpe de aire fresco.

Abanico plegable de festival en plata brillante: pilla la luz, te refresca y cabe en el bolsillo.

Detalles:
- Se abre a 33cm; varillas plegables resistentes
- Tela plateada reflectante con acabado suave
- Cordón de muñeca para llevarlo fácil
- Se pliega plano para la riñonera y el kit de festival

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Fächer – Shining Silver',
      description: `Ein silberner Blitz, ein Schwall kühler Luft.

Faltbarer Festival-Fächer in schimmerndem Silber – fängt das Licht ein, kühlt dich runter, passt in die Tasche.

Details:
- Öffnet sich auf 33cm; stabile Faltstäbe
- Reflektierender Silberstoff mit glattem Finish
- Handschlaufe zum bequemen Tragen
- Faltet sich flach für Bauchtasche und Festival-Kit

Getestet von der OG AFTER OWL.`,
    },
  },
  'bottle-holder': {
    es: {
      name: 'Portabotellas con correa al hombro',
      description: `Manos libres. Agua a mano.

Portabotellas negro con correa ajustable para el hombro: vale para la mayoría de botellas y te deja las manos libres para bailar, hacer fotos o cargar con los snacks.

Detalles:
- Cinta resistente con anilla en D metálica y hebilla de presión
- Largo ajustable; cruzado o al hombro
- Para botellas estándar (~500ml-1L)
- Lavar a máquina en frío; secar al aire

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Flaschenhalter mit Schultergurt',
      description: `Hände frei. Wasser griffbereit.

Schwarzer Flaschenhalter mit verstellbarem Schultergurt – passt für die meisten Wasserflaschen und macht die Hände frei fürs Tanzen, Fotografieren oder Snacks-Tragen.

Details:
- Robustes Gurtband mit Metall-D-Ring und Steckschnalle
- Verstellbare Länge; crossbody oder über die Schulter
- Für Standardflaschen (~500ml-1L)
- Maschinenwäsche kalt; an der Luft trocknen

Getestet von der OG AFTER OWL.`,
    },
  },
  'water-bottle-lanyard': {
    es: {
      name: 'Cordón para botella de agua',
      description: `La botella, con correa.

Cordón ajustable con banda de silicona que se engancha al cuello de casi cualquier botella y la convierte en compañera manos libres, cruzada o en la trabilla. En morado, marrón o negro.

Detalles:
- Sujeción de silicona elástica, vale para la mayoría de botellas
- Mosquetón metálico y anilla incluidos
- Correa tejida ajustable

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Wasserflaschen-Lanyard',
      description: `Die Wasserflasche an der Leine.

Verstellbares Lanyard mit Silikonband, das an fast jeden Flaschenhals passt und jede Flasche zum freihändigen Begleiter macht, crossbody oder an der Gürtelschlaufe. In Lila, Braun oder Schwarz.

Details:
- Dehnbare Silikon-Halterung, passt an die meisten Flaschen
- Metallkarabiner und Schlüsselring inklusive
- Verstellbarer gewebter Gurt

Getestet von der OG AFTER OWL.`,
    },
  },
  'pocket-wristband': {
    es: {
      name: 'Muñequera negra con bolsillo',
      description: `La muñequera con un truco escondido.

Muñequera negra con un discreto bolsillo de cremallera para dinero, la llave de la taquilla o una nota doblada. Elige la clásica fina o la versión de forro polar, más calentita.

Detalles:
- Se adapta a la mayoría de muñecas
- Compartimento oculto con cremallera
- Lavable
- Look fino y discreto

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Schwarzes Armband mit Tasche',
      description: `Das Armband mit dem versteckten Move.

Schwarzes Armband mit diskreter Reißverschlusstasche für Bargeld, den Spindschlüssel oder einen gefalteten Zettel. Wähl das dünne Classic oder die kuschelige Fleece-Version.

Details:
- Passt an die meisten Handgelenke
- Verstecktes Reißverschlussfach
- Waschbar
- Schmal und unauffällig

Getestet von der OG AFTER OWL.`,
    },
  },
  'high-five-pouch': {
    es: {
      name: 'Neceser con mensaje "High-Five"',
      description: `Un neceser con opiniones firmes.

Neceser de lona con un mensaje «high-five» descarado: guarda lo esencial con la actitud justa.

Detalles:
- Lona de algodón resistente; frontal serigrafiado
- Cremallera tipo YKK; base plana
- ~22x14cm; caben brochas y polveras
- Interior se limpia con un paño; exterior, limpieza en seco por zonas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„High-Five" Statement-Täschchen',
      description: `Ein Kosmetiktäschchen mit klarer Meinung.

Kosmetiktasche aus Canvas mit frechem High-Five-Statement – hält deine Essentials mit genau der richtigen Portion Attitude.

Details:
- Robustes Baumwoll-Canvas; Front im Siebdruck
- Reißverschluss im YKK-Stil; flacher Boden
- ~22x14cm; passt für Pinsel und Puderdosen
- Innen abwischbar; außen punktuell reinigen

Getestet von der OG AFTER OWL.`,
    },
  },
  'high-five-tote': {
    es: {
      name: 'Tote bag "High-Five"',
      description: `Una tote para los high-fives de cada día.

Tote de lona de algodón con el estampado «Chair High-Five»: amplia, resistente, la bolsa que coges para la compra, los bolos y el gimnasio.

Detalles:
- Lona de algodón gruesa, asas reforzadas
- Gráfico potente, resistente a la decoloración
- Caben un portátil de 13", la compra o el kit de festival
- Lavar a máquina en frío y del revés

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„High-Five" Tote Bag',
      description: `Eine Tote für tägliche High-Fives.

Tote aus Baumwoll-Canvas mit „Chair High-Five"-Print – geräumig, stabil, die Tasche, die du für Einkauf, Gigs und Gym schnappst.

Details:
- Schweres Baumwoll-Canvas, verstärkte Henkel
- Kräftiger Grafikprint – farbecht
- Fasst einen 13"-Laptop, Einkäufe oder das Festival-Kit
- Maschinenwäsche kalt, auf links

Getestet von der OG AFTER OWL.`,
    },
  },
  'oh-shit-kit': {
    es: {
      name: 'Bolsa OH SHIT KIT',
      description: `Para esos momentos «oh, no» de la vida festivalera.

Divertido neceser de lona roja con el estampado «OH SHIT KIT»: guarda snacks, tiritas, pañuelos, gomas del pelo y todo lo que mantiene un día largo bajo control.

Detalles:
- Lona roja gruesa; gráfico serigrafiado
- Cremallera tipo YKK; compartimento principal amplio
- ~22x15cm; cabe en una tote o mochila
- Bolsa de kit con guasa; contenido no incluido

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'OH SHIT KIT Tasche',
      description: `Für die „Oh nein"-Momente im Festivalleben.

Lustiges Täschchen aus rotem Canvas mit „OH SHIT KIT"-Aufdruck – für Snacks, Pflaster, Taschentücher, Haargummis und alles, was einen langen Tag am Laufen hält.

Details:
- Schweres rotes Canvas; Grafik im Siebdruck
- Reißverschluss im YKK-Stil; geräumiges Hauptfach
- ~22x15cm; passt in Tote oder Rucksack
- Spaß-Kit-Tasche – Inhalt nicht inklusive

Getestet von der OG AFTER OWL.`,
    },
  },
  'illegal-stuff-pouch': {
    es: {
      name: 'Neceser con mensaje "Illegal Stuff"',
      description: `Contenido: por determinar.

Neceser de lona natural con el icónico estampado «All Kinds of Stuff in Here»: un neceser con cremallera que siempre triunfa, con sitio para el caos de cada día.

Detalles:
- Lona de algodón sin blanquear; frontal estampado
- Tirador de cremallera metálico; interior amplio
- ~22x15cm; va plano en la mochila
- Lavar a mano en frío; dar forma y secar al aire

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„Illegal Stuff" Statement-Täschchen',
      description: `Inhalt: noch offen.

Täschchen aus naturfarbenem Canvas mit dem ikonischen „All Kinds of Stuff in Here"-Print – ein Reißverschlusstäschchen, das immer ankommt, mit Platz für das tägliche Chaos.

Details:
- Ungebleichtes Baumwoll-Canvas; bedruckte Front
- Metall-Zipper; geräumiges Inneres
- ~22x15cm; liegt flach im Rucksack
- Handwäsche kalt; in Form ziehen und an der Luft trocknen

Getestet von der OG AFTER OWL.`,
    },
  },
  'invisible-friends-tote': {
    es: {
      name: 'Tote bag "Invisible Friends"',
      description: `Una bolsa con historia.

Tote de lona de algodón con el lema «Contains Invisible Friends and Questionable Substances»: misteriosa, juguetona y hecha para llevar tu compra de verdad.

Detalles:
- Lona de algodón gruesa; asas reforzadas
- Gráfico serigrafiado; el color aguanta lavado tras lavado
- Interior amplio: caben portátil + comida + kit de festival
- Lavar a máquina en frío y del revés

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„Invisible Friends" Tote Bag',
      description: `Eine Tasche mit Vorgeschichte.

Tote aus Baumwoll-Canvas mit dem Spruch „Contains Invisible Friends and Questionable Substances" – geheimnisvoll, verspielt und gemacht für deine echten Einkäufe.

Details:
- Schweres Baumwoll-Canvas; verstärkte Henkel
- Grafik im Siebdruck; farbecht Wäsche für Wäsche
- Geräumig: Laptop + Mittagessen + Festival-Kit passen rein
- Maschinenwäsche kalt, auf links

Getestet von der OG AFTER OWL.`,
    },
  },
  'bomb-tote-leopard': {
    es: {
      name: 'Tote "This Bag Contains A Bomb" – Leopardo',
      description: `Una tote que abre conversaciones.

Tote de lona con estampado de leopardo y un lema con mucha guasa: la bolsa que te gana miradas en el súper y high-fives en el festival.

Detalles:
- Lona resistente con estampado de leopardo y texto serigrafiado
- Asas reforzadas; caben portátil, libros y kit de festival
- Cuerpo de ~40x35cm; cómoda al hombro
- Lavar a máquina en frío y del revés

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„This Bag Contains A Bomb" Tote – Leopard',
      description: `Eine Tote, die Gespräche anfängt.

Canvas-Tote mit Leopardenmuster und frechem Spruch – die Tasche, die dir im Supermarkt Blicke und auf dem Festival High-Fives einbringt.

Details:
- Robustes Canvas mit Leopardenprint und Text im Siebdruck
- Verstärkte Henkel; passt für Laptop, Bücher, Festival-Kit
- Korpus ~40x35cm; bequem über der Schulter
- Maschinenwäsche kalt, auf links

Getestet von der OG AFTER OWL.`,
    },
  },
  'smuggling-sunshine-tote': {
    es: {
      name: 'Tote bag "Smuggling Sunshine"',
      description: `Llévala a lo grande. Llévala ligera.

Tote de lona de algodón con el gráfico «Smuggling Sunshine and Maybe Other Things»: bolsa diaria amplia y con mucha actitud.

Detalles:
- Lona de algodón gruesa; asas reforzadas
- Frontal serigrafiado
- Caben un portátil de 13", la compra o el kit de festival
- Lavar a máquina en frío y del revés

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„Smuggling Sunshine" Tote Bag',
      description: `Laut tragen. Leicht tragen.

Tote aus Baumwoll-Canvas mit der Grafik „Smuggling Sunshine and Maybe Other Things" – geräumiger Alltagsbegleiter mit ordentlich Attitude.

Details:
- Schweres Baumwoll-Canvas; verstärkte Henkel
- Front im Siebdruck
- Fasst einen 13"-Laptop, Einkäufe oder das Festival-Kit
- Maschinenwäsche kalt, auf links

Getestet von der OG AFTER OWL.`,
    },
  },
  'bomb-thermo-bag': {
    es: {
      name: 'Bolsa térmica "This Bag Contains A Bomb"',
      description: `Mantiene frías las bebidas. Y todas las miradas pegadas.

Bolsa térmica aislante con el estampado de guasa «This Bag Contains A Bomb»: nevera aprobada por el festival para el almuerzo, las cervezas del camping y el contrabando de snacks.

Detalles:
- Forro aislante que mantiene el contenido fresco durante horas
- Cierre superior con cremallera; asa de transporte arriba
- Frontal estampado; exterior se limpia con un paño
- Caben 6 latas, bocadillos o un pequeño picnic

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„This Bag Contains A Bomb" Thermotasche',
      description: `Hält Getränke kalt. Und alle Blicke fest.

Isolierte Thermotasche mit dem frechen „This Bag Contains A Bomb"-Print – festivalerprobte Kühltasche für die Mittagspause, Campingplatz-Bier und Snack-Schmuggel.

Details:
- Isoliertes Innenfutter hält den Inhalt stundenlang kühl
- Reißverschluss oben; Tragegriff oben
- Bedruckte Front; Außenseite abwischbar
- Fasst 6 Dosen, Sandwiches oder ein kleines Picknick

Getestet von der OG AFTER OWL.`,
    },
  },
  'candy-purse': {
    es: {
      name: 'Monedero Candy AFTER OWL',
      description: `Monedero mini, personalidad enorme.

Monedero en miniatura con estampado AFTER OWL y mosquetón de llavero, para monedas o chuches: guarda auriculares, púas, chicles o entradas de festival.

Detalles:
- Exterior de PU con cierre de cremallera
- Anilla en D para el bolso o la trabilla
- ~10x8cm; caben auriculares, monedas o tarjetas
- Se limpia con un paño húmedo

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'AFTER OWL Candy Purse',
      description: `Winziges Täschchen, große Persönlichkeit.

Mini-Portemonnaie für Münzen oder Süßes mit AFTER OWL Print und Schlüsselanhänger-Clip – für Earbuds, Plektren, Kaugummi oder Festivaltickets.

Details:
- PU-Außenseite mit Reißverschluss
- D-Ring-Clip für Tasche oder Gürtelschlaufe
- ~10x8cm; passt für Earbuds, Münzen, Karten
- Mit einem feuchten Tuch abwischen

Getestet von der OG AFTER OWL.`,
    },
  },
  'secret-banana': {
    es: {
      name: 'Plátano secreto',
      description: `Un plátano que no es un plátano.

Estuche de plástico con forma de plátano realista y un compartimento oculto desenroscable: queda en el frutero o en la bolsa del almuerzo sin que nadie lo mire dos veces.

Detalles:
- Carcasa de plástico con forma de plátano; acabado mate
- La parte superior se desenrosca y deja ver la cámara interior
- Ligero; ~18cm de largo
- Escondite camuflado de broma

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Geheime Banane',
      description: `Eine Banane, die keine Banane ist.

Realistisches Kunststoffetui in Bananenform mit verstecktem Schraubfach – liegt in der Obstschale oder in der Brotdose, ohne dass jemand zweimal hinschaut.

Details:
- Kunststoffschale in Bananenform; mattes Finish
- Abschraubbare Spitze gibt die Innenkammer frei
- Leicht; ~18cm lang
- Getarntes Versteck mit Augenzwinkern

Getestet von der OG AFTER OWL.`,
    },
  },
  'mesh-candy-bag': {
    es: {
      name: 'Bolsita de malla transparente',
      description: `Transparente. Lista para los snacks.

Minibolsa de malla transparente con cierre de cordón: para chuches, pequeños gadgets y lo esencial del festival que quieres encontrar a tientas.

Detalles:
- Cuerpo suave de PVC transparente/malla
- Cierre de cordón con tope
- ~15x20cm; ultraligera
- Se limpia con un enjuague rápido

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Transparentes Netz-Candy-Bag',
      description: `Durchsichtig. Snack-bereit.

Transparentes Mini-Netztäschchen mit Kordelzug – für Süßes, kleine Gadgets und Festival-Essentials, die du blind ertasten willst.

Details:
- Weicher Körper aus transparentem PVC/Netz
- Kordelzug mit Stopper
- ~15x20cm; ultraleicht
- Kurz abspülen zum Reinigen

Getestet von der OG AFTER OWL.`,
    },
  },
  'ladies-emergency-bag': {
    es: {
      name: 'Bolsa de aseo de emergencia mini para chicas',
      description: `Bolsa de aseo de emergencia mini para chicas de 700cc, lista para el festival.

El kit de higiene portátil imprescindible. Bolsa compacta, capacidad seria.`,
    },
    de: {
      name: 'Mini-Notfall-Toilettenbeutel für Frauen',
      description: `700cc Mini-Notfall-Toilettenbeutel für Frauen – festivalbereit.

Das unverzichtbare Hygiene-Kit für unterwegs. Kompakter Beutel, ernsthaftes Fassungsvermögen.`,
    },
  },
  'embrace-cap': {
    es: {
      name: 'Gorra EMBRACE',
      description: `EMBRACE la mala iluminación.

Gorra dad cap de perfil bajo con «EMBRACE» bordado: copa blanda, visera curva y cierre ajustable atrás.

Detalles:
- Mezcla de algodón; cierre con hebilla metálica
- Bordado frontal limpio: puntada densa que no destiñe
- Talla única para la mayoría (55-60cm)
- Lavar a mano en frío; dar forma y secar al aire

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'EMBRACE Cap',
      description: `EMBRACE das schlechte Licht.

Flache Dad Cap mit gesticktem „EMBRACE"-Schriftzug – weiche Krone, gebogener Schirm, hinten verstellbar.

Details:
- Baumwollmischung; Metallschnalle
- Saubere Frontstickerei – dichter, farbechter Stich
- Einheitsgröße für die meisten (55-60cm)
- Handwäsche kalt; in Form ziehen und an der Luft trocknen

Getestet von der OG AFTER OWL.`,
    },
  },
  'agent-khole-cap': {
    es: {
      name: 'Gorra Agent K.Hole',
      description: `Para quien siempre encuentra el afterparty.

Gorra dad cap de perfil bajo con un escudo bordado «Agent K.Hole» con mucha guasa: estructura blanda, visera curva y cierre ajustable atrás.

Detalles:
- Mezcla de algodón; cierre trasero con hebilla metálica
- Bordado frontal limpio, denso y que no destiñe
- Talla única para la mayoría (55-60cm)
- Se envía plegada; dale vapor a la copa si hace falta

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Agent K.Hole Cap',
      description: `Für die eine Person, die immer die Afterparty findet.

Flache Dad Cap mit verspieltem gesticktem „Agent K.Hole"-Wappen – weiche Struktur, gebogener Schirm, hinten verstellbar.

Details:
- Baumwollmischung; Metallschnalle hinten
- Frontstickerei sauber, dicht und farbecht
- Einheitsgröße für die meisten (55-60cm)
- Wird flach verschickt; Krone bei Bedarf mit Dampf aufplustern

Getestet von der OG AFTER OWL.`,
    },
  },
  'i-pee-in-pools-cap': {
    es: {
      name: 'Gorra I Pee In Pools',
      description: `Etiqueta de piscina, rota. Estilo, intacto.

Gorra dad cap de perfil medio con una frase bordada muy irónica, hecha para campos de festival, tardes vagas y noches ruidosas.

Detalles:
- Copa estructurada de mezcla de algodón con visera curva y cierre de presión ajustable
- Frase «I Pee In Pools» bordada delante: puntada limpia que no se apaga
- Talla única para la mayoría; para cabezas de 55-60cm
- Probada por el OG AFTER OWL en tres continentes y cero piscinas cubiertas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'I Pee In Pools Cap',
      description: `Pool-Etikette: gebrochen. Style: intakt.

Mittelhohe Dad Cap mit gesticktem Augenzwinker-Statement, gemacht für Festivalwiesen, faule Nachmittage und laute Nächte.

Details:
- Strukturierte Krone aus Baumwollmischung mit gebogenem Schirm und verstellbarem Druckverschluss
- Gesticktes „I Pee In Pools"-Statement vorne – sauberer Stich, verblasst nicht
- Einheitsgröße für die meisten; für Köpfe von 55-60cm
- Getestet von der OG AFTER OWL auf drei Kontinenten und in null Hallenbädern

Getestet von der OG AFTER OWL.`,
    },
  },
  'after-owl-sun-hat': {
    es: {
      name: 'Sombrero plegable AFTER OWL',
      description: `Se guarda plano. Se despliega en sombra.

Sombrero plegable de ala ancha con bordado AFTER OWL: se enrolla en la mochila y recupera la forma al llegar.

Detalles:
- Copa suave de mezcla de algodón con ala con alambre que mantiene la forma
- Tejido apto para UPF; ayuda a proteger la cara y el cuello del sol
- Se pliega plano para viajar; recupera la forma sin arrugas
- Talla única (cordón ajustable para la barbilla los días de viento)

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'AFTER OWL faltbarer Sonnenhut',
      description: `Packt sich flach. Faltet sich zu Schatten auf.

Faltbarer Sonnenhut mit breiter Krempe und AFTER OWL Stickerei – rollt sich im Rucksack zusammen und springt bei der Ankunft wieder in Form.

Details:
- Weiche Krone aus Baumwollmischung mit Drahtkrempe, die in Form bleibt
- UPF-freundlicher Stoff; hält die Sonne von Gesicht und Nacken fern
- Faltet sich flach zum Reisen; springt ohne Knicke zurück
- Einheitsgröße (verstellbares Kinnband für windige Tage)

Getestet von der OG AFTER OWL.`,
    },
  },
  'acid-face-tee': {
    es: {
      name: 'Camiseta The Acid Face',
      description: `La cara lo dice todo. La camiseta lo grita.

Camiseta unisex de algodón con el estampado gráfico «Acid Face»: una pieza de festival potente para coleccionistas de momentos de armario ruidosos, raros e inolvidables.

Detalles:
- 100% algodón peinado; preencogido para que mantenga la talla
- Gran estampado frontal, serigrafiado para que dure
- Corte unisex; tallas estándar (consulta la guía de tallas)
- Lavar a máquina en frío y del revés; no planchar el estampado

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'The Acid Face T-Shirt',
      description: `Das Gesicht sagt alles. Das Shirt sagt es laut.

Unisex-Baumwollshirt mit grafischem „Acid Face"-Print – ein kräftiges Festival-Teil für alle, die laute, schräge, unvergessliche Outfit-Momente sammeln.

Details:
- 100% gekämmte Baumwolle; vorgewaschen für bleibende Passform
- Großer Frontprint im Siebdruck, für lange Haltbarkeit
- Unisex-Schnitt; Standardgrößen – Größentabelle beachten
- Maschinenwäsche kalt, auf links; Print nicht bügeln

Getestet von der OG AFTER OWL.`,
    },
  },
  'socks-mushrooms': {
    es: {
      name: 'Calcetines – The Mushrooms Are Calling',
      description: `Las setas quieren hablar contigo.

Calcetines de caña media con un estampado de setas fantasioso y una frase con gracia: mezcla de algodón suave, planta acolchada, listos para el bosque o la pista.

Detalles:
- Punto de mezcla de algodón; talón y puntera reforzados
- Estampado de setas por todo el calcetín, el color aguanta lavado tras lavado
- Talla única: EU 38-44 / US 6-11
- Lavar a máquina en frío, secadora a baja temperatura

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Socken – The Mushrooms Are Calling',
      description: `Die Pilze wollen mit dir reden.

Crew-Socken mit verspieltem Pilzmotiv und frechem Spruch – weiche Baumwollmischung, gepolsterte Sohle, bereit für Wald oder Dancefloor.

Details:
- Strick aus Baumwollmischung; verstärkte Ferse und Spitze
- Pilz-Allover-Print, farbecht Wäsche für Wäsche
- Einheitsgröße: EU 38-44 / US 6-11
- Maschinenwäsche kalt, Trockner auf niedriger Stufe

Getestet von der OG AFTER OWL.`,
    },
  },
  'socks-dont-follow': {
    es: {
      name: "Calcetines – Don't Follow Me, I'm Lost Too",
      description: `¿Perdido? Estás en buena compañía.

Calcetines de caña media con un aviso honesto estampado, en negro o blanco. Planta acolchada, puño elástico, listos para la pista y las colas del aeropuerto.

Detalles:
- Punto suave de mezcla de algodón con talón y puntera reforzados
- Estampado «Don't Follow Me, I'm Lost Too»
- Talla única: EU 38–44 / US 6–11
- Lavar a máquina en frío

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: "Socken – Don't Follow Me, I'm Lost Too",
      description: `Verlaufen? Du bist in bester Gesellschaft.

Crew-Socken mit ehrlichem Hinweis aufgedruckt, in Schwarz oder Weiß. Gepolsterte Sohle, elastischer Bund, bereit für Dancefloors und Schlangen am Flughafen.

Details:
- Weicher Strick aus Baumwollmischung mit verstärkter Ferse und Spitze
- „Don't Follow Me, I'm Lost Too"-Print
- Einheitsgröße: EU 38–44 / US 6–11
- Maschinenwäsche kalt

Getestet von der OG AFTER OWL.`,
    },
  },
  'socks-aliens': {
    es: {
      name: 'Calcetines – Aliens',
      description: `Moda para pies aprobada por alienígenas.

Calcetines de caña media con un divertido estampado de aliens: punto suave de mezcla de algodón, planta acolchada, listos para otra dimensión (o para ir al curro).

Detalles:
- Mezcla de algodón; talón y puntera reforzados
- Estampado alien potente, el color aguanta lavado tras lavado
- Talla única: EU 38-44 / US 6-11
- Lavar a máquina en frío, secadora a baja temperatura

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Socken – Aliens',
      description: `Von Aliens abgesegnete Fußmode.

Crew-Socken mit verspieltem Alien-Motiv – weicher Strick aus Baumwollmischung, gepolsterte Sohle, bereit für eine andere Dimension (oder einfach den Arbeitsweg).

Details:
- Baumwollmischung; verstärkte Ferse und Spitze
- Kräftiger Alien-Print, farbecht Wäsche für Wäsche
- Einheitsgröße: EU 38-44 / US 6-11
- Maschinenwäsche kalt, Trockner auf niedriger Stufe

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-belt': {
    es: {
      name: 'Cinturón Secret Stash',
      description: `Parece un cinturón. Piensa como una caja fuerte.

Cinturón de viaje tejido con un compartimento interior de cremallera a lo largo de todo el cinturón: perfecto para el dinero del festival, llaves de repuesto y pequeños imprescindibles.

Detalles:
- Tejido elástico con hebilla de presión; para cinturas de hasta ~110cm
- Canal oculto con cremallera por dentro para billetes y tarjetas planas
- Sin metal: apto para aeropuertos, probado en controles TSA por viajeros frecuentes
- Lavar a mano en frío; secar al aire

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Gürtel',
      description: `Sieht aus wie ein Gürtel. Denkt wie ein Tresor.

Gewebter Reisegürtel mit Reißverschlussfach innen über die ganze Länge – perfekt für Festival-Bargeld, Ersatzschlüssel und kleine Essentials.

Details:
- Dehnbarer Stoff mit Steckschnalle; für Taillen bis ~110cm
- Versteckter Reißverschlusskanal innen für flaches Bargeld und Karten
- Kein Metall – flughafenfreundlich, von Vielfliegern durch TSA-Kontrollen getestet
- Handwäsche kalt; an der Luft trocknen

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-bolt': {
    es: {
      name: 'Tornillo Secret Stash',
      description: `Parece ferretería. Esconde como un profesional.

Tornillo metálico con una cámara interior roscada, en negro o plata. Queda en la caja de herramientas o en el cajón de los trastos sin despertar ni una mirada curiosa.

Detalles:
- Construcción metálica
- Se desenrosca y deja ver una pequeña cámara de almacenaje
- Largo ~5cm, diámetro ~1,2cm
- Da mucho de qué hablar

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Schraube',
      description: `Sieht aus wie Baumarkt. Versteckt wie ein Profi.

Metallschraube mit innenliegender Gewindekammer, in Schwarz oder Silber. Liegt im Werkzeugkasten oder in der Krimskrams-Schublade, ohne einen einzigen neugierigen Blick auf sich zu ziehen.

Details:
- Aus Metall
- Aufschrauben und eine kleine Kammer kommt zum Vorschein
- Länge ~5cm, Durchmesser ~1,2cm
- Super Gesprächsstoff

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-hairbrush': {
    es: {
      name: 'Cepillo de pelo Secret Stash',
      description: `Cepillo de pelo negro con compartimento secreto.

Un cepillo totalmente funcional con un compartimento oculto. El disfraz más inocente.`,
    },
    de: {
      name: 'Secret Stash Haarbürste',
      description: `Schwarze Haarbürste mit Geheimfach.

Eine voll funktionsfähige Haarbürste mit verstecktem Fach. Die unschuldigste Tarnung überhaupt.`,
    },
  },
  'stash-scrunchie': {
    es: {
      name: 'Coletero Secret Stash',
      description: `Coletero mono, bolsillo discreto.

Coletero con un compartimento oculto de cremallera. Llévalo en la muñeca y ten lo esencial a mano sin bolso. Disponible en negro, rojo, azul, lila y leopardo.

Detalles:
- Tela elástica, bolsillo interior con cremallera de ~7cm
- Caben dinero, una llave, una tarjeta o un bálsamo labial
- Sujeta el pelo con suavidad
- Lavar a mano en frío, secar al aire

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Haargummi',
      description: `Süßes Haargummi, stille Tasche.

Scrunchie mit verstecktem Reißverschlussfach. Trag es am Handgelenk und hab die Essentials ohne Tasche dabei. Erhältlich in Schwarz, Rot, Blau, Lila und Leopard.

Details:
- Dehnbarer Stoff, innenliegende Reißverschlusstasche ~7cm lang
- Fasst Bargeld, einen Schlüssel, eine Karte oder Lippenbalsam
- Sanfter Halt im Haar
- Handwäsche kalt, an der Luft trocknen

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-lighter': {
    es: {
      name: 'Mechero Secret Stash',
      description: `Funciona como mechero y hace de microcaja fuerte.

Mechero recargable con un compartimento oculto bajo la base.

Detalles:
- Mechero de butano recargable (butano no incluido)
- Cámara interior oculta, se abre por la base
- Construcción resistente de plástico/metal
- Artículo de broma

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Feuerzeug',
      description: `Funktioniert als Feuerzeug, ist nebenbei ein Mini-Tresor.

Nachfüllbares Feuerzeug mit verstecktem Fach im Boden.

Details:
- Nachfüllbares Butanfeuerzeug (Butan nicht inklusive)
- Versteckte Innenkammer, Zugang über den Boden
- Robust aus Kunststoff/Metall
- Scherzartikel

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-car-key': {
    es: {
      name: 'Llave de coche Secret Stash',
      description: `La llave que no abre nada… y lo esconde todo.

Llave de coche estilo VW con un compartimento oculto deslizante: en el llavero parece una de repuesto y funciona como una microcaja fuerte ordenada.

Detalles:
- Construcción de plástico y metal; bisagra de calidad
- Cámara deslizante; cabe una nota doblada o pequeños objetos de valor planos
- Anilla de llavero estándar
- Artículo de broma: no abre ningún vehículo

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Autoschlüssel',
      description: `Der Schlüssel, der nichts öffnet – und alles versteckt.

Autoschlüssel im VW-Stil mit verstecktem Schiebefach – sieht am Schlüsselbund aus wie ein Ersatzschlüssel und funktioniert als ordentlicher Mini-Tresor.

Details:
- Aus Kunststoff und Metall; hochwertiges Scharnier
- Schiebefach; passt für einen gefalteten Zettel oder flache Wertsachen
- Normale Schlüsselring-Öse
- Scherzartikel – öffnet kein Fahrzeug

Getestet von der OG AFTER OWL.`,
    },
  },
  'cross-necklace': {
    es: {
      name: 'Collar con colgante de cruz de acero inoxidable',
      description: `Llévalo a lo grande. Esconde dentro lo que quieras.

Colgante de cruz de acero inoxidable con cadena a juego, con un discreto compartimento de rosca para los recuerdos más pequeños.

Detalles:
- Colgante de acero inoxidable 304, acabado hipoalergénico
- Compartimento de rosca para una nota doblada, un pequeño recuerdo o una foto impresa
- Cadena de ~55cm con cierre de mosquetón
- Colgante de ~4cm; diseño unisex

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Halskette mit Kreuzanhänger aus Edelstahl',
      description: `Trag es laut. Versteck darin, was du willst.

Kreuzanhänger aus Edelstahl an passender Kette – mit diskretem Schraubfach für die allerkleinsten Erinnerungsstücke.

Details:
- Anhänger aus Edelstahl 304, hypoallergenes Finish
- Schraubfach für einen gefalteten Zettel, ein winziges Andenken oder einen Fotoprint
- Kettenlänge ~55cm mit Karabinerverschluss
- Anhänger ~4cm; Unisex-Design

Getestet von der OG AFTER OWL.`,
    },
  },
  'secret-light-bulb': {
    es: {
      name: 'Bombilla Secret Stash',
      description: `Parece una bombilla. Y esconde como tal.

Bombilla de broma con una base desenroscable que deja ver un compartimento oculto: pasa desapercibida en el escritorio, la caja de herramientas o el estante de la tienda de campaña.

Detalles:
- Exterior de bombilla realista (no funciona como bombilla)
- Se desenrosca y abre una cámara interior
- Gran atrezo y camuflaje para escritorio o caja de herramientas
- Solo decorativa; no ilumina

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Glühbirne',
      description: `Sieht aus wie eine Glühbirne. Versteckt auch wie eine.

Deko-Glühbirne mit abschraubbarem Sockel, der ein verstecktes Fach freigibt – steht unbemerkt auf Schreibtisch, Werkzeugkasten oder dem Zeltregal.

Details:
- Realistische Glühbirnen-Optik (keine funktionierende Birne)
- Aufschrauben öffnet eine Innenkammer
- Tolle Tarnung für Schreibtisch oder Werkzeugkasten
- Nur Deko; leuchtet nicht

Getestet von der OG AFTER OWL.`,
    },
  },
  'secret-sunscreen': {
    es: {
      name: 'Tubo de protector solar secreto',
      description: `El protector solar que esconde una sorpresa.

Un tubo sellado con pinta de crema solar y un compartimento oculto desenroscable dentro: llévalo en la bolsa de playa y guarda pequeños objetos de valor lejos de dedos pegajosos.

Detalles:
- Exterior realista de crema solar (no contiene crema)
- Compartimento interior desenroscable para billetes planos, una llave o tarjetas
- Carcasa exterior resistente al agua
- Tamaño de bolsillo/bolso

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Geheime Sonnencreme-Tube',
      description: `Die Sonnencreme mit Überraschung.

Eine verschlossene Tube im Sonnencreme-Look mit verstecktem Schraubfach innen – ab in die Strandtasche und kleine Wertsachen weg von klebrigen Fingern.

Details:
- Realistische Sonnencreme-Optik (keine echte Creme)
- Inneres Schraubfach für flaches Bargeld, Schlüssel oder Karten
- Wasserabweisende Außenhülle
- Taschenformat

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-marker': {
    es: {
      name: 'Rotulador permanente Secret Stash',
      description: `Escribe como un rotulador. Guarda como una caja fuerte.

Rotulador permanente que funciona de verdad, con una base desenroscable que abre un tubo interior oculto: tinta por un lado, almacenaje mini por el otro.

Detalles:
- Rotulador de tinta permanente auténtico (escribe en casi cualquier superficie)
- Desenrosca la base y aparece una cámara de almacenaje interior (~5cm)
- Aspecto de rotulador de tamaño normal: pasa desapercibido en un estuche
- Cámara reutilizable; deja el capuchón puesto al guardarlo

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Permanentmarker',
      description: `Schreibt wie ein Marker. Hält dicht wie ein Tresor.

Funktionierender Permanentmarker mit abschraubbarem Ende, das ein verstecktes Innenröhrchen öffnet – auf der einen Seite Tinte, auf der anderen Mini-Stauraum.

Details:
- Echter Permanentmarker (schreibt auf den meisten Oberflächen)
- Ende abschrauben und eine innere Kammer (~5cm) kommt zum Vorschein
- Normale Marker-Optik – fällt im Federmäppchen nicht auf
- Wiederbefüllbare Kammer; beim Aufbewahren Kappe drauflassen

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-neck-pillow': {
    es: {
      name: 'Almohada de viaje Secret Stash',
      description: `Duerme tranquilo. Lo esencial, cerca.

Almohada de viaje en forma de U con un bolsillo oculto de cremallera: guarda pasaportes, auriculares o llaves mientras pillas diez segundos de sueño en el avión.

Detalles:
- Relleno de microperlas mullido; funda de tacto suave
- Cremallera lateral discreta que da a un bolsillo interior (~12cm)
- Cierre de presión para llevarla enganchada a la correa de la mochila
- Limpiar por zonas con un paño húmedo

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Reise-Nackenkissen',
      description: `In Ruhe dösen. Die Essentials bleiben nah.

U-förmiges Reise-Nackenkissen mit verstecktem Reißverschlussfach – für Pass, Kopfhörer oder Schlüssel, während du zehn Sekunden Flugzeugschlaf erwischst.

Details:
- Kuschelige Mikroperlenfüllung; Bezug mit Soft-Touch-Stoff
- Diskreter seitlicher Reißverschluss zu einer Innentasche (~12cm)
- Druckknopf, um es am Rucksackgurt zu befestigen
- Punktuell mit feuchtem Tuch reinigen

Getestet von der OG AFTER OWL.`,
    },
  },
  'stash-lipstick': {
    es: {
      name: 'Pintalabios Secret Stash',
      description: `Caja camuflada de pintalabios, con compartimento oculto dentro.

Parece un pintalabios. Se abre y aparece un compartimento oculto seguro. Ahora disponible en azul.`,
    },
    de: {
      name: 'Secret Stash Lippenstift',
      description: `Getarnte Lippenstift-Box – mit verstecktem Fach innen.

Sieht aus wie ein Lippenstift. Lässt sich zu einem sicheren Geheimfach öffnen. Aktuell in Blau erhältlich.`,
    },
  },
  'stash-underpants': {
    es: {
      name: 'Calzoncillos Secret Stash',
      description: `Calzoncillos negros secret stash.

Bolsillo oculto cosido en la cinturilla. El escondite corporal definitivo. Disponibles en tallas M y L.`,
    },
    de: {
      name: 'Secret Stash Unterhose',
      description: `Schwarze Secret-Stash-Unterhose.

Versteckte Tasche im Bund eingenäht. Das ultimative Versteck am Körper. Erhältlich in den Größen M und L.`,
    },
  },
  'moon-projector': {
    es: {
      name: 'Proyector de luna',
      description: `Proyecta la luna. Crea el ambiente.

Proyector LED de luna compacto: lanza un suave brillo celestial sobre las paredes de la tienda, techos y rincones oscuros del camping.

Detalles:
- Recargable por USB; proyecta una luna en blanco cálido/blanco frío
- Base estable, cuerpo compacto (cabe en el bolsillo de la mochila)
- Toca para cambiar de modo; temporizador de apagado automático
- Perfecto para tiendas, dormitorios y sesiones chill

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Mondprojektor',
      description: `Projiziert den Mond. Setzt die Stimmung.

Kompakter LED-Mondprojektor – wirft ein sanftes himmlisches Leuchten an Zeltwände, Decken und dunkle Ecken auf dem Campingplatz.

Details:
- Per USB aufladbar; projiziert einen Mond in Warmweiß/Kaltweiß
- Stabiler Fuß, kompakter Körper (passt in die Rucksacktasche)
- Antippen zum Moduswechsel; Auto-Aus-Timer
- Perfekt für Zelt, Schlafzimmer und Chill-Sessions

Getestet von der OG AFTER OWL.`,
    },
  },
  'touch-bag-light': {
    es: {
      name: 'Lámpara táctil para bolso',
      description: `Encuentra lo que llevas en el bolso a oscuras. Siempre.

Luz LED táctil para bolso: engánchala dentro de la mochila, el bolso o el kit de festival y tócala para tener luz al instante.

Detalles:
- LED activado por movimiento/tacto; apagado automático para ahorrar pila
- Almohadilla adhesiva más clip extraíble
- Perfil fino: menos de 1,5cm de grosor
- Funciona con pilas de botón incluidas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Tap-On Taschenlampe für die Tasche',
      description: `Find deine Sachen in der Tasche im Dunkeln. Jedes Mal.

LED-Taschenlicht mit Touch-Aktivierung – innen in Rucksack, Handtasche oder Festival-Kit klemmen und antippen für sofort Licht.

Details:
- LED mit Bewegungs-/Touch-Aktivierung; Auto-Aus spart Batterie
- Klebepad plus abnehmbarer Clip
- Flach – unter 1,5cm dick
- Mit Knopfzellen (inklusive)

Getestet von der OG AFTER OWL.`,
    },
  },
  'owl-headlamp': {
    es: {
      name: 'Linterna frontal LED con forma de búho',
      description: `Un pequeño búho en la frente. Mucha luz.

Linterna frontal LED con forma de búho, cinta ajustable y LED de haz amplio: tiendas de campaña, picoteo de medianoche y pistas con mala iluminación.

Detalles:
- Cinta elástica ajustable; vale para niños y adultos
- Varios niveles de brillo; haz amplio
- Funciona con pilas (incluidas)
- Cabezal orientable para dirigir la luz

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'LED-Stirnlampe in Eulenform',
      description: `Eine kleine Eule auf der Stirn. Ganz viel Licht.

LED-Stirnlampe in Eulenform mit verstellbarem Band und breitem LED-Strahl – für Zelte, Mitternachtssnacks und Dancefloors mit schlechtem Licht.

Details:
- Verstellbares elastisches Kopfband; passt Kindern bis Erwachsenen
- Mehrere Helligkeitsstufen; breiter Lichtkegel
- Batteriebetrieben (inklusive)
- Schwenkbarer Kopf zum Ausrichten des Lichts

Getestet von der OG AFTER OWL.`,
    },
  },
  'trip-stopper': {
    es: {
      name: 'Trip Stopper',
      description: `Un pequeño botón de pausa para los grandes momentos.

Trip Stopper es un tótem de bolsillo para la calma: llévalo, sostenlo y apriétalo cuando necesites un reset mental rápido en un festival, un concierto o una noche larga.

Detalles:
- Del tamaño de la palma, ligero, fácil de enganchar a un llavero o a la anilla de un cordón
- Pensado como objeto para centrarte y aterrizar, no es un dispositivo médico
- Carcasa de plástico resistente: aguanta caídas al suelo del festival
- Cabe en cualquier bolsillo, riñonera o funda de muñeca

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Trip Stopper',
      description: `Ein kleiner Pause-Knopf für große Momente.

Trip Stopper ist ein Wohlfühl-Totem für die Tasche – dabeihaben, festhalten, drücken, wenn du auf einem Festival, einem Konzert oder in einer langen Nacht einen schnellen mentalen Reset brauchst.

Details:
- Handflächengroß, leicht, einfach an Schlüsselbund oder Lanyard-Öse zu clippen
- Gedacht als Objekt zum Erden und Fokussieren, kein Medizinprodukt
- Robustes Kunststoffgehäuse – übersteht den Fall auf den Festivalboden
- Passt in jede Hosentasche, Bauchtasche oder Handgelenktasche

Getestet von der OG AFTER OWL.`,
    },
  },
  stickers: {
    es: {
      name: 'Pegatina AFTER OWL',
      description: `Pegatina pequeña al azar, diseño sorpresa.

Un pedacito de energía AFTER OWL. Pégala en todas partes.`,
    },
    de: {
      name: 'AFTER OWL Sticker',
      description: `Zufälliger kleiner Sticker – Überraschungsdesign.

Ein kleines Stück AFTER OWL Energie. Kleb ihn überall hin.`,
    },
  },
  'pin-technics': {
    es: {
      name: 'Pin – Technics',
      description: `Pin esmaltado del tocadiscos de vinilo Technics.

Para el DJ que llevas dentro. Pin esmaltado de colección del legendario plato Technics.`,
    },
    de: {
      name: 'Pin – Technics',
      description: `Emaille-Pin des Technics Plattenspielers.

Für den DJ in deinem Herzen. Emaille-Sammlerpin des legendären Technics Decks.`,
    },
  },
  patches: {
    es: {
      name: 'Parche',
      description: `Pequeño parche bordado termoadhesivo, diseños variados.

Personaliza tu chaqueta, tu bolsa o cualquier cosa que necesite decir algo.`,
    },
    de: {
      name: 'Patch',
      description: `Kleiner gestickter Aufbügel-Patch – verschiedene Designs.

Peppt deine Jacke, deine Tasche oder alles auf, was ein Statement braucht.`,
    },
  },
  'sim-box': {
    es: {
      name: 'Caja de viaje para tarjetas SIM',
      description: `Pin extractor de SIM Budi + caja para tarjetas SIM/TF, formato pequeño.

No vuelvas a perder una SIM. Caja compacta para tarjetas + pin extractor.`,
    },
    de: {
      name: 'SIM-Karten-Reisebox',
      description: `Budi SIM-Auswurfnadel + Aufbewahrungsbox für SIM-/TF-Karten – kleines Format.

Nie wieder eine SIM-Karte verlieren. Kompakte Box für Karten + Auswurfnadel.`,
    },
  },
  'halo-mirror-table': {
    es: {
      name: 'Mesita auxiliar con espejo HALO',
      description: `Levanta la tapa. Nadie tiene por qué saberlo.

Una mesita auxiliar de pedestal hecha a mano en azul y cromo, con una tapa abovedada que se levanta y una superficie de espejo esperando debajo. Una lámpara de pinza magnética dirige la luz justo donde quieres y luego se quita. Cerrada, es un mueble.

Detalles:
- Pieza única hecha a mano; tapa abovedada sobre base de pedestal
- Superficie de espejo bajo la tapa
- Lámpara de pinza magnética incluida
- Limpia, cierra, sin dejar rastro

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'HALO Spiegel-Beistelltisch',
      description: `Deckel hoch. Niemand muss es wissen.

Ein handgemachter Säulen-Beistelltisch in Blau und Chrom mit abnehmbarem Kuppeldeckel, darunter wartet eine Spiegelfläche. Eine magnetische Klemmlampe richtet das Licht genau dahin, wo du es willst, und lässt sich wieder abnehmen. Geschlossen ist er einfach ein Möbelstück.

Details:
- Handgemachtes Einzelstück; Kuppeldeckel auf Säulenfuß
- Spiegelfläche unter dem Deckel
- Magnetische Klemmlampe inklusive
- Abwischen, zumachen, keine Spuren

Getestet von der OG AFTER OWL.`,
    },
  },
  'og-after-owl': {
    es: {
      name: 'OG AFTER OWL',
      description: `El búho que manda en la sala.

Una gran escultura de búho cubierta de mosaico de espejo, iluminada desde dentro. Encendida a oscuras llena toda la sala de luz en movimiento; apagada, simplemente está ahí, un pájaro de espejos vigilando los platos. El que le dio nombre a la tienda.

Detalles:
- Hecho a mano, pieza única; mosaico de espejo sobre un búho esculpido
- Se ilumina y proyecta luz por paredes y techo
- Probado en salones, estudios y escenarios de club

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'OG AFTER OWL',
      description: `Die Eule, die den Raum regiert.

Eine große Eulenskulptur mit Spiegelmosaik, von innen beleuchtet. Im Dunkeln eingeschaltet füllt sie den ganzen Raum mit wanderndem Licht; ausgeschaltet sitzt sie einfach da, ein verspiegelter Vogel, der die Decks im Blick hat. Die, nach der der Shop benannt ist.

Details:
- Handgemacht, ein Unikat; Spiegelmosaik auf einer modellierten Eule
- Leuchtet und projiziert Licht über Wände und Decke
- Getestet in Wohnzimmern, Studios und auf Clubbühnen

Getestet von der OG AFTER OWL.`,
    },
  },
  'mushroom-greenfield': {
    es: {
      name: 'Mushroom Greenfield',
      description: `Un pequeño campo donde perder cosas.

Una bandeja para liar de resina verde hecha a mano, vertida para parecer un trozo de musgo, con botes en forma de sombrero de seta que se apoyan encima: rojos y blancos, con lunares, de rosca. Bandeja y setas juntas, un solo set.

Detalles:
- Bandeja de resina vertida a mano; cada vertido es distinto
- Botes con forma de sombrero de seta y tapa de rosca
- Bandeja para liar, vaciabolsillos o pieza de estantería
- Se limpia con un paño suave

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Mushroom Greenfield',
      description: `Ein kleines Feld, auf dem man Dinge verlieren kann.

Ein handgemachtes Drehtablett aus grünem Resin, gegossen wie ein Stück Moos, mit Döschen in Form von Pilzhüten obendrauf – rot und weiß, gepunktet, mit Schraubdeckel. Tablett und Pilze zusammen, ein Set.

Details:
- Von Hand gegossenes Resin-Tablett; jeder Guss ist anders
- Pilzhut-Döschen mit Schraubdeckel
- Drehtablett, Schreibtischablage oder Regal-Stück
- Mit einem weichen Tuch abwischen

Getestet von der OG AFTER OWL.`,
    },
  },
  'fcb-jersey': {
    es: {
      name: 'Camiseta del club FC Ballern München',
      description: `Para el club que no existe.

Camiseta de fútbol blanca y negra con el escudo del FC Ballern München, el parche SNIFA y EMBRACE Collective en rojo sobre el pecho. Manga corta, cuello de pico, franjas del club a los lados.

Detalles:
- Escudo FC Ballern München y parche SNIFA
- Estampado EMBRACE Collective en el pecho
- Manga corta, cuello de pico
- Quien lo sabe, lo sabe

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'FC Ballern München Vereinstrikot',
      description: `Für den Verein, den es nicht gibt.

Weiß-schwarzes Fußballtrikot mit dem FC Ballern München Wappen, dem SNIFA-Badge und EMBRACE Collective in Rot auf der Brust. Kurzarm, V-Ausschnitt, Vereinsstreifen an den Seiten.

Details:
- FC Ballern München Wappen und SNIFA-Badge
- EMBRACE Collective Brustprint
- Kurzarm, V-Ausschnitt
- If you know, you know

Getestet von der OG AFTER OWL.`,
    },
  },
  'breathing-necklace': {
    es: {
      name: 'Collar de respiración consciente AFTER OWL',
      description: `Baja el ritmo.

Un colgante de acero de titanio por el que exhalas. El canal interior es estrecho, así que la exhalación sale larga y uniforme lo quieras o no: ese es todo el truco. La pauta habitual es inspirar en cuatro, aguantar y soltar en ocho, y el colgante te marca el ritmo.

Además se abre: un inserto con muelle guarda una gota de aceite o perfume, así que lleva un aroma además de un ritmo.

Detalles:
- Acero de titanio, hipoalergénico
- Cadena de 70 cm
- Se desenrosca para un inserto aromático
- Dos tamaños de colgante (82 mm y 56 mm), punta plana o redonda
- Grabado con AFTER OWL
- Lo bastante discreto para un tren, una cola o la zona de fumadores

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'AFTER OWL Achtsamkeits-Atemkette',
      description: `Mach langsam.

Ein Anhänger aus Titanstahl, durch den du ausatmest. Der Kanal innen ist eng, also kommt das Ausatmen lang und gleichmäßig, ob du willst oder nicht – das ist der ganze Trick. Das übliche Muster ist vier ein, halten, acht aus, und der Anhänger gibt dir das Tempo vor.

Er lässt sich auch öffnen: Ein Federeinsatz hält einen Tropfen Öl oder Parfüm, so trägt er neben einem Rhythmus auch einen Duft.

Details:
- Titanstahl, hypoallergen
- 70 cm Kette
- Aufschraubbar für einen Duft-Einsatz
- Zwei Anhängergrößen (82 mm und 56 mm), flache oder runde Spitze
- AFTER OWL Gravur
- Leise genug für Zug, Schlange oder Raucherbereich

Getestet von der OG AFTER OWL.`,
    },
  },
  'auto-broken-mirror': {
    es: {
      name: 'Bandeja de espejo "NOT" Broken',
      description: `Parece rota. No lo está.

Bandeja de espejo hecha a mano con efecto de cristal roto, en un marco ondulado de resina negra salpicado de purpurina plateada. Siete años de mala suerte no incluidos.

Detalles:
- Marco de resina moldeada con purpurina plateada
- Espejo con acabado efecto roto
- Pieza única, hecha a mano en Barcelona

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: '„NOT" Broken Spiegeltablett',
      description: `Sieht zersprungen aus. Ist es nicht.

Handgemachtes Spiegeltablett in Splitter-Optik, in einem gewellten Rahmen aus schwarzem Resin mit silbernem Glitzer. Sieben Jahre Pech nicht inklusive.

Details:
- Gegossener Resin-Rahmen mit Silberglitzer
- Spiegel mit Splitter-Finish
- Einzelstück, handgemacht in Barcelona

Getestet von der OG AFTER OWL.`,
    },
  },
  'auto-space-out': {
    es: {
      name: 'Bandeja de espejo Space Out',
      description: `Houston, tenemos una bandeja.

Bandeja de espejo redonda hecha a mano en un aro de resina azul, vigilada por una lamparita de astronauta en un brazo flexible. Para quienes se van flotando, en el mejor sentido.

Detalles:
- Aro de resina moldeada con espejo redondo
- Miniluz de astronauta en un brazo flexible
- Pieza única, hecha a mano en Barcelona

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Space Out Spiegeltablett',
      description: `Houston, wir haben ein Tablett.

Handgemachtes rundes Spiegeltablett in einem blauen Resin-Ring, bewacht von einer winzigen Astronautenlampe an einem biegsamen Arm. Für alle, die auf die beste Art abdriften.

Details:
- Gegossener Resin-Ring mit rundem Spiegel
- Mini-Astronautenlicht an flexiblem Arm
- Einzelstück, handgemacht in Barcelona

Getestet von der OG AFTER OWL.`,
    },
  },
  'auto-floating-diamond': {
    es: {
      name: 'Mesita auxiliar Floating Diamond',
      description: `Una mesita auxiliar que esconde un secreto.

Cuenco iridiscente efecto cristal que lanza luz de arcoíris, flotando sobre patas transparentes, con una bandeja de espejo oculta bajo la tapa. Enciéndela y se convierte en el centro de la sala.

Detalles:
- Carcasa iridiscente sobre patas transparentes
- Bandeja de espejo oculta arriba
- Brilla cuando se ilumina desde dentro
- Pieza única, hecha a mano en Barcelona

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Floating Diamond Beistelltisch',
      description: `Ein Beistelltisch mit Geheimnis.

Schillernde Schale in Glasoptik, die Regenbogenlicht wirft, schwebend auf transparenten Beinen, mit verstecktem Spiegeltablett unter dem Deckel. Einschalten, und er wird zum Mittelpunkt des Raums.

Details:
- Schillernde Hülle auf transparenten Beinen
- Verstecktes Spiegeltablett oben
- Leuchtet, wenn er von innen beleuchtet wird
- Einzelstück, handgemacht in Barcelona

Getestet von der OG AFTER OWL.`,
    },
  },
  'auto-keyring-don-t-follow-me-i-m-lost-too': {
    es: {
      name: `Llavero "DON'T FOLLOW ME, I'M LOST TOO"`,
      description: `Navegación honesta.

Un llavero para quien siempre guía a la crew sin tener ni idea de adónde va. A juego con los calcetines del mismo nombre.

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: `Schlüsselanhänger „DON'T FOLLOW ME, I'M LOST TOO"`,
      description: `Ehrliche Navigation.

Ein Schlüsselanhänger für alle, die die Crew anführen und selbst keine Ahnung haben, wo es hingeht. Passend zu den gleichnamigen Socken.

Getestet von der OG AFTER OWL.`,
    },
  },
  'auto-secret-stash-socks': {
    es: {
      name: 'Calcetines Secret Stash',
      description: `Tu tobillo ahora tiene bolsillo.

Calcetines negros con un bolsillo de cremallera integrado: sitio para una llave, una tarjeta, dinero o cualquier cosa que prefieras tener cerca en la pista.

Detalles:
- Calcetines negros con bolsillo de cremallera
- Discretos bajo el pantalón o las botas

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Secret Stash Socken',
      description: `Dein Knöchel hat jetzt eine Tasche.

Schwarze Socken mit eingebauter Reißverschlusstasche: Platz für einen Schlüssel, eine Karte, Bargeld oder alles, was du auf dem Dancefloor lieber nah bei dir hast.

Details:
- Schwarze Socken mit Reißverschlusstasche
- Unauffällig unter Hose oder Stiefeln

Getestet von der OG AFTER OWL.`,
    },
  },
  'auto-foldable-double-mirror': {
    es: {
      name: 'Espejo doble plegable',
      description: `Dos espejos, un bolsillo.

Espejo doble plegable y compacto que se cierra plano para proteger el cristal. Práctico para retoques en el camping o un vistazo rápido antes del siguiente set.

Probado por el OG AFTER OWL.`,
    },
    de: {
      name: 'Klappbarer Doppelspiegel',
      description: `Zwei Spiegel, eine Tasche.

Kompakter klappbarer Doppelspiegel, der sich flach schließt und das Glas schützt. Praktisch zum Nachbessern auf dem Campingplatz oder für einen kurzen Check vor dem nächsten Set.

Getestet von der OG AFTER OWL.`,
    },
  },
};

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
