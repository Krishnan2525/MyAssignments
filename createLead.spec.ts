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
    await page.locator(`//a[text()='Create Lead']`).click()

    //Creating lead
    await page.locator('#createLeadForm_companyName').fill("Krishna Info Tech")
    await page.locator('#createLeadForm_firstName').fill("Krishnan")
    await page.locator('#createLeadForm_lastName').fill("S")
    await page.locator('#createLeadForm_personalTitle').fill("Mr")
    await page.locator('#createLeadForm_annualRevenue').fill("2000000")
    await page.locator('#createLeadForm_departmentName').fill("IT")
    await page.locator('#createLeadForm_primaryPhoneNumber').fill("9988776655")
    await page.locator('.smallSubmit').click()

    //Get page title
    await page.waitForTimeout(4000)
    const title=await page.title()
    console.log(title)
    
})