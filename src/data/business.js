export const BUSINESS = {
  mHeadline: `EXPLORE THE <br> UNEXPLORED.`,
  name: 'AB Trekkers & Adventure Services',
  shortName: 'AB TREKKERS',
  subLabel: 'ADVENTURE SERVICES',
  tagline: 'Safe • Scenic • Offbeat',
  headline: 'EXPLORE THE UNEXPLORED.',
  location: 'Pune, Maharashtra, India',
  experienceYears: '14+ Years',
  registrationAuthority: 'Directorate of Tourism, Government of Maharashtra',
  certificateNo: 'DoT/Reg/TP-2024/ADT-LAND/158/2026',
  phoneDisplay: '+91 9822811775',
  phoneRaw: '919822811775',
  whatsappUrl: 'https://wa.me/919822811775',
  instagramHandle: '@ab_trekkers',
  instagramUrl: 'https://instagram.com/ab_trekkers',
  firstAidSupport: 'Certified first-aid support in association with Red Cross Society, Pune.',
  developer: {
    credit: 'Designed & Developed by Ved Mahajan',
    whatsappUrl: 'https://wa.me/918767375114'
  },
  heroVideoPath: '/video/sahyadri-hero.mp4'
};

export function buildWhatsAppLink(message) {
  return `https://wa.me/${BUSINESS.phoneRaw}?text=${encodeURIComponent(message)}`;
}
