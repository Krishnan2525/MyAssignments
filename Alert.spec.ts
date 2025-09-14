import {test, expect} from '@playwright/test'

test("Alert with page on",async({page})=>{

    page.on('dialog', alertType=>{

        const alertName = alertType.type()
        console.log (alertName)
        console.log(alertType.message())
        alertType.accept()
    })

    await page.goto("https://www.w3schools.com/js/tryit.asp?filename=tryjs_confirm")
    
    await page.locator("//button[text()='Try it']").click()

    await page.waitForTimeout(3000)


})