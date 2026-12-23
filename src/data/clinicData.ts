/**
 * Verified clinic information, services, dentist credentials, and media assets
 * for Dental Point & Implant Centre — Rajshahi, Bangladesh.
 *
 * Asset replacement guide:
 * When official clinic photographs or Dr. Biswarup Mukherjee's real portrait
 * become available, replace the URLs in `CLINIC_ASSETS` below.
 */

export const CLINIC_ASSETS = {
  /** Official logo uploaded by the clinic (cleaned & trimmed transparent PNG). */
  officialLogoUrl: '/assets/dental-point-logo.png' as string | null,
  /** Official portrait of Dr. Biswarup Mukherjee uploaded by the clinic. */
  dentistPortraitUrl: '/assets/aistudio/image_f5ee1aa0.png' as string | null,
  /** Illustrative dental care photography generated locally so images load reliably. */
  heroCare: '/src/assets/images/hero_dental_care_1798033784960.jpg',
  aboutConsultation: '/src/assets/images/about_dental_consultation_1798033786410.jpg',
  treatmentSuite: '/src/assets/images/clinic_treatment_suite_1798033786170.jpg',
  implantModel: '/src/assets/images/service_dental_implant_1798033786446.jpg',
  endodonticsCare: '/src/assets/images/service_endodontics_care_1798033786263.jpg',
  cosmeticSmile: '/src/assets/images/service_cosmetic_smile_1798033786387.jpg',
};

export const CLINIC_INFO = {
  name: 'Dental Point & Implant Centre',
  shortName: 'Dental Point',
  tagline: 'Your trusted dental care partner in Rajshahi',
  address:
    '1st Floor, 105, Alokar Mor, Beside Rahmania Plus Restaurant, Rajshahi, Bangladesh.',
  addressShort: '1st Floor, 105, Alokar Mor, Rajshahi',
  phoneDisplay: '+880 1717-888816',
  phoneRaw: '+8801717888816',
  whatsappNumber: '8801717888816',
  email: 'dentalpointrajshahi@gmail.com',
  instagramHandle: '@dentalpointrajshahi',
  instagramUrl: 'https://www.instagram.com/dentalpointrajshahi',
  facebookLabel: 'Dental Point & Implant Centre',
  // Official search URL fallback so links never lead to a 404 or fabricated handle
  facebookUrl:
    'https://www.facebook.com/search/top?q=Dental%20Point%20%26%20Implant%20Centre%20Rajshahi',
  googleMapsUrl: 'https://share.google/XOURwz13O3xGZSePV',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Alokar+Mor,+Rajshahi,+Bangladesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
  legacySiteUrl: 'https://sites.google.com/view/dentalpointimplantcentre/home',
  hours: {
    days: 'Saturday – Thursday',
    time: '4:00 PM – 10:00 PM',
    friday: 'Closed',
    discrepancyNote:
      'Closing time is listed provisionally as 10:00 PM per the Contact page. The original Home page lists 9:00 PM — please confirm before publishing.',
  },
};

export const DENTIST_PROFILE = {
  name: 'Dr. Biswarup Mukherjee',
  initials: 'BM',
  title: 'Chief Consultant & Owner',
  clinic: 'Dental Point & Implant Centre',
  experienceHighlight: '11+ Years of Clinical Experience',
  qualifications: [
    'BDS — Sapporo Dental College & Hospital (Dhaka University)',
    'PGT — Dhaka Dental College & Hospital',
    'Trained in Dental Implantology — Osstem Implant Training Center',
    'Advanced Training in Aesthetic Dentistry & Endodontics',
    'Member of Dental Implant Association Bangladesh',
    '11+ Years of Clinical Experience',
  ],
  interests: [
    'Dental Implants',
    'Dental Surgery',
    'Root Canal Treatment',
    'Cosmetic & Aesthetic Dentistry',
    'Restorative Dentistry',
    'Preventive Dentistry',
    'General Dental Care',
  ],
};

export const CLINIC_VALUES = [
  'Personalized Treatment Plans',
  'Modern Dental Techniques',
  'Strict Sterilization and Infection Control',
  'Comfortable Patient Experience',
  'Transparent and Affordable Treatment Costs',
];

