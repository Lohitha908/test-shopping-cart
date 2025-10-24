function calculateTotal(items) {
    return items.reduce((total, item) => total + item.price, 0);
}

function applyDiscount(total, discountPercent) {
    return total * (1 - discountPercent / 100);
}

function calculateTax(total, taxRate) {
    return total * (1 + taxRate / 100);
}

//Test commits
module.exports = {
    calculateTotal,
    applyDiscount,
    calculateTax
};