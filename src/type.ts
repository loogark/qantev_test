export interface ProductSpecification {
  key: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stockQuantity: number;
  launchDate: string; // YYYY-MM-DD format
  specifications: ProductSpecification[];
}
