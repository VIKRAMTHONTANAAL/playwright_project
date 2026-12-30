import {test, expect,Locator } from '@playwright/test'


//text input box
test(" input text box actions on the elements", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

    const name:Locator=page.locator("#name");

    expect (name).toBeVisible();
    expect (name).toBeEnabled();

    const max_length:null|string=await name.getAttribute("maxlength");


   console.log(max_length);

   expect(max_length).toBe("15");

    await name.fill("john f kennedy");

    console.log("text content of the name: ", await name.textContent());//returns empty
const entered_value:string=await name.inputValue();

    console.log("input content of the name: ",entered_value );//returns the text entered

expect(entered_value).toBe("john f kennedy");

await page.waitForTimeout(4000);


});


test.only("checkbox actions", async({page})=>{


    await page.goto("https://testautomationpractice.blogspot.com/");

    const checkbox:Locator=page.locator("input#male");
            expect(await checkbox.isChecked()).toBeFalsy;

    await expect(checkbox).toBeVisible();
    await expect(checkbox).toBeEnabled();

    await checkbox.check();

    expect(await checkbox.isChecked()).toBeTruthy;


    expect(checkbox).toBeChecked();

    await page.waitForTimeout(4000);





})