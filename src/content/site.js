/**
 * Central clinic information.
 *
 * The supplied map location identifies the clinic in Madurai. Confirm the
 * full street address, contact details, opening hours and social links before
 * publishing.
 */
export const clinic = {
  name: 'Iswarya',
  legalName: 'Iswarya Siddha Clinic',
  tagline: 'Siddha Clinic',
  description:
    'A calm, considered space for traditional Siddha consultations, herbal care and everyday wellbeing — guided by a whole-person approach to health.',
  address: {
    line1: '58, Alagarkovil Main Road',
    line2: 'K. Pudur',
    city: 'Madurai',
    state: 'Tamil Nadu',
    postalCode: '625007',
    country: 'India',
  },
  phoneDisplay: '+91 99941 05509',
  phoneHref: '+919994105509',
  email: 'iswaryamd@gmail.com',
  whatsappNumber: '919994105509',
  whatsappMessage:
    'Hi, I would like to enquire about a Siddha consultation at Iswarya Siddha Clinic.',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 am – 2:00 pm, 5:00 pm – 9:00 pm' },
    { days: 'Sunday', time: 'Holiday' },
  ],
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/doctoriswarya?gwpx=b3ppY2F0MHk3Y2Vn', icon: 'instagram' },
    // { label: 'Facebook', href: 'https://www.facebook.com/', icon: 'facebook' },
    { label: 'YouTube', href: 'https://www.youtube.com/@Dr.Iswarya', icon: 'youtube' },
    // { label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  ],
  url: 'https://ishwaryasiddha.example',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'doctors', label: 'Our Doctors' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'success-stories', label: 'Success Stories' },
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
  title: 'Iswarya Siddha Clinic | Traditional Siddha Care in Madurai, Tamil Nadu',
  description:
    'Iswarya Siddha Clinic offers personalised Siddha consultations and traditional care for a wide range of health concerns, with a calm, whole-person approach.',
};
