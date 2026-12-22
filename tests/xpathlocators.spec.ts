import {Locator,expect, test} from "@playwright/test"

test("verify the xpath", async({page})=>{

await page.goto("https://demowebshop.tricentis.com/");

const logo:Locator=page.locator("//img[@alt='Tricentis Demo Web Shop']");

await expect(logo).toBeVisible();



const logo1:Locator=page.locator("xpath=/html[1]/body[1]/div[4]/div[1]/div[1]/div[1]/a[1]/img[1]");

await expect(logo1).toBeVisible();  

const computer_products:Locator=page.locator("//h2/a[contains(@href, 'computer')]");

const productCount:number=await computer_products.count();

console.log(productCount);

expect(productCount).toBeGreaterThanOrEqual(4);


//console.log(await computer_products.textContent());//Error: strict mode violation

console.log(await computer_products.first().textContent());
console.log(await computer_products.last().textContent());
console.log(await computer_products.nth(2).textContent());

console.log(await computer_products.allTextContents());


let product_names:string[]=await computer_products.allTextContents();//getting all the matched products into an array


for(let pn of product_names){
    console.log(pn);
}


const product_starts_with:Locator=page.locator("//h2/a[starts-with(@href, '/build')]");

const prod_count_starts_with:number=await product_starts_with.count();


const product_contains:Locator=page.locator("//h2/a[contains(@href, '/build')]");
const prod_count_contains:number=await product_contains.count();

console.log(prod_count_starts_with);

console.log(prod_count_contains);


const pr:Locator=page.locator("//div[@class='column follow-us']//li[last()]");

await expect(pr).toBeVisible();

const pr1:Locator=page.locator("//div[@class='column follow-us']//li[position()=3]");

await expect(pr1).toBeVisible();



})