import { expect } from '@playwright/test';
import CommonAction from '../utils/CommonAction';

export default class LoginPages {
    constructor(page){
        this.action = new CommonAction(page);
        this.usernameLocator = '#username';
        this.passwordLocator = '#password';
        this.loginButtonLocator = 'button[type="submit"]';

    }

    async navigate(){
        await this.action.navigate('https://the-internet.herokuapp.com/login');
    }

    async Login(username, password){
        await this.action.fill(this.usernameLocator, username);
        await this.action.fill(this.passwordLocator, password);
        await this.action.click(this.loginButtonLocator);
    }

    async getErrorMessage(){
        return await this.action.getText('#flash');
    }

    async assertErrorMessage(expectedMessage){
        const actualMessage = await this.getErrorMessage();
        expect(actualMessage).toContain(expectedMessage);
    }

}