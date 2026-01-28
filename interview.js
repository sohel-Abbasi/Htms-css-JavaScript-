// --------------------- Coding Questions and Answer code ---------------------------

//  Q1 - prime number check

// function checkPrime(n) {
//   if (n <= 1) return false;
//   for (let i = 2; i < n; i++) {
//     if (n % i == 0) {
//       return false;
//     }
//   }
//   return true;
// }

// let n = 8;

// let ans = checkPrime(n);
// if (!ans) console.log("not a Prime number: ", n);
// else console.log(n, " prime number");

// Q2 - print prime in given range

// function Prime(n) {
//   for (let i = 2; i <= n; i++) {
//     let isPrime = true;
//     for (let j = 2; j <= Math.sqrt(i); j++) {
//       if (i % j === 0) {
//         isPrime = false;
//         break;
//       }
//     }
//     if (isPrime) console.log(i);
//   }
// }

// let n = 15;
// Prime(n);

// Q3 - Armstrong number check

// function ArmstrongCheck(n) {
//   let orignum = n,
//     sum = 0;

//   while (orignum !== 0) {
//     let re = orignum % 10;
//     sum += re * re * re;
//     orignum = Math.floor(orignum / 10);
//   }
//   if (sum === n) console.log(n, " is a Armstrong");
//   else console.log(n, " not a Armstrong");
// }

// let n = 153;
// console.log(ArmstrongCheck(n));

// Q4 - print Armstrong in given range

// function ArmstrongCheck(n) {
//   let orignum = n;
//   let sum = 0;
//   while (orignum !== 0) {
//     let re = orignum % 10;
//     sum += re * re * re;
//     orignum = Math.floor(orignum / 10);
//   }
//   return sum === n;
// }

// function toPrintArmstrongList(start, end) {
//   for (var i = start; i < end; i++) {
//     if (ArmstrongCheck(i)) {
//       console.log(i + " ");
//     }
//   }
// }
// console.log(toPrintArmstrongList(1, 999));

// Q5 - Find sum of all prime numbers up to n

// function toCheckPrime(n) {
//   if (n <= 1) return false;

//   for (let i = 2; i <= Math.sqrt(n); i++) {
//     if (n % i === 0) {
//       return false;
//     }
//   }
//   return true;
// }

// function toPrintSumofPrime(n) {
//   let sum = 0;
//   for (let i = 2; i <= n; i++) {
//     if (toCheckPrime(i)) {
//       console.log(i);
//       sum += i;
//     }
//   }
//   return sum;
// }

// let n = 15;
// console.log("sum of prime is : ", toPrintSumofPrime(n));

// Q6 - Determine the number of trailing zeros in the factorial of a number
// example: 6! = 720 where only one zero are present

// function trailingZeros(n) {
//   let count = 0;
//   for (let i = 5; n / i >= 1; i *= 5) {
//     count += Math.floor(n / i);
//   }
//   return count;
// }
// const num = 25;
// const trailingZero = trailingZeros(num);
// console.log(
//   "Number of trailing zeros in factoial of " + num + " is " + trailingZero
// );

// function factorial(number) {
//   let fact = 1;
//   for (let i = 1; i <= number; i++) {
//     fact = fact * i;
//   }
//   let count = 0;
//   while (fact !== 0) {
//     let re = fact % 10;
//     if (re === 0) {
//       count++;
//     }
//     fact = Math.floor(fact / 10);
//   }
//   return count;
// }
// let n1 = 25;
// console.log(factorial(n1));

// Q7 - seprate zeros in left and nonzeros in right in an Array

// let array = [0, 1, 2, 0, 0, 2, 0, 0, 78];
// let nonZeros = [];
// let zeros = [];

// nonZeros = array.filter((items) => items !== 0);
// zeros = array.filter((items) => items == 0);

