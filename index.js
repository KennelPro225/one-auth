const puppeteer = require("puppeteer");

(async () => {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    await page.goto("https://dashboard.magmaonepay.com", { waitUntil: "networkidle2" });
    await page.setViewport({ width: 1080, height: 1024 });
    await page.waitForSelector("input[name='email']");

    await page.type("input[name='email']", "kennelkassig12@gmail.com");

    await page.waitForSelector("input[name='password']");

    await page.type("input[name='password']", "fqsnx37GjjXzup@");

    await page.keyboard.press("Enter");

        await page.waitForSelector(".btn");

})();