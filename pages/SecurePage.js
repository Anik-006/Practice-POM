import { expect } from "@playwright/test";
import CommonAction from "../utils/CommonAction";

export default class SecurePage {
    constructor(page){
        this.actions = new CommonAction(page);
    }

    async getMessage(){
        return await this.actions.getText('#flash');
    }

    async assertLoggedInMessage(passedMessage){
        const message  =  await this.getMessage();
        expect(message).toContain(passedMessage);
    }
}