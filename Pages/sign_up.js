// const { browser_cls } = require('../Utils/browser');
const { expect } = require('@playwright/test');
const { registerdata } = require('../Test_Data/test_data');
const { gmailaccount } = require('../Test_Data/test_data');
const { searchemail } = require('../Test_Data/test_data');

let otptext;

exports.sign_up = class sign_up {

    constructor(page) {
        this.page = page;
        this.sign_up_btn = page.getByRole('button', { name: 'Sign Up' })
        this.email = page.getByPlaceholder('Enter Email');
        this.pass = page.getByPlaceholder('Enter Password*', { exact: 'Enter Password' });
        this.confirm_pass = page.getByPlaceholder('Confirm Password*', { exact: 'Confirm Password' });

        //check the terms checkbox
        this.terms_checbox = page.locator("//input[@name= 'terms']");

        //click on the Generate OTP button
        this.generate_otp_btn = page.getByRole('button', { name: 'Generate OTP' });

        this.gmailPage = null;

        // OTP Screen locator
        this.otp_box = page.locator("//input[@name='otp.0']");

        this.Vry_con_btn = page.getByRole('button', { name: 'Verify & Continue' });

        //logout
        this.profile_btn = page.locator('.css-1czo6wm');
        this.sign_out_menu = page.getByRole('menuitem',{name: 'Sign Out'});
        this.logout_btn = page.getByRole('button',{name: 'Logout'});

    }

    async registerURl() {
        await this.page.goto('https://stage-booking.travoiq.com/en');
        await this.sign_up_btn.click();
    }

    async fillup_data() {
        await this.email.fill(registerdata.ValidUser.email);
        await this.pass.fill(registerdata.ValidUser.password);
        await this.confirm_pass.fill(registerdata.ValidUser.confirmPassword);
    }

    async btn_clk() {

        await this.terms_checbox.click();
        await this.generate_otp_btn.click();
    }

    async gmail_registration() {
        // this.gmailPage = gmailPage;
        this.gmailPage = await this.page.context().newPage(); //New Tab
        await this.gmailPage.goto("https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox");

        //gmail locator
        this.gmail_email = this.gmailPage.locator("//input[@type='email']");
        this.next_btn = this.gmailPage.getByRole('button', { name: 'Next' });
        this.gmail_pass = this.gmailPage.locator("//input[@type='password']");

        //search email
        this.search_email_txt = this.gmailPage.locator("//input[@aria-label = 'Search mail']");

        //spam menu
        this.more_btn = this.gmailPage.locator("//div[@class= 'n6']");
        this.spam_link = this.gmailPage.locator("//div[@class='TN bzz aHS-bnv']//div[@class='aio UKr6le']");

        return this.gmailPage;
    }

    async gmail_account_data() {
        await this.gmail_email.fill(gmailaccount.validatedata.email);
        await this.next_btn.click();

        // await this.page.waitForSelector("//input[@type='password']");
        await this.gmail_pass.fill(gmailaccount.validatedata.password);
        await this.next_btn.click();
    }

    async search_email() {
        await this.gmailPage.waitForEvent('load');
        await this.more_btn.first().click();
        await this.spam_link.click();

        await this.gmailPage.waitForTimeout(2000);
        await this.search_email_txt.clear();
        await this.search_email_txt.type(searchemail.email);
        await this.gmailPage.keyboard.press('Enter');

    }

    async click_unread_Email() {
        await this.gmailPage.waitForSelector('table');
        const unread_email = this.gmailPage.locator("tr.zE:visible").first();
        await expect(unread_email).toBeVisible();
        await unread_email.click();
    }

    async fetch_Otp() {
        const otp = await this.gmailPage.locator("//span[contains(@class,'otp-code')]").last();
        await otp.waitFor();

        otptext = await otp.innerText();
        console.log(otptext);
    }

    async OTp_screen() {
        await this.page.bringToFront(); //switch back to first tab

        await this.otp_box.type(otptext);

        await this.Vry_con_btn.click();

    }

    async logout(){
        await this.profile_btn.click();
        await this.sign_out_menu.click();
        await this.page.waitForTimeout(3000);

        await this.logout_btn.click();
    }

}