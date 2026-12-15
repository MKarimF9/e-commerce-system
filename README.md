# e-commerce-system

A TypeScript app that fetches products from the [DummyJSON API](https://dummyjson.com/docs/products) and shows each product's details, discounted price and tax.

## How to run

```bash
npm install
npx tsc
node dist/main.js
```

## Folder structure

- `src/models` - the `Product` class
- `src/services` - fetches the product data
- `src/utils` - discount, tax and error handling
- `src/main.ts` - starts the app and displays the products

## Tax rates

Groceries are taxed at 3%. All other products are taxed at 4.75%.
