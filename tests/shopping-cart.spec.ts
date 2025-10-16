import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home-page';
import { SignupLoginPage } from '../pages/signup-login-page';
import { LoginPage } from '../pages/login-page';
import { ProductsPage } from '../pages/products-page';
import { ProductDetailsPage } from '../pages/product-details-page';
import { CartPage } from '../pages/cart-page';
import { CheckoutPage } from '../pages/checkout-page';
import { PaymentPage } from '../pages/payment-page';
import { DataHelper } from '../utils/data-helper';

test.describe('Shopping Cart Functionality Tests', () => {
    test('Shopping Cart Test - Complete Flow', async ({ page }) => {
        test.setTimeout(180000);

        const loginData = DataHelper.readCSV('./data/login-credentials.csv')[0];
        const paymentData = DataHelper.readCSV('./data/payment-details.csv')[0];

        const homePage = new HomePage(page);
        const signupLoginPage = new SignupLoginPage(page);
        const loginPage = new LoginPage(page);
        const productsPage = new ProductsPage(page);
        const productDetailsPage = new ProductDetailsPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);
        const paymentPage = new PaymentPage(page);

        console.log(`Starting shopping cart test with email: ${loginData.email}`);

        await homePage.navigate();
        await homePage.verifyHomePageVisible();

        await homePage.clickSignupLogin();
        await loginPage.fillLoginCredentials(loginData.email, loginData.password);
        await loginPage.clickLoginButton();

        await productsPage.clickProducts();
        await productsPage.verifyAllProductsPage();

        await productsPage.searchProduct('Premium Polo T-Shirts');
        await productsPage.clickSearchButton();

        await productsPage.clickViewProduct();

        await cartPage.setQuantity('2');
        await cartPage.clickAddToCart();

        await cartPage.verifySuccessMessage();
        await cartPage.clickContinueShopping();

        await cartPage.clickCartButton();
        await cartPage.clickProceedToCheckout();

        await checkoutPage.verifyAddressDetails();
        await checkoutPage.verifyReviewOrder();

        await checkoutPage.fillComment('This is a test order comment');
        await checkoutPage.clickPlaceOrder();

        await paymentPage.fillPaymentDetails(
            paymentData.cardName,
            paymentData.cardNumber,
            paymentData.cvc,
            paymentData.expirationMonth,
            paymentData.expirationYear
        );

        await paymentPage.clickPayAndConfirm();
        await paymentPage.verifySuccessMessage();

        await paymentPage.clickDownloadInvoice();

        console.log('Shopping cart test completed successfully');
    });
});