export const NAV_LINKS = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.stock', href: '#', isDropdown: true },
  { key: 'nav.branches', href: '/branches' },
];

export const FOOTER_LINKS = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.stock', href: '/category/shoes' },
  { key: 'nav.branches', href: '/branches' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.contact', href: '/contact' },
];

export const SHOP_DROPDOWN_LINKS = [
  { key: 'nav.shoes', href: '/category/shoes' },
  { key: 'nav.clothes', href: '/category/tshirts' },
  { key: 'nav.pants', href: '/category/pants' },
  { key: 'nav.backpacks', href: '/category/backpacks' },
  { key: 'nav.crocs', href: '/category/crocs' },
];

export const MOBILE_NAV_LINKS = [
  { key: 'nav.home', href: '/', icon: 'House' },
  { key: 'nav.categories', href: '/category/shoes', icon: 'Sneaker' },
  { key: 'nav.new', href: '/category/shoes?sort=newest', icon: 'Star' },
  { key: 'nav.branches', href: '/branches', icon: 'MapPin' },
  { key: 'nav.offers', href: '/category/shoes?badge=sale', icon: 'Tag' },
];

export const SOCIAL_LINKS = [
  { name: 'Instagram', url: 'https://instagram.com/prezzies', icon: 'InstagramLogo' },
  { name: 'Facebook', url: 'https://facebook.com/prezzies', icon: 'FacebookLogo' },
  { name: 'TikTok', url: 'https://tiktok.com/@prezzies', icon: 'TiktokLogo' },
  { name: 'WhatsApp', url: 'https://wa.me/201000000000', icon: 'WhatsappLogo' },
];

export const TRUST_BADGES = [
  { titleKey: 'trust.authentic', descKey: 'trust.authenticDesc', icon: 'ShieldCheck' },
  { titleKey: 'trust.branches', descKey: 'trust.branchesDesc', icon: 'Storefront' },
  { titleKey: 'trust.returns', descKey: 'trust.returnsDesc', icon: 'ArrowCounterClockwise' },
  { titleKey: 'trust.delivery', descKey: 'trust.deliveryDesc', icon: 'Truck' },
];

export const GOVERNORATES = [
  'Cairo', 'Giza', 'Alexandria', 'Qalyubia', 'Sharqia',
  'Dakahlia', 'Gharbia', 'Monufia', 'Beheira', 'Ismailia',
  'Suez', 'Port Said', 'Damietta', 'Fayoum', 'Beni Suef',
];
