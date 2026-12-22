import {test,expect, Locator} from "@playwright/test"

test("Verify the locators",async ({page})=>{


await page.goto("https://eventhub.rahulshettyacademy.com/login");

const logo:Locator=page.getByAltText('Rahul Shetty', { exact: true });

// logo.click();

await expect(logo).toBeVisible();

// const logo_text1=page.getByText("GREENKART", { exact: true });
// const logo_text2=page.getByText("KART");

await expect(page.getByText("Rahul Shetty Academy", { exact: true })).toBeVisible();
// await expect(logo_text2).toBeVisible();
// await expect(page.getByText(/greenkart/i)).toBeVisible();


// await page.getByRole('button', { name: 'ADD TO CART'}).click();


await page.getByRole('link', { name: 'Register'}).click();

await expect(page.getByRole('heading', {name: 'Create your account'})).toBeVisible();

await page.getByPlaceholder('you@email.com').fill("John@gmail.com");

await page.getByPlaceholder('Min 8 chars, uppercase, number & symbol').fill("password@123456");
await page.getByPlaceholder('Repeat your password').fill("password@123456");

await page.getByTestId('register-btn').click();


})