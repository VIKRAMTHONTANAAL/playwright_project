/*

CSS Cascading Style Sheets
html+js+CSS

2 types of locators:
1. absolute CSS locator
2. relative CSS locator

tag with id   ----> tag#id or #id 
tag with class ----> tag.class or .class
tag with any other attribute  ----> tag[attribute=value] or  [attribute=value]
tag with class and attribute  ----> tag.class[attribute=value] or .clas


page.locator(css/xpath)

*/

import {test, expect, Locator} from "@playwright/test"


test("css locators",async({page})=>{
await page.goto("https://demowebshop.tricentis.com/");

const inputbox:Locator=page.locator("input#small-searchterms.search-box-text");

await expect(inputbox).toBeVisible();
await inputbox.fill("tshirts");



//html>body>div>div:first-child>div:nth-child(5)>div:nth-child(3)>div>div>div>div:nth-child(1)"
//[class^=bar-not], [alt^='Picture of Build'] - ^ starts with

//[class$=notification], [alt$='computer'] - $ ends with

// [class*='-not'], [alt*='Build your own'] - * substring

//[class='bar-notification']:not([id='bar-notification1'])  if first element is matching and second is not matching then we can use :not()

//div:not([class='bar-notification1'])[id='bar-notification'] if first element is not matching and second is matching

//div.topic-html-content>div+div to get the sibling element + is used

})