import { expect } from '@wdio/globals';
import loginPage from '../../pages/login.page';
import homePage from '../../pages/home.page';
import testData from '../../data/testdata.json';

describe('Vinasoy App - Home', () => {
  before(async () => {
    const { phone, password } = testData.validUser;
    await loginPage.login(phone, password);
  });

  it('should display product list on home screen', async () => {
    const isDisplayed = await homePage.isDisplayed(homePage.productListItem);
    expect(isDisplayed).toBe(true);
  });

  it('should navigate to cart when tapping cart icon', async () => {
    await homePage.openCart();
    const cartVisible = await homePage.isDisplayed('~cart_screen_title');
    expect(cartVisible).toBe(true);
  });
});
