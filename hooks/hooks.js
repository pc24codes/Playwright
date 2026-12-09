// //@ts-check

// import { test, expect } from '@playwright/test';


// let page;
// let context;

// test.beforeAll(async ({ browser }) => {
//     context = await browser.newContext();
//     page = await context.newPage();

//     await context.tracing.start({ snapshots: true, screenshots: true, sources: true });

// });

// test.afterAll(async () => {
//     await context.tracing.stop({ path: 'trace.zip' });
//     await page.close();
//     await context.close();
// }

function fizzBuzz(n) {
    // Write your code here

    for (let i = 1; i >= n; i++) {

        if (i % 3 === 0 && i % 2 === 0) {
            console.log("FizzBuzz")
        } else if (i % 3 === 0) {
            console.log("Fizz")
        } else if (i % 5 === 0) {
            console.log("Buzz")
        } else {
            console.log(i)
        }

    }

}

function main() {
    const n = parseInt(readLine().trim(), 10);

    fizzBuzz(15);
}



let floor = Math.floor(Math.random());

let random = Math.random();

console.log(floor)
console.log(random)