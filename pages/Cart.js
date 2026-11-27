const { expect } = require("@playwright/test");

class Cart {
    constructor(page) {
        this.page = page;
        this.item = page.locator(".cart_item");
        this.checkOutBtn = page.locator("#checkout");
    }

    async verifyCart(productname) {
        const selectedProduct = this.item.filter({
            has: this.page.getByText(productname, { exact: true })
        });

        await expect(selectedProduct).toHaveCount(1);
        await expect(selectedProduct).toContainText(productname);
    }

    async checkOut() {
        await this.checkOutBtn.click();
    }
}

module.exports = Cart;