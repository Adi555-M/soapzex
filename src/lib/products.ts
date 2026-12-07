import smoothSoap from "@/assets/smooth-soap.jpg";
import gharSoap from "@/assets/ghar-soap.jpg";

export type Product = {
  id: string;
  name: string;
  tag: string;
  price: number;
  img: string;
  summary: string;
  description: string;
  experience: string;
  ritual: string;
};

export type CartItem = Pick<Product, "id" | "name" | "tag" | "price" | "img"> & {
  qty: number;
};

export const PRODUCTS: Product[] = [
  {
    id: "smooth",
    name: "Smooth Soap",
    tag: "Premium skincare",
    price: 199,
    img: smoothSoap,
    summary: "A smooth, modern bar for an everyday skincare ritual.",
    description:
      "A considered take on an everyday essential: a smooth, modern bar, crafted by hand for your daily routine.",
    experience: "Smooth, modern skincare",
    ritual: "Made for everyday rituals",
  },
  {
    id: "ghar",
    name: "Ghar Soap",
    tag: "Traditional herbal",
    price: 149,
    img: gharSoap,
    summary: "A rustic ghar soap with a traditional herbal character.",
    description:
      "Rooted in traditional cleansing, Ghar Soap brings a rustic character to a simple daily ritual. Crafted by hand.",
    experience: "Rustic, traditional character",
    ritual: "Traditional cleansing",
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((product) => product.id === id);
}

function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  return (
    "id" in value && typeof value.id === "string" &&
    "name" in value && typeof value.name === "string" &&
    "tag" in value && typeof value.tag === "string" &&
    "price" in value && typeof value.price === "number" &&
    "img" in value && typeof value.img === "string" &&
    "qty" in value && typeof value.qty === "number"
  );
}

export function addProductToSavedCart(product: Product): void {
  if (typeof window === "undefined") return;

  let cart: CartItem[] = [];
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem("cart") ?? "[]");
    if (Array.isArray(stored)) cart = stored.filter(isCartItem);
  } catch {
    cart = [];
  }

  const existing = cart.find((item) => item.id === product.id);
  const nextCart = existing
    ? cart.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item)
    : [...cart, { id: product.id, name: product.name, tag: product.tag, price: product.price, img: product.img, qty: 1 }];

  window.localStorage.setItem("cart", JSON.stringify(nextCart));
}