// console.log([...zeros, ...nonZeros]);
// let j = 0;
// let k = 0;
// for (let i = 0; i < array.length; i++) {
//   if (array[i] === 0) {
//     zeros[k] = array[i];
//     k++;
//   } else {
//     nonZeros[j] = array[i];
//     j++;
//   }
// }

// let result = [...zeros, ...nonZeros];

// console.log(result);

// Q 8 - find an index of two array who's sum is equal to a key value
// example - [2,1,4,5,6,8] key= 9
// [4,5],[1,8] etc

// let arr = [2, 1, 4, 5, 6, 8];
// let key = 9;
// function sumofanArray(arr, key) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < arr.length; j++) {
//       if (arr[i] + arr[j] === key) {
//         console.log("[" + arr[i] + " " + arr[j] + "]");
//       }
//     }
//   }
// }

// console.log(sumofanArray(arr, key));

// Q-9 find the largest element in the array
// let arr = [2, 1, 4, 9, 5, 6, 8];

// function findLargestElement(arr) {
//   let max = arr[0];

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }
//   return max;
// }

// console.log("largest element in Array is : " + findLargestElement(arr));

// Q-10 find the second largest element in an array
// let arr = [2, 1, 4, 11, 5, 6, 8, 99];

// function largestElement(arr) {
//   let max = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }
//   return max;
// }

// function findSecondLargestElement(arr) {
//   let secondLargElem = Math.min(...arr);

//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > secondLargElem && arr[i] !== largestElement(arr)) {
//       secondLargElem = arr[i];
//     }
//   }
//   return secondLargElem;
// }

// console.log("second Largest Element : " + findSecondLargestElement(arr));
// same thing are applicable for to find smallest element you need to fix in entire < operator at the position of > operator

// ----------- find HCF (highest common factor) -----------

// function findHCF(num1, num2) {
//   let hcf = 1;
//   for (let i = 1; i <= num1 || i <= num2; i++) {
//     if (num1 % i == 0 && num2 % i == 0) {
//       hcf = i;
//     }
//   }
//   console.log(hcf);
// }

// findHCF(36, 60);

// ---------------------- find LCM (Least common factor) ---------------

// function findLCM(num1, num2) {
//   let lcm;
//   for (let i = 0; i <= num1 || i <= num2; i++) {
//     if (num1 % i == 0 && num2 % i == 0) {
//       lcm = i;
//     }
//   }

//   lcm = Math.floor((num1 * num2) / lcm);
//   console.log(lcm);
// }

// findLCM(12, 14);

// -------------- replace o's with 1 --------------------

// function replace(n) {
//   var sum = 0;
//   while (n != 0) {
//     let re = n % 10;
//     if (re == 0) {
//       re = 1;
//     }
//     sum = re + sum * 10;

//     n = Math.floor(n / 10);
//   }
//   var newsum = sum;
//   var result = 0;
//   while (newsum != 0) {
//     let re1 = newsum % 10;
//     result = re1 + result * 10;
//     newsum = Math.floor(newsum / 10);
//   }
//   console.log("after replacing : " + result);
// }

// replace(110010023);

//

// let arr = [0, 1, 1, 0, 2, 4, 6, 0, 9, 0];

// let ans = arr.map((items) => {
//   if (items === 0) {
//     return 1;
//   }
//   return items;
// });

// console.log(ans);

// ----------- largest ---------

// let arr = [2, 1, 4, 11, 5, 6, 8, 99];
// let ans = arr.sort((a, b) => a - b);
// console.log(ans[ans.length - 2]);
//

// --------------- reverse an array ----------------

// function reverseArray(arr) {
//   let s = 0;
//   let e = arr.length - 1;

//   while (s < e) {
//     let temp = arr[s];
//     arr[s] = arr[e];
//     arr[e] = temp;
//     s++;
//     e--;
//   }
//   return arr;
// }
// let arr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
// console.log(reverseArray(arr));

// ------------------------ rotate an Array right and left by kth position --------------------
// let arr = [1,2,3,4,5,6,7];
// let k = 3;
// let n = arr.length;

