import {test,expect} from "@playwright/test";

// test("title",()=>{

// //step1

// //step2




// })


test("Verify flipkart page url", async ({page})=>{

  await page.goto('https://www.flipkart.com/');
  let titl:string=await page.url();
  console.log("Url:", titl);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveURL("https://www.flipkart.com/");   


//step1

//step2




})