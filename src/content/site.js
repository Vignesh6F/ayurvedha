/**
 * Central clinic information.
 *
 * ⚠️ PLACEHOLDERS: The address, phone, email, opening hours, map and social
 * links below are intentionally placeholders. Replace them with verified
 * clinic details before publishing. Nothing in this file should be treated
 * as a verified clinic record yet.
 */
export const clinic = {
  name: 'Ishwarya Siddha Clinic',
  legalName: 'Ishwarya Siddha Clinic',
  tagline: 'Traditional Siddha Care',
  description:
    'A calm, considered space for traditional Siddha consultations, herbal care and everyday wellbeing — guided by a whole-person approach to health.',
  address: {
    line1: '[Building / street — add clinic address]',
    line2: '[Area / landmark]',
    city: '[City]',
    state: 'Kerala',
    postalCode: '[PIN]',
    country: 'India',
  },
  phoneDisplay: '+91 00000 00000',
  phoneHref: '+910000000000',
  email: 'hello@ishwaryasiddha.example',
  whatsappNumber: '910000000000',
  whatsappMessage:
    'Namaste, I would like to enquire about a Siddha consultation at Ishwarya Siddha Clinic.',
  hours: [
    { days: 'Monday – Friday', time: '9:00 am – 6:00 pm' },
    { days: 'Saturday', time: '9:00 am – 4:00 pm' },
    { days: 'Sunday', time: 'By appointment' },
  ],
  map: {
    embedUrl: 'https://www.google.com/maps?q=Kerala,India&output=embed',
    link: 'https://www.google.com/maps/search/?api=1&query=Kerala%2CIndia',
    label: 'Kerala, India — map location is a placeholder',
  },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { label: 'YouTube', href: 'https://www.youtube.com/', icon: 'youtube' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  ],
  url: 'https://ishwaryasiddha.example',
  disclaimer:
    'Siddha care offered here is complementary and is not a substitute for medical diagnosis, emergency care or treatment for any condition. Always consult a qualified medical professional for health concerns.',
  placeholderNote:
    'Clinic contact details, practitioner profiles, reviews and photographs are placeholders for development and must be verified before launch.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'doctors', label: 'Our Doctors' },
  { id: 'wellness', label: 'Wellness' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'contact', label: 'Contact' },
];

export const sectionIds = navLinks.map((link) => link.id);

export const trustPoints = [
  'Traditional Siddha approach',
  'Personalised consultations',
  'Experienced practitioners',
];

export function whatsappUrl(
  message = clinic.whatsappMessage,
) {
  return `https://wa.me/${clinic.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function formattedAddress() {
  const a = clinic.address;
  return [a.line1, a.line2, a.city, a.state, a.postalCode, a.country]
    .filter((part) => part && !part.startsWith('['))
    .join(', ');
}

export const clinicMeta = {
  title: 'Ishwarya Siddha Clinic | Traditional Siddha Care in Kerala',
  description:
    'Ishwarya Siddha Clinic offers personalised Siddha consultations and traditional care for a wide range of health concerns, with a calm, whole-person approach.',
};