// // Right rotation
// function rightRotate(arr, k) {
//   let n = arr.length;
//   let temp = new Array(n);
//   for (let i = 0; i < n; i++) {
//     temp[(i + k) % n] = arr[i];
//   }
//   return temp;
// }

// // Left rotation
// function leftRotate(arr, k) {
//   let n = arr.length;
//   let temp = new Array(n);
//   for (let i = 0; i < n; i++) {
//     temp[(i - k + n) % n] = arr[i];
//   }
//   return temp;
// }

// console.log("Right Rotate:", rightRotate(arr, k));
// // [5,6,7,1,2,3,4]

// console.log("Left Rotate:", leftRotate(arr, k));
// [4,5,6,7,1,2,3]

// --------------- find the missing number in an array ----------------
// only one missing number
// let arr = [0, 1, 2, 4, 5, 6, 7, 8, 9];

// function findMissingNumber(arr) {
//   let n = arr.length;
//   let total = (n * (n + 1)) / 2;
//   let actualsum = arr.reduce((acc, curr) => acc + curr, 0);
//   return total - actualsum;
// }
// console.log("missing number is : ", findMissingNumber(arr));

// let arr = [0, 1, 2, 4, 5, 7, 8, 9]; // Example array with multiple missing elements

// function findMissingNumbers(arr) {
//   let n = Math.max(...arr); // Find the maximum number in the array
//   let fullRange = Array.from({ length: n + 1 }, (_, i) => i); // Generate the full range of numbers
//   console.log(fullRange);
//   let missingNumbers = fullRange.filter((num) => !arr.includes(num)); // Find numbers not in the array
//   return missingNumbers;
// }

// console.log("Missing numbers are: ", findMissingNumbers(arr));

// let arr = [0, 1, 1, 4, 5, 5, 8, 9];
// let ans = {};
// let count = 0;
// arr.map((items) => {
//   if (ans[items]) {
//     ans[items] += 1;
//   } else {
//     ans[items] = 1;
//   }
// });

// console.log(ans);
// ------- find the duplicate element in an array(repeating element) -------
// let arr = [0, 1, 1, 4, 5, 5, 8, 9];
// let n = arr.length;
// let visited = new Array(n).fill(false);

// for (let i = 0; i < n; i++) {
//   if (visited[i] == true) continue;
//   let count = 1;
//   for (let j = i + 1; j < n; j++) {
//     if (arr[i] === arr[j]) {
//       visited[j] = true;
//       count++;
//     }
//   }
//   if (count > 0) {
//     console.log(arr[i] + " : " + count);
//   }
// }

// let arr = [0, 1, 1, 4, 5, 5, 8, 9];

// let ans = arr.filter((items, index) => arr.indexOf(items) === index);

// console.log(ans);

// let arr = [0, 1, 1, 4, 5, 5, 8, 9];

// function RemoveDuplicate(arr) {
//   let ans = [];
//   arr.map((items) => {
//     if (!ans.includes(items)) {
//       ans.push(items);
//     }
//   });
//   return ans;

// }
// console.log(RemoveDuplicate(arr));

// --------------- rotate array with kth position ----------
// let arr = [1, 2, 3, 4, 5, 6, 7];
// let k = 3;
// let n = arr.length;
// function rorateArray(arr, n, k) {
//   let temp = new Array(n);
//   for (let i = 0; i < n; i++) {
//     temp[(i + k) % n] = arr[i];
//   }
//   arr = temp;

//   return arr;
// }
// console.log(rorateArray(arr, n, k));

// -------------- merge two sorted array ---------------
// let arr1 = [1, 3, 5, 7];
// let arr2 = [2, 4, 6, 8];
// let n1 = arr1.length;
// let n2 = arr2.length;

// function mergeArray(arr1, arr2, n1, n2) {
//   let i = 0;
//   let j = 0;
//   let k = 0;
//   let ans = new Array(n1 + n2);

