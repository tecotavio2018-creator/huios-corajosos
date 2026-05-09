/**
 * Product definitions for Huios Corajosos
 * Prices in cents (BRL)
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number; // in cents
  currency: string;
  image: string;
}

export const PRODUCTS: Record<string, Product> = {
  camiseta: {
    id: "camiseta_huios",
    name: "Camiseta Huios Corajosos",
    description: "Camiseta premium com design exclusivo e logo bordado em laranja vibrante",
    price: 8000, // R$ 80,00
    currency: "BRL",
    image: "/manus-storage/camiseta-product_4f398bf0.png",
  },
  bone: {
    id: "bone_corajoso",
    name: "Boné Corajoso",
    description: "Boné com logo bordado em laranja vibrante, ajustável e confortável",
    price: 6000, // R$ 60,00
    currency: "BRL",
    image: "/manus-storage/bone-product_9f06162b.png",
  },
  copo: {
    id: "copo_termico",
    name: "Copo Térmico Huios",
    description: "Copo térmico com design Huios Corajosos, mantém bebida quente ou fria",
    price: 6000, // R$ 60,00
    currency: "BRL",
    image: "/manus-storage/copo-product_768dbef0.png",
  },
};

export const PRODUCT_ARRAY = Object.values(PRODUCTS);
