import {test,expect} from "@playwright/test";

// test("title",()=>{

// //step1

// //step2




// })


test("Verify flipkart page title", async ({page})=>{

  await page.goto('https://www.flipkart.com/');
  console.log("Title:", page.title());

  // Expect a title "to contain" a substring.
 expect(page).toHaveTitle(/Online Shopping/);   


//step1

//step2




})