//   while (i < n1 && j < n2) {
//     if (arr1[i] < arr2[j]) {
//       ans[k++] = arr1[i++];
//     } else {
//       ans[k++] = arr2[j++];
//     }
//   }
//   while (i < n1) {
//     ans[k++] = arr1[i++];
//   }
//   while (j < n2) {
//     ans[k++] = arr2[j++];
//   }
//   return ans;
// }
// console.log(mergeArray(arr1, arr2, n1, n2));

// ----------------------- String related questions -------------------
// let str = "Hello ji Kaise ho";
// let vowels = ["a", "e", "i", "o", "u"];

// let ans = str.split("").forEach((items) => {
//   if (vowels.includes(items)) {
//     console.log("vowels are present in the string", items);
//   } else {
//     console.log("consonants  present in the string", items);
//   }
// });

// console.log(ans);

// let s = "Hello ji Kaise ho";

// let ans = {};

// s.toLowerCase()
//   .split("").forEach((items) => {
//     if (items !== "") {
//       if (ans[items]) {
//         ans[items] += 1;
//       } else {
//         ans[items] = 1;
//       }
//     }
//   });

// console.log(ans);
//

// let arr = ["a", "b", "c"];
// let nums = [1, 2, 3];

// function combine(arr, nums) {
//   const reverse = nums.slice().reverse();
//   return arr.map((items, i) => `${items}${reverse[i]}`);
// }

// console.log(combine(arr, nums));

// find the longest increasing subarray from an array
// let arr = [1, 3, 2, 4, 5];
// output = [1,2,4,5]  length = 4

// function longestIncreasingSubarray(arr) {
//   if (!arr || arr.length == 0) {
//     return 0;
//   }
//   let maxLength = 0,
//     currentLength = 0,
//     longestLength = 0;
//   let startIndex = 0;

//   for (let i = 0; i < arr.length; i++) {
//     if (i > 0 && arr[i] > arr[i - 1]) {
//       currentLength++;
//     } else {
//       if (currentLength > maxLength) {
//         maxLength = currentLength;
//         longestLength = startIndex;
//       }

//       currentLength = 1;
//       startIndex = i;
//     }
//   }

//   // check the last time if any longest increasing subarray is end in the end
//   if (currentLength > maxLength) {
//     maxLength = currentLength;
//     longestLength = startIndex;
//   }
//   return arr.slice(longestLength, longestLength + maxLength);
// }

// const LongestLengthsubarray = longestIncreasingSubarray(arr);

// console.log(LongestLengthsubarray);
// console.log(LongestLengthsubarray.length);

// Remove duplicate
// let ans = [];
//  for (let i=0;i<arr.length;i++){
//      let isDuplicate = false;
//     for (let j=0;j<ans.length;j++){
//         if (arr[i] === ans[j]){
//               isDuplicate = true;
//               break;
//         }
//     }
//     if (!isDuplicate){
//         ans.push(arr[i]);
//     }
//  }
//  console.log(ans)

// ------------------------ object based interview question --------------------
// Q1-
// const user = {
//   name: "Sohel Abbasi",
//   age: 24,
// };

// user.name = "Anil Kumar";
// delete user.age;
// // delete property is used to delete the property of an object (used only with object not with variable)
// console.log(user);
// console.log(user.name);

// Q-2
// const func = (function (a) {
//   delete a;
//   return a;
// })(5);

// console.log(func); // it will return 5 because delete operator is used to delete the property of an object not a variable

// Q-3
// const user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   "like this video": true,
// };
// delete user["like this video"];
// console.log(user["like this video"]); // it will return true because property name is not a valid identifier so we need to access it with the help of square bracket notation

// Q-4
// const property = "first name";
// const name = "Anil";

