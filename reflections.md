In this project, I built a product management system with TypeScript. I created a Product class that stores data from the API, with methods to display details, calculate the discounted price and calculate tax. I used an interface called ProductData to describe the API data, so TypeScript can catch wrong field names. My error classes use inheritance: CustomError extends Error, and NotFoundError and networkError extend CustomError. I also separated the code into models, services and utilities to keep it organized.


One challenge I faced was the discount calculation. At first, my calculateDiscount function returned the price after the discount, but the assignment asked for the dollar amount saved. I fixed it by returning only the discount amount and subtracting it from the price in my class. I had a similar problem with tax. I also used the wrong field name, discountPrice instead of discountPercentage, which taught me to check the API response carefully.

To handle asynchronous operations, I used async/await with fetch. This lets the program wait for the response before creating the product objects. I used map to turn each item into a Product. For errors, I wrapped the request in try/catch and checked response.ok. If something fails, handleError logs a clear message and the function returns an empty array, so the program does not crash.


