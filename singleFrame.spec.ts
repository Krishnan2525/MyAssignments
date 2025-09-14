import {test, expect} from '@playwright/test'

test("Playwright Locators",async({page})=>{

    await page.goto("https://leafground.com/frame.xhtml")

    const frame =  page.frameLocator('(//iframe)[1]').locator("#Click").click()

  const iframeCount = await page.locator('iframe').count();

  console.log(`Total number of iframe elements on the page: ${iframeCount}`);

    await page.waitForTimeout(4000)



})