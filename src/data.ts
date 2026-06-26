/* =============================================
   MediKits — Product Data & Configuration
   ============================================= */

import type { Kit, KitItem, AppConfig } from './types';

// ============ CONFIGURATION ============
export const CONFIG: AppConfig = {
  whatsappNumber: '94XXXXXXXXX', // TODO: Replace with actual WhatsApp Business number
  currency: 'Rs.',
  storeName: 'MediKits',
};

// ============ PRODUCT DATA ============
export const KITS: readonly Kit[] = [
  {
    id: 'medicine',
    name: 'Medicine Kit',
    icon: '🩺',
    cssClass: 'kit-medicine',
    description:
      'Essential clinical examination tools for your medicine rotations. Everything you need for a thorough patient examination.',
    kitPrice: 82500,
    items: [
      {
        id: 'med-1',
        name: 'Stethoscope',
        price: 80000,
        description: 'Professional grade clinical stethoscope for auscultation',
      },
      {
        id: 'med-2',
        name: 'Tendon Hammer',
        price: 1800,
        description: 'Neurological reflex testing hammer for deep tendon reflexes',
      },
      {
        id: 'med-3',
        name: 'Medical Pen Torch',
        price: 1000,
        description:
          'Rechargeable pupil gauge penlight with bulging tip for lump examination (Gem Torch)',
      },
      {
        id: 'med-4',
        name: 'Cotton Wool',
        price: 250,
        description: 'Sterile cotton wool for light touch sensory examination',
      },
      {
        id: 'med-5',
        name: 'Sealed Bottles Set',
        price: 750,
        description:
          '2 sealed bottles with eucalyptus oil & citronella oil for olfactory nerve testing',
      },
      {
        id: 'med-6',
        name: 'Tooth Picks (10 pcs)',
        price: 150,
        description: 'For pain sensation and fine touch examination',
      },
      {
        id: 'med-7',
        name: 'Key Tag Sanitizer',
        price: 350,
        description: 'Portable key tag type sanitizer bottle for clinical hygiene',
      },
      {
        id: 'med-8',
        name: 'Pin Head Set',
        price: 200,
        description:
          'Red & white pin heads (barbecue stick with pebble) for sensory testing',
      },
      {
        id: 'med-9',
        name: 'Coin & Key',
        price: 100,
        description: 'For stereognosis and cortical sensation testing',
      },
      {
        id: 'med-10',
        name: 'Snellen Chart',
        price: 1500,
        description: 'Laminated Snellen eye chart for visual acuity testing',
      },
      {
        id: 'med-11',
        name: 'Ishihara Pocket Book',
        price: 3500,
        description: 'A5 size colour vision testing pocket book',
      },
      {
        id: 'med-12',
        name: 'Examination Cards',
        price: 1200,
        description: 'Key tag arranged A5 examination reference cards',
      },
    ],
  },
  {
    id: 'surgery',
    name: 'Surgery, Gyn & Obs Kit',
    icon: '⚕️',
    cssClass: 'kit-surgery',
    description:
      'Specialized tools for surgery, gynaecology, and obstetrics clinical examinations and rotations.',
    kitPrice: 3750,
    items: [
      {
        id: 'surg-1',
        name: 'Lumposcope',
        price: 800,
        description:
          'Custom-made transillumination device (tape & X-ray sheet / PVC pipe)',
      },
      {
        id: 'surg-2',
        name: 'Measuring Tape',
        price: 250,
        description:
          'Flexible measuring tape for fundal height & clinical measurements',
      },
      {
        id: 'surg-3',
        name: 'Tourniquet',
        price: 350,
        description: 'Elastic tourniquet for venous access procedures',
      },
      {
        id: 'surg-4',
        name: 'Obs Examination Tools',
        price: 500,
        description: 'Essential tools for obstetric clinical examination',
      },
      {
        id: 'surg-5',
        name: 'Pinnard Stethoscope',
        price: 2500,
        description: 'Fetal heart monitoring stethoscope for auscultation',
        optional: true,
      },
    ],
  },
  {
    id: 'paediatrics',
    name: 'Paediatrics Kit',
    icon: '👶',
    cssClass: 'kit-paediatrics',
    description:
      'Child-friendly examination tools and developmental assessment materials for paediatric clinical rotations.',
    kitPrice: 3950,
    items: [
      {
        id: 'paed-1',
        name: 'Colour Building Blocks',
        price: 350,
        description:
          '5 colour building blocks / cubes for developmental milestone assessment',
      },
      {
        id: 'paed-2',
        name: 'Pebbles on Strings',
        price: 150,
        description: '0.8mm pebbles ×2 attached to strings for fine motor assessment',
      },
      {
        id: 'paed-3',
        name: 'Stethoscope Doll Tag',
        price: 200,
        description:
          'Small plastic doll tag for stethoscope to comfort children during examination',
      },
      {
        id: 'paed-4',
        name: 'Rattle Toy',
        price: 50,
        description: 'Rattle for infant auditory and motor response testing',
      },
      {
        id: 'paed-5',
        name: 'Ball',
        price: 30,
        description: 'Small ball for gross motor developmental assessment',
        optional: true,
      },
      {
        id: 'paed-6',
        name: 'Small Cup',
        price: 45,
        description: 'Small cup for feeding milestone and fine motor testing',
      },
      {
        id: 'paed-7',
        name: 'Small Spoon',
        price: 50,
        description: 'Small spoon for self-feeding milestone assessment',
      },
      {
        id: 'paed-8',
        name: 'Custom Picture Book',
        price: 600,
        description:
          'Custom picture book for visual, language & cognitive assessment',
      },
      {
        id: 'paed-9',
        name: 'Marker / Crayon',
        price: 500,
        description: 'Platugnum marker or crayon for drawing milestone assessment',
      },
      {
        id: 'paed-10',
        name: 'Small Clipboard',
        price: 200,
        description: 'Small clipboard for examination notes and assessments',
      },
      {
        id: 'paed-11',
        name: 'Clinical Charts Set',
        price: 1800,
        description:
          'B5 WHO growth charts, paediatric BP charts, developmental milestones & examination cards',
      },
      {
        id: 'paed-12',
        name: 'Small Comb',
        price: 80,
        description: 'Small comb for hair and scalp examination',
      },
      {
        id: 'paed-13',
        name: 'Carrying Bag',
        price: 120,
        description: 'A5 size carrying bag for convenient kit storage',
      },
      {
        id: 'paed-14',
        name: 'Drawing Book',
        price: 95,
        description: 'Drawing book for creative & developmental assessment',
      },
      {
        id: 'paed-15',
        name: 'Key Tag',
        price: 90,
        description: 'Key tag for organizing examination reference cards',
      },
      {
        id: 'paed-16',
        name: 'Tongue Depressors (50 pcs)',
        price: 225,
        description: 'Pack of 50 wooden tongue depressors for oral examination',
      },
    ],
  },
  {
    id: 'complimentary',
    name: 'Complimentary Pack',
    icon: '🎁',
    cssClass: 'kit-complimentary',
    description:
      'Free accessories included with any kit purchase. Our gift to help you through clinical rotations!',
    kitPrice: 0,
    items: [
      {
        id: 'comp-1',
        name: 'Stethoscope Name Tag',
        price: 0,
        description: 'Personalized name tag for your stethoscope',
        complimentary: true,
      },
      {
        id: 'comp-2',
        name: 'Purse / Side Bag',
        price: 0,
        description:
          'Small purse or side bag to carry all your equipment comfortably',
        complimentary: true,
      },
      {
        id: 'comp-3',
        name: 'Pocket Water Bottle',
        price: 180,
        description: '450ml portable pocket water bottle for long clinical sessions',
      },
    ],
  },
];

