


import {fetchData} from './services/apiService.js';



async function main() {
 const products = await fetchData();
 for (const product of products) {
    product.displayDetails();
    console.log('---------------------------');
    const discountedPrice = product.getPriceWithDiscount();
    console.log(`Price after discount: $${discountedPrice.toFixed(2)}`);
    console.log('---------------------------');
    const taxAmount = product.getTax();
    console.log(`Tax amount: $${taxAmount.toFixed(2)}`);
    console.log('---------------------------');
 }
}
main();