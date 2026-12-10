/**
 * Central clinic information.
 *
 * The supplied map location identifies the clinic in Madurai. Confirm the
 * full street address, contact details, opening hours and social links before
 * publishing.
 */
export const clinic = {
  name: 'Iswarya Siddha Clinic',
  legalName: 'Iswarya Siddha Clinic',
  tagline: 'Traditional Siddha Care',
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
  email: 'hello@ishwaryasiddha.example',
  whatsappNumber: '919994105509',
  whatsappMessage:
    'Namaste, I would like to enquire about a Siddha consultation at Iswarya Siddha Clinic.',
  hours: [
    { days: 'Monday – Saturday', time: '10:00 am – 2:00 pm, 5:00 pm – 9:00 pm' },
    { days: 'Sunday', time: 'Holiday' },
  ],
  map: {
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.8652132132966!2d78.1435346!3d9.945170899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b00c500463d6fdf%3A0x8f09eff59fa9ca2e!2sISWARYA%20SIDDHA%20CLINIC%20(Azoospermia%20PCOD%20Skin%20disease%20kidney%20stone%20specialist%20and%20all%20general)!5e0!3m2!1sen!2sin!4v1796895411966!5m2!1sen!2sin',
    link: 'https://www.google.com/maps/search/?api=1&query=9.9451709%2C78.1435346',
    label: '58, Alagarkovil Main Road, K. Pudur, Madurai',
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
    'Practitioner profiles, reviews and photographs must be verified before launch.',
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
  title: 'Iswarya Siddha Clinic | Traditional Siddha Care in Madurai, Tamil Nadu',
  description:
    'Iswarya Siddha Clinic offers personalised Siddha consultations and traditional care for a wide range of health concerns, with a calm, whole-person approach.',
};
