import {test, expect} from '@playwright/test';
import pomManager from '../pages/pomManager.js';

let pm;
test.describe('Login Tests', ()=>{
    test.beforeEach(async ({page}) =>{
        pm = new pomManager(page);
    })

    test.afterEach(async ({page}) =>{
        await page.close();
    })

    test('Login with valid credentials', async() =>{
        await pm.LoginPage.navigate();
        await pm.LoginPage.Login('tomsmith', 'SuperSecretPassword!');
        await pm.securePage.assertLoggedInMessage('You logged into a secure area!');

        //Assert Value directly in test
        const message = await pm.securePage.getMessage();
        expect(message).toContain('You logged into a secure area!');
    })

    test('Login with invalid credentials', async()=>{
        await pm.LoginPage.navigate();
        await pm.LoginPage.Login('invalid', 'SuperSecretPassword!');
        await pm.LoginPage.assertErrorMessage('Your username is invalid!');
    })


})

test.describe('checkbox Verification', () => {
    test.beforeEach(async ({page}) =>{
        pm = new pomManager(page);
    })

    test.afterEach(async ({page}) =>{
        await page.close();
    })
    test('Check and uncheck chekboxes', async() =>{
        await pm.checkboxPages.navigate();
        await pm.checkboxPages.checkCheckbox(1);
        await pm.checkboxPages.assertCheckbox(1, true);
    })

})