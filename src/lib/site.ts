export const site = {
  name: "ADAA Healthcare Co.",
  shortName: "ADAA",
  domain: "adaahealthcareco.com",
  url: "https://adaahealthcareco.com",
  tagline: "Your Partner in Health, Wellness & Innovation",
  description:
    "ADAA Healthcare Co. is a leading provider of high-quality medical devices, medicines, nutritional supplements, skincare and derma cosmetics.",
  phone: "+974 77371964",
  phoneRaw: "+97477371964",
  whatsapp: "https://wa.me/97477371964",
  email: "info@adaahealthcareco.com",
  address:
    "Office No 2/B, Ground Floor, Building No 76, Street No 362, Area 34, Doha, Qatar",
  registration: "C.R. No 202663",
  secondaryAddress: "Al Fadala, Madina Khalifa City South",
  socials: {
    facebook: "https://www.facebook.com/adaahealthcareco",
    instagram: "https://www.instagram.com/adaahealthcareco",
  },
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  image: string;
  features: string[];
};

const IMG = "/images";

export const categories: Category[] = [
  {
    slug: "medical-devices",
    name: "Medical Devices",
    short: "Devices",
    tagline: "Precision and innovation for optimal health",
    description:
      "Explore our extensive selection of medical devices designed to enhance healthcare and ensure accurate, effective treatment. Each device meets rigorous standards of accuracy and reliability to support healthcare professionals and individuals alike.",
    image: `${IMG}/medical-devices.jpg`,
    features: [
      "Diagnostic and monitoring equipment",
      "Calibrated for clinical accuracy",
      "Durable, hospital-grade construction",
      "Backed by manufacturer warranty",
    ],
  },
  {
    slug: "medicine",
    name: "Medicine",
    short: "Medicine",
    tagline: "Trusted formulations, carefully sourced",
    description:
      "Discover our comprehensive selection of trusted medicines, carefully sourced from approved suppliers to ensure quality, efficacy and regulatory compliance across every batch we distribute.",
    image: `${IMG}/medicine.jpg`,
    features: [
      "Sourced from approved manufacturers",
      "Batch-tracked and quality verified",
      "Cold-chain friendly handling",
      "Clear expiry and batch labelling",
    ],
  },
  {
    slug: "nutritional-supplement",
    name: "Nutritional Supplements",
    short: "Supplements",
    tagline: "Formulated to support daily vitality",
    description:
      "Enhance your well-being with premium nutritional supplements crafted to support your health and vitality — vitamins, minerals and wellness formulations for modern lifestyles.",
    image: `${IMG}/supplements.jpg`,
    features: [
      "Clinically informed dosages",
      "Vegan and vegetarian friendly options",
      "Third-party tested for purity",
      "Protective, resealable packaging",
    ],
  },
  {
    slug: "skin-care",
    name: "Skincare",
    short: "Skincare",
    tagline: "Results-driven routines for every skin type",
    description:
      "Transform your skincare offering with premium products crafted for exceptional quality and results — solutions that cater to every skincare need, from daily care to targeted treatment.",
    image: `${IMG}/skincare.webp`,
    features: [
      "Dermatologist-tested formulas",
      "Targeted serums and moisturisers",
      "Safe, sensitised ingredients",
      "Ideal for retail and clinic programmes",
    ],
  },
  {
    slug: "derma-cosmetics",
    name: "Derma Cosmetics",
    short: "Derma",
    tagline: "Professional aesthetics, elevated",
    description:
      "Our exclusive range of derma cosmetics is designed to meet the highest standards of skin health and beauty, delivering professional-grade results for aesthetic practitioners and clients alike.",
    image: `${IMG}/derma.jpg`,
    features: [
      "Professional-grade active ingredients",
      "Designed for clinical aesthetics",
      "Stable, premium formulations",
      "Full product training available",
    ],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/contact-us", label: "Contact Us" },
];
