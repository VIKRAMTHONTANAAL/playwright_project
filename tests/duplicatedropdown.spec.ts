import {test, expect, Locator} from "@playwright/test"

test("see if there are duplicates",async ({page})=>{


await page.goto("https://testautomationpractice.blogspot.com/");

const colors:Locator=page.locator("select#animals>option");

const colorstr:string[]=(await colors.allTextContents()).map(text => text.trim());

const myset=new Set<string>();

const duplicates:string[]=[];

for(const s of colorstr){

    if(myset.has(s)){

        duplicates.push(s);


    }else{
myset.add(s);
    }

    
}

console.log("set: "+myset);

console.log("duplicates: "+duplicates);
expect(duplicates.length).toBe(0);


await page.waitForTimeout(5000);





})