// // const user = {   // not valid object
// //   property: name,
// // };
// const user = {
//   [property]: name,
// }; // valid object
// console.log(user);
// console.log(user["first name"]); // it will return anil because we need to access the property with the help of square bracket notation

// // Q5-
// const user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   isTotallyAwesome: true,
// };
// for (let key in user) {
//   console.log(key, ":", user[key]);
// }

// Q6-
// const obj = {
//   a: "One",
//   b: "Two",
//   a: "Three",
// };
// console.log(obj); // it will return { a: 'Three', b: 'Two' } because in object property name must be unique if we declare the same property name again it will override the previous value with the new value

// Q7-
// create a function multiplyByTwo(obj) which multiplies all numeric property values of obj by 2.
// let nums = {
//   a: 100,
//   b: 200,
//   title: "My nums",
// };
// multiplyByTwo(nums);
// function multiplyByTwo(obj) {
//   for (let key in obj) {
//     if (typeof obj[key] === "number") {
//       obj[key] = obj[key] * 2;
//     }
//   }
// }
// console.log(nums);

// Q8-
// What will be the output of the following code?

// const a = {};
// const b = { key: "b" };
// const c = { key: "c" };

// a[b] = 123;
// a[c] = 456;

// // // its look like
// // a["[object Object]"] = 123;
// // a["[object Object]"] = 456;

// console.log(a[b]);
// // it will return 456 because when we assign the object as a key of another object it will convert the object into string so both b and c will be converted into [object Object] so the last value will be assigned to that key which is 456

// Q9-   JSON.stringify and JSON.parse
// const user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   isTotallyAwesome: true,
// };
// console.log(JSON.stringify(user)); // it will convert the object into string
// console.log(
//   JSON.parse('{"name":"Sohel Abbasi","age":24,"isTotallyAwesome":true}')
// ); // it will convert the string into object

// Q10-
// console.log([..."anil"]); // it will return ['a','n','i','l'] because we are using spread operator which will break the string into individual characters

// Q11-
// const user = { name: "Luffy", age: 20 };
// const admin = { admin: true, ...user };
// { admin: true, name: "Luffy", age: 20};

// // const user = { name: "Luffy", ...user };
// console.log(admin); // it will return { name: 'Luffy', age: 20 } because we are using spread operator which will copy all the properties of user object into admin object but if there is any property with the same name it will override the previous value with the new value

// Q12-
// const settings = {
//   username: "Sohel",
//   level: 19,
//   health: 90,
// };
// const data = JSON.stringify(settings, ["level", "health"]);
// console.log(data); // it will return {"level":19,"health":90} because we are using replacer array which will only include the properties mentioned in the array it iqnore username property

// Q13-
// const shape = {
//   radius: 10,
//   diameter() {
//     return this.radius * 2;
//   },
//   perimeter: () => 2 * Math.PI * this.radius,
// };
// console.log(shape.diameter()); // it will return 20 because this keyword refers to the current object
// console.log(shape.perimeter()); // it will return NaN because this keyword in arrow function refers to the global object which does not have radius property so it will return undefined and 2 * Math.PI * undefined will return NaN

// Q14-
// let user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   fullName: {
//     first: "Sohel",
//     last: "Abbasi",
//   },
// };
// const {
//   fullName: { first },
// } = user;
// console.log(first); // it will return Sohel because we are using object destructuring to access

// Q15-

// function getItems(fruitList, favoriteFruit, ...args) {
//   return [...fruitList, ...args, favoriteFruit];
// }

// const result = getItems(["apple", "banana"], "orange", "mango", "kiwi");
// console.log(result);
// it will return ['apple', 'banana', 'mango', 'kiwi','orange'] because we are using rest operator which will take all the arguments passed to the function and store them in an array and then we are using spread operator to combine both the arrays

// Q16-
// let c = { greeting: "Hey!" };
// let d;
// d = c;
// c.greeting = "Hello";
// console.log(d.greeting); // it will return Hello because both c and d are pointing to the same memory location so when we change the value of c it will also change the value of d

