export type ProductStatus = "active" | "draft" | "archived";

export interface Product {
  id: number;
  name: string;
  sku: string;
  price: number;
  stock: number;
  category: string;
  status: ProductStatus;
  updatedAt: string; // ISO date
}
