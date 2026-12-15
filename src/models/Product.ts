

import { calculateTax } from '../utils/taxCalculator.js';
import { calculateDiscount } from '../utils/discountCalculator.js';


//product class with properties and methods

export class Product {
      id: number;
      title: string;
      description:string;
      price: number;
      availabilityStatus: string;
      category: string;
      discountPercentage: number;


      constructor(id: number, title: string, description: string, price: number, availabilityStatus: string, category: string, discountPercentage: number) {
          this.id = id;
          this.title = title;
          this.description = description;
          this.price = price;
          this.availabilityStatus = availabilityStatus;
          this.category = category;
          this.discountPercentage = discountPercentage;
      }

      displayDetails(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Title: ${this.title}`);
        console.log(`Description: ${this.description}`);
        console.log(`Price: $${this.price.toFixed(2)}`);
        console.log(`Availability: ${this.availabilityStatus}`);
        console.log(`Category: ${this.category}`);
      }
      getPriceWithDiscount(): number {
        const discountAmount = calculateDiscount(this.price, this.discountPercentage); 
        return this.price - discountAmount;
      }
      getTax(): number {
       const rate = this.category === 'groceries' ? (3) : 4.75;
       return calculateTax(this.price, rate);
      }

    }