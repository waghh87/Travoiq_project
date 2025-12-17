const { chromium } = require('@playwright/test');
exports.browser_cls = class browser_cls {
    constructor() {

        this.browser = null;
        this.context = null;
        this.page = null;
    }

    async launch() {
        this.browser = await chromium.launch({ headless: false });
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();

        return this.page;
    }

}