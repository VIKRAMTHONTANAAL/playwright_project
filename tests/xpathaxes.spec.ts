import {test,expect ,Locator} from "@playwright/test"


test("Xpath axes", async({page})=>{



await page.goto("https://www.w3schools.com/html/html_tables.asp");


////td[normalize-space()='Germany']

const self:Locator= page.locator("//td[text()='Germany']/self::td");

await expect(self).toHaveText("Germany");
expect(await self.textContent()).toBe("Germany");


const parent:Locator=page.locator("//td[text()='Germany']/parent::tr");
expect(parent).toContainText("");
expect(parent).toContainText("Alfreds Futterkiste Maria Anders Germany");



const parent1:Locator=page.locator("//table[@id='customers']//tr[2]/child::td");


await expect(parent1).toHaveCount(3);

const table:Locator=page.locator("//td[text()='Germany']/ancestor::table");

console.log(await table.textContent());
await expect(table).toHaveAttribute('id','customers');


const allTds:Locator=page.locator("//table[@id='customers']/descendant::td");

await expect(allTds).toHaveCount(18);


const followingcell:Locator=page.locator("(//td[normalize-space()='Germany']/following::td)[1]");

expect(followingcell).toHaveText("Centro comercial Moctezuma");

expect(await followingcell.textContent()).toBe("Centro comercial Moctezuma");


const prescedings:Locator=page.locator("//td[normalize-space()='Germany']/preceding-sibling::td");

await expect(prescedings).toHaveCount(2);

const presceding:Locator=page.locator("//td[normalize-space()='Germany']/preceding-sibling::td[1]");

expect(presceding).toHaveText("Maria Anders");

expect(prescedings.nth(0)).toHaveText("Alfreds Futterkiste");

expect(prescedings.nth(1)).toHaveText("Maria Anders");

})


