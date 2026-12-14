export const company = {
  name: 'Rambhakt Tex',
  heading: 'Premium Waterjet Weaving Unit',
  intro:
    'Rambhakt Tex is a textile manufacturing unit based in Sachin, Surat, Gujarat, specialising in waterjet weaving and yarn-to-fabric job work.',
  location: 'Sachin, Surat',
  state: 'Gujarat, India',
  looms: 96,
  // PLACEHOLDERS — replace with real details before going live
  phone: '+91 8653289670',
  phoneHref: 'tel:+918653289670',
  whatsapp: '918653289670',
  email: 'info@rambhakttex.com',
  address: 'Plot No. D-19/15, Hojiwala Industrial Estate, Road No. 13/A, Vanz, Surat,Gujarat',
  mapEmbed: "https://www.google.com/maps?q=Plot+No.+D-19%2F15%2C+Hojiwala+Industrial+Estate%2C+Road+No.+13%2FA%2C+Vanz%2C+Surat%2C+Gujarat&output=embed",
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
    title: 'Saree Fabrics',
    detail:
      'Beautifully woven saree fabrics designed for traditional collections, everyday wear and festive creations.',
    accent: '#E6196E',
    image:
      'image1.png',
    alt: 'Saree collection and saree fabrics',
  },
  {
    title: 'Dress Materials',
    detail:
      'Quality dress materials featuring versatile fabrics for elegant ethnic wear and designer outfits.',
    accent: '#00897B',
    image:
      '/image2.png',
    alt: 'Colourful dress materials and ethnic fabrics',
  },
  {
    title: 'Bridal Lehenga',
    detail:
      'Rich bridal lehenga fabrics and designs crafted for wedding collections and special occasions.',
    accent: '#FFA41B',
    image:
      '/image3.png',
    alt: 'Bridal lehenga fabric and wedding wear',
  },
  {
    title: 'Bollywood Replica',
    detail:
      'Fashion-inspired replica designs for statement ethnic wear, occasion collections and contemporary styles.',
    accent: '#FF5A4E',
    image:
      '/image4.png',
    alt: 'Bollywood-inspired replica fashion designs',
  },

  {
    title: 'Cotton Shirts',
    detail:
      'Premium cotton shirts offering comfort, breathability and versatile styles for everyday and formal wear.',
    accent: '#D6A65D',
    image:
      'image5.png',
    alt: 'Cotton shirt collection',
  },
  {
    title: 'Printed Shirts',
    detail:
      'Trendy printed shirts featuring attractive patterns, colours and designs for casual and party wear.',
    accent: '#E88A9B',
    image:
      'image6.png',
    alt: 'Printed shirts collection',
  },
  {
    title: 'T-Shirts',
    detail:
      'Comfortable and stylish T-shirts available in versatile designs for everyday casual wear.',
    accent: '#7DBFC0',
    image:
      'image7.png',
    alt: 'T-shirt collection',
  },
  {
  title: "Men's Kurtas",
  detail:
    'Elegant and stylish mens kurtas designed for festive occasions, weddings and traditional wear.',
  accent: '#B9A0E8',
  image:
    'image8.png',
  alt: "Men's kurta collection",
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
