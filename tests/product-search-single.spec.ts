import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { ProductsPage } from '../pages/products-page';
import { ProductDetailsPage } from '../pages/product-details-page';
import { DataHelper } from '../utils/data-helper';

test.describe('Product Search Tests - Individual', () => {
    const productData = DataHelper.readCSV('./data/product-search-data.csv');
    const testProduct = productData[0];

    test('Search Product Test - Single Product', async ({ page }) => {
        test.setTimeout(120000);

        const homePage = new HomePage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);

        console.log(`Testing with product: ${testProduct.title} - ${testProduct.price}`);

        await homePage.navigate();
        await homePage.verifyHomePageVisible();

        await productsPage.clickProducts();
        await productsPage.verifyAllProductsPage();

        await productsPage.searchProduct(testProduct.title);
        await productsPage.clickSearchButton();

        await productsPage.clickViewProduct();

        await productDetailsPage.verifyProductTitle(testProduct.title);
        await productDetailsPage.verifyProductPrice(testProduct.price);

        console.log(`Product verification completed successfully!`);
    });
});