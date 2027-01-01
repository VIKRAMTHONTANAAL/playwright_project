import {test, expect, Locator} from "@playwright/test"

test("single select dropdown", async({page})=>{


await page.goto("https://testautomationpractice.blogspot.com/");


const dropdown:Locator=page.locator("select#country.form-control");



// await dropdown.selectOption('India'); //select by visible text.
// await dropdown.selectOption({value:'canada'}); //select by value attribute
// await dropdown.selectOption({label:'India'}); //select by label attribute
// await dropdown.selectOption({index:4});//select by index



//2) check number of options in the dropdown

const options:Locator=page.locator("select#country>option");

await expect(options).toHaveCount(10);

//3)check an option is present in the dropdown
const optiontext:String[]=(await options.allTextContents()).map(text => text.trim());

console.log(optiontext);

expect(optiontext).toContain('Japan');

//4) printing options from the dropdown
for(const option of optiontext){
    console.log(option);
}


await page.waitForTimeout(5000);




})