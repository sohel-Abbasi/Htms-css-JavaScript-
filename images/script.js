// console.log("This is the javascript");
// let x = 24;
// let y = 45;
// let c = x*x + y*y;
// alert("value of c : "+c);
// let age = 22,color = "black",
// person = {
//     name : "sohail",
//     friendname : "tanishq"

// };
// console.log("age",age,"color",color,"person",person);
// console.log(friendname);

const arr = ["hello", 2, "ji"];
console.log(arr);
console.log(arr[1]);

// date object
const date = new Date("2001-09-24");
console.log(date);

let car;
console.log(car);

// prime

function isPrime(n) {
    for (let i = 2; i <= n; i++) {
        if (n % i == 0) {
            break;
        }
    }
}
let n = 5;
let prime = isPrime(n);
if (prime) {
    console.log("not a prime number");
} else {
    console.log("prime number");
}

let arr1 = [1, 2, 3, 4, 5, 6];
for (let i = 0; i < arr1.length; i++) {
    console.log(arr1[i]);
}
console.log("foreach loop ")
arr1.forEach(function (elem) {
    console.log(elem);
});