export const WHY_CHOOSE_US = [
  {
    id: 'equipment',
    title: 'Modern Dental Equipment',
    description:
      'Updated diagnostic and clinical instruments supporting accurate assessments and smooth dental procedures.',
  },
  {
    id: 'ethical',
    title: 'Ethical and Evidence-Based Treatment',
    description:
      'Clear clinical recommendations grounded in established dental science rather than unnecessary procedures.',
  },
  {
    id: 'sterilization',
    title: 'Strict Sterilization Protocols',
    description:
      'Consistent instrument sterilization and infection-control practices before every patient consultation.',
  },
  {
    id: 'personalized',
    title: 'Personalized Treatment Plans',
    description:
      'Individual care pathways designed around your oral health goals, medical history, and comfort level.',
  },
  {
    id: 'friendly',
    title: 'Patient-Friendly Environment',
    description:
      'Calm, attentive communication so patients and families feel heard and reassured throughout each visit.',
  },
  {
    id: 'transparent',
    title: 'Affordable and Transparent Costs',
    description:
      'Straightforward treatment explanations and clear cost discussions prior to starting any clinical work.',
  },
  {
    id: 'satisfaction',
    title: 'Commitment to Patient Satisfaction',
    description:
      'Focused on long-term oral health, functional comfort, and attentive follow-up guidance after treatment.',
  },
];

export type ServiceCategoryKey =
  | 'All'
  | 'General Dentistry'
  | 'Endodontics'
  | 'Oral Surgery'
  | 'Dental Implants'
  | 'Prosthetics'
  | 'Cosmetic Dentistry'
  | 'Preventive Dentistry'
  | 'Emergency Dental Care';

export interface DentalService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategoryKey, 'All'>;
  shortDescription: string;
  detailDescription: string;
  image?: string;
  imageAlt?: string;
  highlights: string[];
}

export const SERVICE_CATEGORY_STRIP: {
  label: string;
  targetCategory: Exclude<ServiceCategoryKey, 'All'>;
  iconKey:
    | 'stethoscope'
    | 'activity'
    | 'scissors'
    | 'implant'
    | 'sparkles'
    | 'shield';
}[] = [
  {
    label: 'General Dentistry',
    targetCategory: 'General Dentistry',
    iconKey: 'stethoscope',
  },
  {
    label: 'Root Canal Treatment',
    targetCategory: 'Endodontics',
    iconKey: 'activity',
  },
  {
    label: 'Oral Surgery',
    targetCategory: 'Oral Surgery',
    iconKey: 'scissors',
  },
  {
    label: 'Dental Implants',
    targetCategory: 'Dental Implants',
    iconKey: 'implant',
  },
  {
    label: 'Cosmetic Dentistry',
    targetCategory: 'Cosmetic Dentistry',
    iconKey: 'sparkles',
  },
  {
    label: 'Preventive Dentistry',
    targetCategory: 'Preventive Dentistry',
    iconKey: 'shield',
  },
];

export const ALL_SERVICE_CATEGORIES: ServiceCategoryKey[] = [
  'All',
  'General Dentistry',
  'Endodontics',
  'Oral Surgery',
  'Dental Implants',
  'Prosthetics',
  'Cosmetic Dentistry',
  'Preventive Dentistry',
  'Emergency Dental Care',
];