// Q17-
// console.log({ a: 1 } == { a: 1 });
// console.log({ a: 1 } === { a: 1 }); // both will return false because both are different memory location

// Q18-
// let person = { name: "Sohel" };
// const members = [person];
// person = null;
// console.log(members); // it will return [{ name: 'Sohel' }] because members array is pointing to the memory location of person object so even if we change the value of person it will not affect the members array

// Q19-
// const value = { number: 10 };
// const multiply = (x = { ...value }) => {
//   console.log((x.number *= 2));
// };
// multiply();
// multiply();
// multiply(value);
// multiply(value);
// it will return 20,20,40,80 because in first two function calls we are not passing any argument so it will take the default value which is a new object with number property 10 and then it will multiply it by 2 and print the value but in last two function calls we are passing the value object which is pointing to the same memory location so when we multiply it by 2 it will change the value of number property in value object and then in next function call it will take the updated value and multiply it by 2 again

// Q20-
// function changeAgeandReference(person) {
//   person.age = 25;
//   person = { name: "Anil", age: 30 };
//   return person;
// }

// const personObj1 = {
//   name: "Alex",
//   age: 50,
// };
// const personObj2 = changeAgeandReference(personObj1);
// console.log(personObj1);
// console.log(personObj2);
// it will return { name: 'Alex', age: 25 } and { name: 'Anil', age: 30 } because in the function we are changing the age property of person object which is pointing to the same memory location as personObj1 so it will change the value of age property in personObj1 but when we assign a new object to person variable it will create a new memory location and point to that memory location so it will not affect the personObj1 object and then we are returning the new object which is assigned to person variable

// Q21- deepcopy and shallow copy
// let obj1 = { a: 10, b: { c: 20 } };
// let obj2 = { ...obj1 }; // shallow copy
// let obj3 = JSON.parse(JSON.stringify(obj1)); // deep copy
// obj1.a = 100;
// obj1.b.c = 200;
// console.log(obj1); // { a: 100, b: { c: 200 } }
// console.log(obj2); // { a: 10, b: { c: 200 } }
// console.log(obj3); // { a: 10, b: { c: 20 } }
// in shallow copy only the first level properties are copied but the nested object is still pointing to the same memory location so when we change the value of nested object in obj1 it will also change the value in obj2 but in deep copy all the properties are copied including the nested object so when we change the value of nested object in obj1 it will not affect the obj3 object
// --------------------- End of Coding Questions and Answer code ---------------------------

// --------------------- ('this' keyword)JavaScript Interview Questions and Answers ---------------------------
// Q1- Currying function
// function myFunc(a) {
//   return function (b) {
//     return function (c) {
//       return a + b + c;
//     };
//   };
// }
// let result = myFunc(2)(3)(4);
// console.log(result); // it will return 9 because we are using currying function which will return a function which will return another function and finally it will return the sum of all the arguments passed to the function

//=====>  this is keyword that refers object that are currently executing our code and also  determine how function is called and provide a way to access the object properties and methods from within the function  <=======
// Q 1
// this.a = 5;
// console.log(this.a); // 5
// console.log(this); // { a: 5 }
// it will return 5 because in global context this keyword refers to the global object which is window object in browser and global object in node.js

// Q2-
// this.a = 5;
// const getParam = () => {
//   console.log(this.a);
// };
// getParam(); // it will return 5 because in arrow function this keyword refers to the global object which is window object in browser and global object in node.js
// this.a = 5;
// function getParam() {
//   console.log(this.a);
// }
// getParam();
// it will return undefined because in regular function this keyword refers to the object that is calling the function and in this case there is no object calling the function so it will return undefined

// Q3-
// let user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   getDetails: function () {
//     console.log(this.name + " " + this.age);
//   },
// };
// user.getDetails(); // it will return Sohel Abbasi 24 because in method this keyword refers to the object that is calling the method which is user object in this case

