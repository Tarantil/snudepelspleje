export type Service = {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    animal_type: "dog" | "cat" | "puppy";
    pricing_type: "fixed" | "tiered";
    price: number | null;
    prices: {
      size: string;
      description: string;
      price: number;
    }[];
    duration: number;
    includes: string[];
    icon: string | null;
    display_order: number;
    is_published: boolean;
  };