export type ProductStatus = "new" | "best seller";

export type Product = {
  id: string;
  category: string;
  status: ProductStatus;
  title: string;
  subtitle: string;
};

export const productStatusLabels: Record<ProductStatus, string> = {
  new: "New",
  "best seller": "Best Seller",
};

export const products: Product[] = [
  {
    id: "trt-injection-1",
    category: "TRT",
    status: "best seller",
    title: "Mars™ 3 IN 1 ED",
    subtitle: "3-IN-1 BRAIN AND BODY PRESCRIPTION ED TREATMENT™",
  },
  {
    id: "trt-injection-2",
    category: "TRT",
    status: "new",
    title: "TRT Injection",
    subtitle: "3-IN-1 BRAIN AND BODY PRESCRIPTION ED TREATMENT™",
  },
  {
    id: "trt-injection-3",
    category: "TRT",
    status: "new",
    title: "TRT Injection",
    subtitle: "3-IN-1 BRAIN AND BODY PRESCRIPTION ED TREATMENT™",
  },
];
