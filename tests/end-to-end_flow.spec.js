const { test } = require('@playwright/test');
const { sign_up } = require('../Pages/sign_up');
const { browser_cls } = require('../Utils/browser');
const { login_cls } = require('../Pages/login');

test('Register new user', async () => {


    const browser_obj = new browser_cls();
    const page = await browser_obj.launch();
    const signup_obj = new sign_up(page);
    await signup_obj.registerURl();

    await signup_obj.fillup_data();
    await signup_obj.btn_clk();
    
    await page.waitForSelector("//h6[text() = 'OTP Verification']");
    await signup_obj.gmail_registration();

    await signup_obj.gmail_account_data();

    await signup_obj.search_email();

    await signup_obj.click_unread_Email();

    await signup_obj.fetch_Otp();

    await signup_obj.OTp_screen();

    await signup_obj.logout();
    await page.pause();
});

test('login_test_case',async()=>{

    const browser_obj = new browser_cls();
    const page = await browser_obj.launch();

    const login_cls_obj = new login_cls(page);

    await login_cls_obj.login_function();

    await login_cls_obj.login();

    await page.pause();
});
