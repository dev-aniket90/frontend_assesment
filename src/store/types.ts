import { ProductStatusEnum } from "../enum/products-enum";

export interface Product {
  id: string;
  name: string;
  price: number;
  vendor: string;
  imageUrls: string[];
  status: ProductStatusEnum;
}

export interface Order {
  productId: string;
  recipientEmail: string;
  recipientName: string;
  recipientCompany: string;
  addressLine1: string;
  addressLine2?: string;
  country: string;
  zipCode: string;
  city: string;
  state: string;
}

export const SortOption = {
  ALPHABETICAL_ASC: "Alpha (A-Z)",
  ALPHABETICAL_DESC: "Alpha (Z-A)",
  PRICE_LOW_HIGH: "Price (Low to High)",
  PRICE_HIGH_LOW: "Price (High to Low)",
} as const;
export type SortOption = (typeof SortOption)[keyof typeof SortOption];

export interface ProductState {
  products: Product[];
  searchQuery: string;
  sortOption: SortOption | null;
  selectedProductId: string | null;
  currentOrder: Order | null;
  isOrderSuccess: boolean;
}