// ============ HELPERS ============

export function formatPrice(price: number): string {
  if (price === 0) return 'FREE';
  return `${CONFIG.currency} ${price.toLocaleString()}`;
}

export function findItemById(itemId: string): (KitItem & { kitName: string }) | null {
  for (const kit of KITS) {
    const item = kit.items.find((i) => i.id === itemId);
    if (item) return { ...item, kitName: kit.name };
  }
  return null;
}

export function findKitById(kitId: string): Kit | undefined {
  return KITS.find((k) => k.id === kitId);
}

/** Sum of all individual item prices in a kit (non-optional items only for comparison) */
export function getKitIndividualTotal(kit: Kit): number {
  return kit.items
    .filter((i) => !i.optional)
    .reduce((sum, item) => sum + item.price, 0);
}

/** Sum of ALL item prices including optional */
export function getKitFullTotal(kit: Kit): number {
  return kit.items.reduce((sum, item) => sum + item.price, 0);
}

/** How much the user saves by buying the kit vs individual items */
export function getKitSavings(kit: Kit): number {
  return getKitIndividualTotal(kit) - kit.kitPrice;
}

/** Savings percentage */
export function getKitSavingsPercent(kit: Kit): number {
  const total = getKitIndividualTotal(kit);
  if (total === 0) return 0;
  return Math.round((getKitSavings(kit) / total) * 100);
}
