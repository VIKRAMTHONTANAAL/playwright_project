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


test("radio button actions", async({page})=>{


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


test.only("checkbox actions", async({page})=>{

    //click sunday checkbox

await page.goto("https://testautomationpractice.blogspot.com/");

const sunday:Locator=page.getByLabel('Sunday');
//await sunday.check();

//expect(sunday).toBeChecked();


//click all the checkboxes

const days:string[]=['Sunday', 'Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];


const checkboxes:Locator[]=days.map(index => page.getByLabel(index));
expect(checkboxes.length).toBe(7);


for(const checkbox of checkboxes){
await checkbox.check();

expect(checkbox).toBeChecked();
}


//Uncheck the last 3 checkboxes

for(const checkbox of checkboxes.slice(-3)){
await checkbox.uncheck();

expect(checkbox).not.toBeChecked();
}
await page.waitForTimeout(4000);


//check the unchecked and uncheck the checked
for(const checkbox of checkboxes){
if(await checkbox.isChecked()){
    await checkbox.uncheck();

expect(checkbox).not.toBeChecked();

}else{
    await checkbox.check();
expect(checkbox).toBeChecked();

}

}

//uncheck everything

for(const checkbox of checkboxes){
 await checkbox.uncheck();

expect(checkbox).not.toBeChecked();

}

//check the given indexes only

const indexes:number[]=[1,3,5];

for(const i of indexes){
await checkboxes[i].check();

expect(checkboxes[i]).toBeChecked();


}



//check by value

const weekname:string="Thursday";

for(const label of days){

    if(label===weekname){
       const loc:Locator= page.getByLabel(label);
       await loc.check();
       expect(loc).toBeChecked();

    }
}


await page.waitForTimeout(4000);











})