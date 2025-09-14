import {test, expect} from '@playwright/test'

test("Playwright Locators",async({page})=>{

    await page.goto("http://leaftaps.com/opentaps/control/main")

 //Login leaftap
    await page.locator('#username').fill("Demosalesmanager")
    await page.locator('#password').fill("crmsfa")
    await page.locator('.decorativeSubmit').click()

    //Navigating to Create Lead
    await page.locator(`text='CRM/SFA'`).click()
    await page.locator(`//a[text()='Leads']`).click()
    await page.locator(`//a[text()='Find Leads']`).click()

    //Finding lead
    await page.locator('#ext-gen248').fill("Krishnan")
    await page.locator('#ext-gen334').click()
    await page.locator(`//a[text()='15439']`).click()
    await page.locator(`//a[text() ='Edit']`).click()
    await page.locator('#updateLeadForm_companyName').clear()
    await page.locator('#updateLeadForm_companyName').fill("Raj Info tech")
    await page.locator('#updateLeadForm_annualRevenue').clear()
    await page.locator('#updateLeadForm_annualRevenue').fill("5000000")
    await page.locator('#updateLeadForm_departmentName').clear()
    await page.locator('#updateLeadForm_departmentName').fill("CSC")
    await page.locator('#updateLeadForm_description').fill("Lead Updated")
    await page.locator(`(//input[@class='smallSubmit'])[1]`).click()

})
