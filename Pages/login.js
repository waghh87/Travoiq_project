const { expect } = require('@playwright/test');
const{logindata} = require('../Test_Data/test_data');

exports.login_cls = class login_cls {

    constructor(page) {
        this.page = page;

        this.sign_up_btn = page.getByRole('button', { name: 'Sign Up' });
        this.Sign_in_btn = page.locator('.css-1jksid4');

        this.login_email = page.locator("(//input[@placeholder= 'Enter Email'])[2]");
        this.login_pass = page.locator("//input[@name='password']",{delay: 100});

        this.login_btn = page.getByRole('button',{name: 'Sign In'});
    }

    async login_function() {
        await this.page.goto('https://stage-booking.travoiq.com/en');
    }

    async login() {
        await this.page.waitForLoadState('networkidle');
        await this.sign_up_btn.click();

        await this.Sign_in_btn.click();

        await this.login_email.type(logindata.email);
        await this.login_pass.type(logindata.password);

        await this.login_btn.click();

        await expect(this.page.getByText('User logged in successfully', { exact: true })).toBeVisible();
   
    }

};