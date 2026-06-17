export type ProductStatus = "new" | "best seller";

export type ProductCategory = "TRT" | "RECOVERY" | "ED";

export type Product = {
  id: string;
  slug: string;
  name: string;
  title: string;
  category: ProductCategory;
  status?: ProductStatus;
  image: string;
  cardImage: string;
  description: string;
  price: number;
  priceInterval: "month" | "one-time";
  usps: string[];
  faqs: { question: string; answer: string }[];
};

export const productStatusLabels: Record<ProductStatus, string> = {
  new: "New",
  "best seller": "Best Seller",
};

export const products: Product[] = [
  {
    id: "trt-injection",
    slug: "trt-injection",
    name: "TRT Injection",
    title: "TRT Injection",
    category: "TRT",
    status: "best seller",
    image: "/images/products/trt.png",
    cardImage: "/images/products/trt-nobg.png",
    description:
      "A long-acting injectable testosterone to support hormone balance, energy, and overall wellbeing — safely and consistently.",
    price: 99,
    priceInterval: "month",
    usps: [
      "Injectable testosterone, prescribed when clinically appropriate",
      "Helps support libido, energy, and mood",
      "Supports healthy body composition",
    ],
    faqs: [
      {
        question: "What are the potential side effects of treatment?",
        answer:
          "Side effects may include skin changes, mood shifts, or changes in red blood cell count. Your provider will monitor labs and adjust your plan to keep treatment safe and effective.",
      },
      {
        question: "Do you accept insurance for consultations or medications?",
        answer:
          "MARS services are cash-pay. We do not bill commercial insurance, Medicare, or Medicaid for consultations or medications.",
      },
      {
        question: "How does the telehealth consultation work?",
        answer:
          "Complete a health questionnaire online, connect with a licensed provider, and receive a personalized treatment plan if clinically appropriate.",
      },
    ],
  },
  {
    id: "sermorelin",
    slug: "sermorelin",
    name: "Sermorelin",
    title: "Sermorelin Injection",
    category: "RECOVERY",
    status: "new",
    image: "/images/products/sermorelin.png",
    cardImage: "/images/products/sermorelin-nobg.png",
    description:
      "A growth hormone-releasing peptide to support recovery, restorative sleep, and healthy aging at the cellular level.",
    price: 199,
    priceInterval: "month",
    usps: [
      "Stimulates your body's natural growth hormone production",
      "Supports deeper sleep and post-workout recovery",
      "May help preserve lean muscle as you age",
    ],
    faqs: [
      {
        question: "What are the potential side effects of treatment?",
        answer:
          "Some patients report mild injection-site irritation, flushing, or headache. Your provider will review your health history before prescribing.",
      },
      {
        question: "Do you accept insurance for consultations or medications?",
        answer:
          "MARS services are cash-pay. We do not bill commercial insurance, Medicare, or Medicaid for consultations or medications.",
      },
      {
        question: "How does the telehealth consultation work?",
        answer:
          "Complete a health questionnaire online, connect with a licensed provider, and receive a personalized treatment plan if clinically appropriate.",
      },
    ],
  },
  {
    id: "trimix",
    slug: "trimix",
    name: "Trimix",
    title: "Trimix Injection",
    category: "ED",
    status: "new",
    image: "/images/products/trimix.png",
    cardImage: "/images/products/trimix-nobg.png",
    description:
      "A physician-prescribed compounded injection to support erectile function when you need it — dosed and guided by your provider.",
    price: 239,
    priceInterval: "one-time",
    usps: [
      "Custom-compounded ED injection for on-demand use",
      "Works locally at the site of injection",
      "Physician-guided dosing tailored to your response",
    ],
    faqs: [
      {
        question: "What are the potential side effects of treatment?",
        answer:
          "Possible side effects include injection-site discomfort, prolonged erection, or bruising. Follow your provider's dosing instructions and seek care if an erection lasts longer than four hours.",
      },
      {
        question: "Do you accept insurance for consultations or medications?",
        answer:
          "MARS services are cash-pay. We do not bill commercial insurance, Medicare, or Medicaid for consultations or medications.",
      },
      {
        question: "How does the telehealth consultation work?",
        answer:
          "Complete a health questionnaire online, connect with a licensed provider, and receive a personalized treatment plan if clinically appropriate.",
      },
    ],
  },
  {
    id: "enclomophine",
    slug: "enclomophine",
    name: "Enclomophine",
    title: "Enclomophine",
    category: "TRT",
    status: "new",
    image: "/images/products/enclomophine.png",
    cardImage: "/images/products/enclomophine-nobg.png",
    description:
      "An oral medication that may help increase testosterone production while preserving fertility — a non-injectable option for qualifying patients.",
    price: 99,
    priceInterval: "month",
    usps: [
      "Oral selective estrogen receptor modulator for low testosterone",
      "May raise testosterone without suppressing fertility",
      "Convenient daily capsule — no injection required",
    ],
    faqs: [
      {
        question: "What are the potential side effects of treatment?",
        answer:
          "Side effects may include mood changes, headaches, or visual disturbances. Your provider will monitor labs and adjust treatment as needed.",
      },
      {
        question: "Do you accept insurance for consultations or medications?",
        answer:
          "MARS services are cash-pay. We do not bill commercial insurance, Medicare, or Medicaid for consultations or medications.",
      },
      {
        question: "How does the telehealth consultation work?",
        answer:
          "Complete a health questionnaire online, connect with a licensed provider, and receive a personalized treatment plan if clinically appropriate.",
      },
    ],
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function formatProductPrice(product: Product): string {
  if (product.priceInterval === "month") {
    return `$${product.price}/mo`;
  }
  return `$${product.price}`;
}
