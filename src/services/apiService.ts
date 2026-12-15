import { Product } from "../models/Product.js";
import { networkError, handleError } from "../utils/errorHandler.js";

// Create a new product

// Define an interface for the product data returned by the API
interface ProductData {
  id: number;
  title: string;
  description: string;
  price: number;
  availabilityStatus: string;
  category: string;
  discountPercentage: number;
}

export async function fetchData(): Promise<Product[]> {
  try {
    const response = await fetch("https://dummyjson.com/products");
    if (!response.ok) {
      throw new networkError("Could not fetch data from the API");
    }
    const data = await response.json();
    const product: Product[] = data.products.map(
      (item: ProductData) =>
        new Product(
          item.id,
          item.title,
          item.description,
          item.price,
          item.availabilityStatus,
          item.category,
          item.discountPercentage,
        ),
    );

    return product;
  } catch (error) {
    handleError(error);
  }
  return [];
}
