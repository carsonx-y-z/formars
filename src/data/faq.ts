export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    id: "side-effects",
    question: "What are the potential side effects of treatment?",
    answer:
      "Side effects vary by individual and are monitored closely by your care team. Common effects may include changes in mood, skin, or red blood cell count. Your physician will review risks and benefits during your consultation.",
  },
  {
    id: "insurance",
    question: "Do you accept insurance for consultations or medications?",
    answer:
      "Coverage depends on your plan and state. Our team can help you understand out-of-pocket costs and available payment options before you begin treatment.",
  },
  {
    id: "data-protection",
    question: "How is my personal and medical data protected?",
    answer:
      "We use industry-standard encryption and HIPAA-aligned practices to protect your health information. Access is limited to licensed clinicians and authorized support staff.",
  },
  {
    id: "telehealth",
    question: "How does the telehealth consultation work?",
    answer:
      "After your quiz, you'll complete a secure intake and meet with a US-licensed provider via video or messaging. Your clinician reviews your history and labs before prescribing, if appropriate.",
  },
  {
    id: "prescription",
    question: "Do I need a prescription to order through this platform?",
    answer:
      "Yes. Testosterone and hormone optimization treatments are federally regulated controlled substances. We do not fulfill any orders without a valid prescription written by a licensed medical practitioner following a comprehensive medical review.",
  },
];
