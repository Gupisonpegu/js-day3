// Q1. Print all elements of an array

let fruits = ["apple", "banana", "mango", "orange"];

fruits.forEach(function(item){
    console.log(item);
});

// Q2. Print elements with their index.

let numbers = [10, 20, 30, 40];

numbers.forEach(function(num, index){
    console.log("Index:", index, "Value:", num);
});

// Q3. Double each element in the array

let nums = [1, 2, 3, 4, 5];

nums.forEach(function(n){
    console.log(n * 2);
});


// Q4. Find sum of all elements using forEach

let arr = [5, 10, 15, 20];
let sum = 0;

arr.forEach(function(val){
    sum += val;
});

console.log("Sum =", sum);


// Q5. Print only odd numbers
let values = [1, 2, 3, 4, 5, 6, 7];

values.forEach(function(num){
    if(num % 2 !== 0){
        console.log(num);
    }
});
