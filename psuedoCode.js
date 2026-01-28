//  Q1 -
// let a = [];
// let b = [];

// console.log(a == b); // false
// console.log(a === b); // false
// because internally there memory are compare, and memory is not same so in that case both are false

// Q2-

// let a = []; //#awe2e2 memory location
// let b = a; //#awe2e2
// console.log(a == b); // true
// console.log(a === b); // true

// in this case both are true because of we assigned a into b which means a's memory location is assigned to b so both are same

// Q3-

// let a = [20];
// let b = [20];
// console.log(a[0] == b[0]); // true
// console.log(a[0] === b[0]); // true

// in a and b value are stored 20 in both arrays the value is sane when we compare them it will return true

// Q4-
// let z = [1, 2, 3, 4];
// let a = { name: "anil" };
// console.log(...z);  // 1,2,3,4
//  in this code we destructure the value of z so it can be print all value of z it will break the array so it will return normal 1,2,3,4

// Q5-
// console.log(typeof NaN); // number
// NaN is a special type of number so that type of NaN is always number

// Q6 -
// let data = 10 - -10;
// console.log(data); // - -  = + wich means answer is 20

// Q7 -
// const set = new Set([1, 1, 2, 3, 4]);
// console.log(set); // output- {1,2,3,4}
// because set removes duplicate elements, before of set, new keyword can make all elements into object

// Q8 -
// let data = { name: "foo" };
// console.log(delete data.name); // output - true
//  it will return true and false when it delete some kind of values in this case it delete data's name property , property is deleted successfully so it return for success true

// Q9-
// let data = { name: "foo" };
// console.log(delete data); // false
// with the help of delete operator we only delete the properties
// and we cannot delete the value of data so data value is not deleted so it will return false

// Q10 -
// const data = ["Peter", "anil", "harry"];
// // const [y] = data;
// // console.log(y); // Peter
// const [y, z] = data;
// console.log(y, z); // peter anil
// it will take only the first value from array and assign it to y so that the value is peter

// Q11 -
// const data = { name: "Anil", age: "29", skill: "javascript" };
// //console.log(name); // how to get name property without . operator
// const { name } = data;
// console.log(name);
// here we can get a object value without . operator using object destructuring

// Q12-
// let data = { name: "Anil", age: "20", skills: "javascript" };
// let info = { city: "noida", mail: "anila@gmail.com" };
// // merge two objects
// // console.log(data);
// console.log({ ...data, ...info });
// here we can merge two objects with the help of spread operator

// Q 13-
// let data = { name: "anil", age: "20", skill: "java" };
// let info = { city: "noida" };

// console.log({ data, ...info });
// here complete data object is returned and in info only destructured value that is city: " " is returned

// Q 14-
// let data = { name: "anil", age: 29, skill: "javascript" };
// let info = { city: "Noida", skill: "java" };
// data = { ...data, ...info };
// console.log(data);

// in this code we merge two object and both objects have one same property that is skill so it will be return serialvise first property with second value
//  which mean first skill: "javascript" and second skill : "java" so sequence vise first skill: second value"java"

// Q 15-
// const name = "Anil";
// console.log(name());
// it will be return error that is name is not a function

// Q 16 -
// const result = false || {} || null;
// console.log(result);   //{}

// or operator always return first true value false is not a true value after {} is true value so it not going to  after value and simply return {}

// Q 17 -
// const result = null || false || "";
// console.log(result); // output - nothing is print blank space(that is empty string)

//  all this three values is not true but in case it doesn't find any true value so it return last value that is empty string (note: empty string is not a true value)

// // Q-18
// const result = [] || 0 || true;
// console.log(result); // output - []

// Q-19
// console.log(Promise.resolve(5));
// it will return fullfilled promise with passed promise values

// Q-20
//console.log("❣️" === "❣️"); //true
// behind the scene this emojis have a unique uni code and the both uni code is same so it will return true;

// Q-21
// JSON.parse();
/* 
    what this method will do
    1. parses JSON to a JavaScript value   ✓✓
    2. parses a JavaScript object to JSON
    3. Parses any JavaScript value to a JSON
    4. Parses JSON to a javascript object only
   
   */

// Q-22
// let name = "sidhu";

// function getName() {
//   console.log(name);
//   let name = "anil";
// }
// getName();

// it will give you error, that is Cannot access 'name' before initialization at getName method and if you put var keyword it will give you undefined

// Q - 23 : perform shallow copy
// const original = {
//   name: "Sohail",
//   age: 23,
//   address: { area: "new Kaji pura", vard: 27 },
// };

// const shallowcopy = { ...original };

// console.log(shallowcopy);

// shallowcopy.address.area = "sheraniputra";
// console.log(shallowcopy);

// Q - 24 