// Q4-
// let user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   childObj: {
//     newName: "Anil Kumar",
//     getDetails: function () {
//       console.log(this.newName + " " + this.name);
//     },
//   },
// };
// user.childObj.getDetails();
// it will return Anil Kumar undefined because in method this keyword refers to the object that is calling the method which is childObj object in this case and childObj object does not have name property so it will return undefined

// Q5-
// let user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   getDetails: () => {
//     console.log(this.newName + " " + this.name);
//   },
// };
// user.getDetails();
// it will return undefined undefined because in arrow function this keyword refers to the global object which is window object in browser and global object in node.js and global object does not have newName and name property so it will return undefined

//Q6-
// let user = {
//   name: "Sohel Abbasi",
//   age: 24,
//   getDetails() {
//     const nestedArrow = () => {
//       console.log(this.name);
//     };
//     nestedArrow();
//   },
// };
// user.getDetails();

// it will return Sohel Abbasi because in arrow function this keyword refers to the lexical scope which is getDetails method in this case and getDetails method is called by user object so this keyword will refer to user object

// Q7-
// class user {
//   constructor(name) {
//     this.name = name;
//   }
//   getName() {
//     console.log(this.name);
//   }
// }
// const User = new user("Sohel Abbasi");
// User.getName(); // it will return Sohel Abbasi because in class constructor this keyword refers to the instance of the class which is User object in this case

// Q8-
// const user = {
//   firstName: "Sohel",
//   getName() {
//     const firstName = "Anil";
//     return this.firstName;
//   },
// };
// console.log(user.getName()); // it will return Sohel because in method this keyword refers to the object that is calling the method which is user object in this case

// Q9 -
// function makeUser() {
//   return {
//     name: "Sohel",
//     ref: this,
//   };
// }
// let user = makeUser();
// console.log(user);
// console.log(user.ref.name); // it will return error because in this case this keyword refers to the global object which does not have name property so it will return undefined and trying to access name property of undefined will throw an error
// interviewr asked to fixed above and that is a solution of that

// function makeUser() {
//   return {
//     name: "Sohel",
//     ref() {
//       return this;
//     },
//   };
// }
// let user = makeUser();
// console.log(user);
// console.log(user.ref().name);

// Q 10-
// const user = {
//   name: "Sohel Abbasi",
//   logMessage() {
//     console.log(this.name);
//   },
// };
// setTimeout(user.logMessage, 1000); // it will return undefined because in setTimeout function this keyword refers to the global object which does not have name property so it will return undefined
// interviewr asked to fixed above and that is a solution of that
// const user = {
//   name: "Sohel Abbasi",
//   logMessage() {
//     console.log(this.name);
//   },
// };
// setTimeout(function () {
//   user.logMessage();
// }, 1000);
// it will return Sohel Abbasi because we are calling the logMessage method of user object so this keyword will refer to user object

// Q 10
// const user = {
//   name: "Sohel Abbasi",
//   greet() {
//     return `Hello, ${this.name}!`;
//   },
//   farewell: () => {
//     return `Goodbye, ${this.name}!`;
//   },
// };
// console.log(user.greet()); // it will return Hello, Sohel Abbasi! because in method this keyword refers to the object that is calling the method which is user object in this case
// console.log(user.farewell()); // it will return Goodbye, undefined! because in arrow function

// Q12- create a object calculator with three methods read, sum, multiply
// let calculator = {
//   read() {
//     this.a = +prompt("a = ", 0);
//     this.b = +prompt("b = ", 0);
//   },
//   sum() {
//     this.a + this.b;
//   },
//   multiply() {
//     this.a * this.b;
//   },
// };
// calculator.read(2, 3);
// console.log(calculator.sum());
// console.log(calculator.multiply());

// Q13 -
var length = 4;
function callback() {
  console.log(this.length);
}
const object = {
  length: 5,
  method(fn) {
    fn();
  },
};
object.method(callback);
