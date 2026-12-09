export const company = {
  name: 'Rambhakt Tex',
  heading: 'Premium Waterjet Weaving Unit',
  intro:
    'Rambhakt Tex is a textile manufacturing unit based in Sachin, Surat, Gujarat, specialising in waterjet weaving and yarn-to-fabric job work.',
  location: 'Sachin, Surat',
  state: 'Gujarat, India',
  looms: 96,
  // PLACEHOLDERS — replace with real details before going live
  phone: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  whatsapp: '910000000000',
  email: 'info@rambhakttex.com',
  address: 'Rambhakt Tex, Sachin, Surat, Gujarat, India',
  mapEmbed: 'https://www.google.com/maps?q=Sachin,+Surat,+Gujarat&output=embed',
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Highlights', href: '#highlights' },
  { label: 'Process', href: '#process' },
  { label: 'Fabrics', href: '#fabrics' },
  { label: 'Customers', href: '#customers' },
  { label: 'Contact', href: '#contact' },
];

export const ribbonItems = [
  'Saree',
  'Dress Material',
  'Shirting',
  'Garment Fabrics',
] as const;

// Each product card gets its own accent colour from the brand set.
export const products = [
  {
    title: 'Saree',
    detail: 'Fabric woven for saree houses — from everyday weaves to festive drapes.',
    accent: '#E6196E',
    image:
      'https://images.pexels.com/photos/8229218/pexels-photo-8229218.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Saree fabric rolls woven on waterjet looms (placeholder image)',
  },
  {
    title: 'Dress Material',
    detail: 'Consistent greigh fabric trusted by dress material manufacturers.',
    accent: '#00897B',
    image:
      'https://images.pexels.com/photos/5504775/pexels-photo-5504775.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Colourful dress material fabric rolls (placeholder image)',
  },
  {
    title: 'Shirting',
    detail: 'Clean, even shirting fabric with a smooth waterjet finish.',
    accent: '#FFA41B',
    image:
      'https://images.pexels.com/photos/11098224/pexels-photo-11098224.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'White shirting cotton fabric texture (placeholder image)',
  },
  {
    title: 'Garment Fabrics',
    detail: 'Versatile garment fabrics ready for stitching and processing.',
    accent: '#FF5A4E',
    image:
      'https://images.pexels.com/photos/4621659/pexels-photo-4621659.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    alt: 'Garment fabric in a stitching workshop (placeholder image)',
  },
] as const;

export const processSteps = [
  {
    title: 'Yarn',
    detail: 'Yarn lots arrive, are verified and staged for the loom shed.',
  },
  {
    title: 'Preparation',
    detail: 'Warp beams are dressed with even tension across the sheet.',
  },
  {
    title: 'Waterjet Weaving',
    detail: '96 waterjet looms interlace warp and weft at high speed.',
  },
  {
    title: 'Inspection',
    detail: 'Every roll is inspected for precision and consistency.',
  },
  {
    title: 'Fabric',
    detail: 'Finished fabric is packed and dispatched to customers.',
  },
] as const;

export const customers = [
  { icon: 'store', label: 'Textile Traders', accent: '#E6196E' },
  { icon: 'factory', label: 'Fabric Manufacturers', accent: '#00897B' },
  { icon: 'saree', label: 'Saree Manufacturers', accent: '#FFA41B' },
  { icon: 'shirt', label: 'Dress Material Manufacturers', accent: '#FF5A4E' },
  { icon: 'scissors', label: 'Garment Manufacturers', accent: '#E6196E' },
  { icon: 'globe', label: 'Textile Exporters', accent: '#00897B' },
  { icon: 'droplets', label: 'Fabric Processing Houses', accent: '#FFA41B' },
] as const;

export const requirementTypes = [
  'Saree Fabric',
  'Dress Material',
  'Shirting Fabric',
  'Garment Fabric',
  'Yarn-to-Fabric Job Work',
  'Other',
] as const;
