// Task 8: createCounter (Medium)
// Write a function that returns an object with three functions.
//
// - createCounter(start) returns an object with increment(), decrement() and getValue().
// - The value is a variable inside createCounter, not a property of the object.
// - Create a counter that starts at 5, call increment() twice and decrement() once, then log getValue().
// - Create a second counter that starts at 0 and log its getValue().
//
// Expected result:
// 6
// 0

// your code

const counter = makeCounter(100);
counter.increment();
counter.decrement();
counter.getValue();//100


function createCounter(start=0){


    return{

        increment:()=>start += inc,
        decrement:()=>start -= dec,
         getValue:()=>start

    }

}

const counter1 = makeCounter(100);
const counter2 = makeCounter();
const counter3 = makeCounter(-100);



console.log(counter1.increment(10))//110
console.log(counter2.increment(5))//115
console.log(counter2.getValue())

console.log(counter2.getValue(-5))
