//tax calculator

export function calculateTax(price: number, taxRate: number): number {
    const taxAmount = (price * taxRate) / 100;
    return taxAmount;
}

