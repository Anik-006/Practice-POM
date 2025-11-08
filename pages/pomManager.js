import LoginPages from "./LoginPages.js";
import SecurePage from "./SecurePage.js";
import CheckboxPages from "./CheckboxPages.js";


export default class pomManager{
    constructor(page){
        this.page = page;
        this.LoginPage = new LoginPages(page);
        this.securePage = new SecurePage(page);
        this.checkboxPages = new CheckboxPages(page);
    }
}
