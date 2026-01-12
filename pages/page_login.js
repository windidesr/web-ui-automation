import {By} from "selenium-webdriver";

class page_login{
    static inputUsername = By.css('[data-test="username"]');
    static inputPassword = By.xpath ('//*[@data-test="password"]');
    static buttonLogin = By.className('submit-button btn_action');

}

export default page_login;
