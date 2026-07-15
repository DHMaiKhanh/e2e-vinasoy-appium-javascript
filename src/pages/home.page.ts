import BasePage from './base.page';

class HomePage extends BasePage {
  get bannerCarousel(): string {
    return this.platformSelector('~home_banner_carousel', '~home_banner_carousel');
  }

  get productListItem(): string {
    return this.platformSelector('~product_list_item', '~product_list_item');
  }

  get cartIcon(): string {
    return this.platformSelector('~home_cart_icon', '~home_cart_icon');
  }

  async isLoaded(): Promise<boolean> {
    return this.isDisplayed(this.bannerCarousel);
  }

  async openCart(): Promise<void> {
    await this.click(this.cartIcon);
  }
}

export default new HomePage();