export const DENTAL_SERVICES: DentalService[] = [
  // GENERAL DENTISTRY
  {
    id: 'checkup-consultation',
    number: '01',
    name: 'Dental Check-up & Consultation',
    category: 'General Dentistry',
    shortDescription:
      'Thorough oral examinations to assess teeth, gums, and bite health with clear treatment guidance.',
    detailDescription:
      'A comprehensive clinical evaluation of teeth, gums, jaw alignment, and existing restorations. Every consultation includes a plain-language discussion of findings and a tailored preventive or treatment plan.',
    image: CLINIC_ASSETS.aboutConsultation,
    imageAlt: 'Illustrative photo of a dentist discussing treatment options with a patient',
    highlights: [
      'Complete oral cavity & gum examination',
      'Diagnosis of decay, wear, or sensitivity',
      'Written or verbal treatment plan & cost overview',
    ],
  },
  {
    id: 'cosmetic-filling',
    number: '02',
    name: 'Cosmetic Filling / Tooth-Coloured Fillings',
    category: 'General Dentistry',
    shortDescription:
      'Natural-looking composite restorations that repair cavities and chipped teeth while blending with your enamel.',
    detailDescription:
      'Tooth-coloured composite resin restorations designed to replace decayed tooth structure or repair minor fractures with strong bonding and a discreet natural shade.',
    highlights: [
      'Shade-matched to surrounding natural teeth',
      'Conservative removal of decayed tissue',
      'Direct bonding for strength and function',
    ],
  },
  {
    id: 'scaling-polishing',
    number: '03',
    name: 'Scaling & Polishing',
    category: 'General Dentistry',
    shortDescription:
      'Professional removal of plaque, tartar, and surface stains to support healthy gums and fresh breath.',
    detailDescription:
      'Ultrasonic scaling clears hardened calculus deposits along and beneath the gumline, followed by gentle polishing to smooth tooth surfaces and help reduce future plaque buildup.',
    highlights: [
      'Removes hardened tartar missed by brushing',
      'Supports healthier gums and reduced bleeding',
      'Includes oral hygiene brushing guidance',
    ],
  },

  // ENDODONTICS
  {
    id: 'root-canal-treatment',
    number: '04',
    name: 'Root Canal Treatment (RCT)',
    category: 'Endodontics',
    shortDescription:
      'Careful endodontic care to relieve tooth pain, remove deep infection, and preserve your natural tooth.',
    detailDescription:
      'Root canal therapy removes inflamed or infected pulp from within the tooth, disinfects the root canal system, and seals the tooth cleanly so it can remain functional for chewing.',
    image: CLINIC_ASSETS.endodonticsCare,
    imageAlt: 'Illustrative photo of sterilized dental instruments beside a radiograph screen',
    highlights: [
      'Targeted infection removal and pain relief',
      'Careful canal shaping, cleaning, and sealing',
      'Preserves natural tooth structure whenever possible',
    ],
  },
  {
    id: 're-root-canal-treatment',
    number: '05',
    name: 'Re-Root Canal Treatment',
    category: 'Endodontics',
    shortDescription:
      'Endodontic retreatment for previously treated teeth experiencing persistent discomfort or re-infection.',
    detailDescription:
      'When an older root canal filling fails or develops renewed infection, retreatment carefully clears previous filling materials, disinfects the canals thoroughly, and re-seals the tooth.',
    highlights: [
      'Detailed radiographic reassessment',
      'Removal of prior root filling material',
      'Disinfection and re-sealing to help save the tooth',
    ],
  },

  // ORAL SURGERY
  {
    id: 'tooth-extraction',
    number: '06',
    name: 'Tooth Extraction',
    category: 'Oral Surgery',
    shortDescription:
      'Gentle removal of severely damaged, decayed, or non-restorable teeth with attentive aftercare instructions.',
    detailDescription:
      'Performed under appropriate local anesthesia with careful technique to minimize discomfort and protect surrounding bone and soft tissue, followed by clear recovery guidelines.',
    highlights: [
      'Comfortable local anesthesia protocol',
      'Tissue-preserving extraction approach',
      'Clear post-extraction healing instructions',
    ],
  },
  {
    id: 'wisdom-tooth-removal',
    number: '07',
    name: 'Wisdom Tooth Removal',
    category: 'Oral Surgery',
    shortDescription:
      'Surgical assessment and careful removal of impacted, painful, or improperly angled third molars.',
    detailDescription:
      'Impacted or partially erupted wisdom teeth can cause swelling, crowding, or recurrent infection. Dr. Biswarup Mukherjee evaluates root position and performs careful minor oral surgery.',
    highlights: [
      'Surgical planning for impacted third molars',
      'Sterile minor oral surgery setup',
      'Structured pain-management & follow-up advice',
    ],
  },
  {
    id: 'lip-tongue-surgery',
    number: '08',
    name: 'Lip & Tongue Surgery',
    category: 'Oral Surgery',
    shortDescription:
      'Minor soft-tissue oral surgical procedures addressing lip-tie, tongue-tie, and localized oral lesions.',
    detailDescription:
      'Targeted soft-tissue procedures performed with clinical precision to improve oral mobility, comfort, speech function, or manage minor lip and tongue conditions.',
    highlights: [
      'Assessment for frenulum restriction or soft-tissue issues',
      'Precise local anesthesia and suturing',
      'Post-procedure comfort and hygiene guidance',
    ],
  },

  // DENTAL IMPLANTS
  {
    id: 'dental-implant-treatment',
    number: '09',
    name: 'Dental Implant Treatment',
    category: 'Dental Implants',
    shortDescription:
      'Titanium implant placement trained under Osstem Implant protocols to replace missing teeth securely.',
    detailDescription:
      'Dental implants provide a fixed, stable foundation for replacing single or multiple missing teeth without relying on adjacent healthy teeth. Treatment is planned around bone health and bite alignment.',
    image: CLINIC_ASSETS.implantModel,
    imageAlt: 'Illustrative studio photo of a titanium dental implant and ceramic crown model',
    highlights: [
      'Osstem-trained implant planning and placement',
      'Fixed tooth replacement designed for natural chewing',
      'Supports surrounding bone and adjacent tooth stability',
    ],
  },

  // PROSTHETICS
  {
    id: 'dental-crowns',
    number: '10',
    name: 'Dental Crowns',
    category: 'Prosthetics',
    shortDescription:
      'Custom protective caps that restore strength, shape, and natural appearance to weakened or RCT-treated teeth.',
    detailDescription:
      'Following root canal treatment, large fractures, or significant tooth wear, custom dental crowns protect the underlying tooth structure and restore comfortable chewing.',
    highlights: [
      'Tailored shape and natural tooth shade',
      'Reinforces fragile or endodontically treated teeth',
      'Checked carefully for balanced bite contact',
    ],
  },
  {
    id: 'bridges',
    number: '11',
    name: 'Bridges',
    category: 'Prosthetics',
    shortDescription:
      'Fixed prosthetic bridges that span gaps left by one or more missing teeth to restore smile continuity.',
    detailDescription:
      'A dental bridge anchors a replacement tooth cleanly onto adjacent supporting teeth, helping prevent neighboring teeth from shifting while restoring speaking and chewing comfort.',
    highlights: [
      'Non-removable fixed missing-tooth solution',
      'Helps maintain natural tooth spacing and bite',
      'Custom contoured for everyday comfort',
    ],
  },
  {
    id: 'complete-partial-dentures',
    number: '12',
    name: 'Complete & Partial Dentures',
    category: 'Prosthetics',
    shortDescription:
      'Custom-fitted removable dentures restoring chewing function and facial support for multiple missing teeth.',
    detailDescription:
      'Whether replacing several missing teeth with a partial denture or an entire arch with a complete denture, fittings are adjusted carefully for stability, speech clarity, and comfort.',
    highlights: [
      'Custom impressions for comfortable ridge fit',
      'Complete and partial arch options available',
      'Follow-up adjustments for long-term wearability',
    ],
  },

  // COSMETIC DENTISTRY
  {
    id: 'teeth-whitening',
    number: '13',
    name: 'Teeth Whitening',
    category: 'Cosmetic Dentistry',
    shortDescription:
      'Supervised tooth whitening designed to brighten stained or discoloured enamel safely and evenly.',
    detailDescription:
      'Professional whitening addresses yellowing and deep surface stains while protecting gums and evaluating tooth sensitivity beforehand so results look bright and natural.',
    image: CLINIC_ASSETS.cosmeticSmile,
    imageAlt: 'Illustrative photo of a clinician matching tooth shade with a natural porcelain guide',
    highlights: [
      'Pre-whitening enamel & sensitivity assessment',
      'Gum-protected supervised application',
      'Aftercare tips to maintain natural brightness',
    ],
  },
  {
    id: 'smile-enhancement',
    number: '14',
    name: 'Smile Enhancement',
    category: 'Cosmetic Dentistry',
    shortDescription:
      'Personalized aesthetic dental planning combining conservative shaping, bonding, whitening, or restorations.',
    detailDescription:
      'A thoughtful aesthetic plan tailored to your tooth proportions, symmetry, and natural shade preferences — aiming for healthy, believable harmony rather than an artificial look.',
    highlights: [
      'Individual aesthetic consultation and goal review',
      'Conservative options prioritized where suitable',
      'Natural enamel texture and shade harmony',
    ],
  },

  // PREVENTIVE DENTISTRY
  {
    id: 'preventive-dental-care',
    number: '15',
    name: 'Preventive Dental Care',
    category: 'Preventive Dentistry',
    shortDescription:
      'Routine check-ups, hygiene coaching, and early detection aimed at preventing cavities and gum disease.',
    detailDescription:
      'Preventive visits help identify small concerns early before they become painful or costly, combining cleanings, risk assessments, and practical daily oral care guidance.',
    highlights: [
      'Scheduled monitoring of enamel and gum health',
      'Personalized brushing and interdental guidance',
      'Early intervention for sensitivity and decay',
    ],
  },
  {
    id: 'childrens-dentistry',
    number: '16',
    name: "Children's Dentistry",
    category: 'Preventive Dentistry',
    shortDescription:
      'Gentle, reassuring dental care helping children build healthy habits and positive clinic visits.',
    detailDescription:
      'Friendly, unhurried appointments for young patients focused on cavity prevention, monitoring tooth eruption, gentle treatments, and practical advice for parents.',
    highlights: [
      'Patient, calm approach suited for children',
      'Monitoring of milk teeth and permanent eruption',
      'Guidance for parents on brushing & diet habits',
    ],
  },

  // EMERGENCY DENTAL CARE
  {
    id: 'emergency-dental-treatment',
    number: '17',
    name: 'Emergency Dental Treatment',
    category: 'Emergency Dental Care',
    shortDescription:
      'Prompt assessment and urgent care for severe toothache, swelling, dental trauma, or broken teeth.',
    detailDescription:
      'If you are experiencing acute pain, facial swelling, a knocked or fractured tooth, or a lost restoration, contact us immediately by phone or WhatsApp during clinic hours for urgent guidance.',
    image: CLINIC_ASSETS.treatmentSuite,
    imageAlt: 'Illustrative photo of a calm, clean modern dental treatment room',
    highlights: [
      'Urgent evaluation for toothache and swelling',
      'Immediate stabilization of chipped or damaged teeth',
      'Direct phone & WhatsApp contact for triage',
    ],
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: string;
  image: string;
  alt: string;
  span?: string;
}

export const CLINIC_GALLERY: GalleryItem[] = [
  {
    id: 'suite',
    title: 'Modern Treatment Room',
    caption: 'Illustrative dental operatory layout showing ergonomic chair and articulated LED lighting.',
    category: 'Treatment Environment',
    image: CLINIC_ASSETS.treatmentSuite,
    alt: 'Illustrative modern dental treatment suite with teal chair and white cabinetry',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'consultation',
    title: 'Patient Consultation',
    caption: 'Illustrative consultation scene highlighting calm, patient-centered communication.',
    category: 'Patient Care',
    image: CLINIC_ASSETS.aboutConsultation,
    alt: 'Illustrative photo of a dentist speaking warmly with a patient',
  },
  {
    id: 'instruments',
    title: 'Sterilized Clinical Tray',
    caption: 'Illustrative clinical setup showing organized stainless instruments and digital radiograph.',
    category: 'Sterilization & Diagnostics',
    image: CLINIC_ASSETS.endodonticsCare,
    alt: 'Illustrative photo of organized sterile dental instruments beside digital X-ray display',
  },
  {
    id: 'implant',
    title: 'Implant & Crown Model',
    caption: 'Illustrative prosthetic model displaying titanium implant threading and ceramic crown restoration.',
    category: 'Implantology',
    image: CLINIC_ASSETS.implantModel,
    alt: 'Illustrative studio view of a dental implant fixture and ceramic crown',
  },
  {
    id: 'cosmetic',
    title: 'Shade Matching & Aesthetics',
    caption: 'Illustrative cosmetic dental visit demonstrating natural porcelain shade selection.',
    category: 'Cosmetic Care',
    image: CLINIC_ASSETS.cosmeticSmile,
    alt: 'Illustrative photo of porcelain shade matching during cosmetic consultation',
  },
];

export const PREFERRED_TIME_SLOTS = [
  '4:00 PM – 5:00 PM',
  '5:00 PM – 6:00 PM',
  '6:00 PM – 7:00 PM',
  '7:00 PM – 8:00 PM',
  '8:00 PM – 9:00 PM',
  '9:00 PM – 10:00 PM (confirm availability)',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
