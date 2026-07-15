import { expect } from '@wdio/globals';
import loginPage from '../../pages/login.page';
import homePage from '../../pages/home.page';
import { logger } from '../../utils/logger';
import testData from '../../data/testdata.json';

describe('Vinasoy App - Login', () => {
  beforeEach(async () => {
    logger.info('Starting login test case');
  });

  it('should login successfully with valid credentials', async () => {
    const { phone, password } = testData.validUser;
    await loginPage.login(phone, password);

    const isHomeLoaded = await homePage.isLoaded();
    expect(isHomeLoaded).toBe(true);
  });

  it('should show error message with invalid credentials', async () => {
    const { phone, password } = testData.invalidUser;
    await loginPage.login(phone, password);

    const errorText = await loginPage.getErrorMessage();
    expect(errorText).toContain('Sai thông tin đăng nhập');
  });
});
