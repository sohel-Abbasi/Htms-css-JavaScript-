// console.log("Mahesh dalle");
// alert("Mahesh dalle");
// console.warn("this is warning");
// console.error("this is error");
// console.log("mahesh dalle",5+6,"mahesh dalle");
//---------------------------------------------------------------------
// numbers
// var age = 22;
// strings
// var name = "mahesh dalle";
// // // objects:
// var marks = {
//     shubham: 23, kallu:56, pappu: 78
// };

// var objects = {
//            vijay: 23,
//            lallu : 21,
//            pappu: 12,
//             yadav : () => {
//                console.log(6);
//            }
// };
// console.log("Objects : ",objects)
// console.log("age : ",age,"name : ",name,"marks : ",marks);

// var x = BigInt("2132346669789708908796786643");
// console.log("x :",x);
// var x1= 2132346669789708908796786643343536465;
// console.log("x1 :",x1);
// console.log(typeof x1);

// var x=30,y=45;
// console.log(x==y);  // flase
// console.log(x>=y);  // false
// console.log(x<y);   // true
// console.log(x<=y);  // true

// console.log(true && true);
// console.log(true && false);
// console.log(false && false);  //false

// console.log(!false);
// console.log(!true);

// function avg(a,b){
//     return (a+b)/2;
// }
// var c1 = avg(2,3);
// var c2 = avg(6,8);

// console.log(c1,c2);
//----------------------------------------------------------
// let age = 4;

// if (age>78){
//     console.log("you are not my father");
// }
// else if(age==46){
//     console.log("you are my father");
// }
// else {
//     console.log("you are not my father");
// }
//----------------------------------------------------------
// let n=5;
// c = 1;
// let String = "";
// for (let i=0;i<n;i++){
//     for (let j=0;j<i;j++){
//         String += c;
//         c++;
//     }
//     String+="\n";
// }
// console.log(String);
//--------------------------------------------------------
// let n = prompt("Enter");  // for user input
// let c = 1;
// let String = "";
// for (let i=0;i<n;i++){
//     for (let j=0;j<i;j++){
//         String += c;
//         c++;
//     }
//     String+="\n";
// }
// console.log(String);
//---------------------------------------------------------
// let n = 5;
// let String  = "";

// for (let i=0;i<=n;i++){
//     for (let j=0;j<=n;j++){
//         if (i==0 || i==n || j==0 || j==n){
//             String+="*";
//         }else{
//             String+=" ";
//         }
//     }
//     String+="\n";
// }
// console.log(String);
//--------------------------------------------------------
// program to find factorial of a given number
// let n = prompt("Enter your number : ");
// let fact = 1;
// for (let i=n;i>=1;i--){
//        fact*=i;
//     }
//     console.log(fact);
//------------------------------------------------
// // program showing the concept of palindrome
// let n = prompt("What do you want to");
// let n1 = n;
// let result = 0;
// while (n !== 0) {
//     let re = n % 10;
//     result = result * 10 + re;
//     n = Math.floor(n / 10);
// }

// console.log(result);
// if (result==n1){
//     console.log("palindrome")
// }else{
//     console.log("Not a palindrome");
// }
//---------------------------------------------------------
// // program showing the concept of a prime number
// let n  = 24;
// var  b = false;
// for (let i=2;i<=n/2;i++){

//     if (n%i==0){
//         b = true;
//         break;
//     }
// }
// if (b){
//     console.log("not a prime number");
// }
// else{
//     console.log("prime number");
// }
//-----------------------------------------------------------------
// // fibonacci series
// let n = 6;
// let n1 = 0,n2 = 1;
// let c;
// console.log(n1,n2);
// for (let i=0;i<=n-2;i++){
//       c = n1+n2;
//       console.log(c);
//       n1 = n2;
//       n2 = c;

// }
//----------------------------------------------------------
// let n = 17;

// switch (n) {
//     case 14:
//         console.log(n, "this is sohaib age");
//         break;

//     case 20:
//         console.log(n, "this is Asma age");
//         break;

//     case 17:
//         console.log(n, "this is swaleha age");
//         break;

//     case 22:
//         console.log(n, "this is sohail age");
//         break;

//     default:
//         break;
// }
//--------------------------------------------------------
// let arr1 = ["pappu","raju",34,78.9];
// console.log(arr);
// // normal for loop
// for (let i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }
// // for Each loop
// arr.forEach(function(element){
//     console.log(element);
// });

// arr1.forEach((e)=>{
//     console.log(e);
// })

// let myArr = ["fan","camera",34,null,true];
// console.log(myArr.length);
// console.log(myArr)
// myArr.pop(); // it remove last elemt from the array
// console.log(myArr);

// myArr.push("sohel");// it will add element in last in an array
// console.log(myArr);

// myArr.shift();// it will remove first element in an array
// console.log(myArr);

// myArr.unshift("harry");// it will add element at first in an array
// console.log(myArr);

// myArr.toString(); // it wil show output in a string
// console.log(myArr.toString());

// myArr.sort(); //to sort array
// console.log(myArr);

// myArr.reverse();
// console.log(myArr);
//-----------------------------------------------------
// // input array by user
// let n = 5;
// let arr = [];
// for (let i = 0; i < n; i++) {
//     arr[i] = prompt("Enter" , i);
// }

// console.log(arr);
//-------------------------------------------------------
// (0 , 1) pattern in javascript
// let n = prompt("Enter");
// let strings = "";
// for (let i = 0; i < n; i++) {
//     for (let j = 0; j < i;j++){
//            if ((i+j)%2==0){
//                strings+="0";
//            }else{
//             strings+="1";
//            }
//     }
//     strings+="\n";
// }
// console.log(strings);
//----------------------------------------------------------
// const n = prompt("Enter");
// let n1 = n;
// let re;
// let sum = 0;

// while (n1 != 0) {
//     re = n1 % 10;
//     sum += re * re * re;
//     n1 = parseInt(n1/10);

// }

// if (sum == n) {
//     console.log("number is Armstrong: " + n);
// }
// else {
//     console.log("number is not Armstrong: " + n);
// }
//---------------------------------------------------
// // Reverse star pattern
// let n = 5;
// let string =  "";
// for (let i=0;i<n;i++){
//     for (let j=1;j<=i;j++){
//            string+=" ";
//     }
//     for (let k=n;k>i;k--){
//         string+="*";
//     }
//     string+="\n";
// }

// console.log(string);
//---------------------------------------------------------------
// ------------------------ type conversion ----------------------
// let n = 5;
// console.log(typeof n);

// let n1 = String(n);
// console.log(typeof n1);

// let n2 = "56";
// console.log(typeof n2);

// let n3 = Number(n2);
// console.log(typeof n3);

// let n2 = "56";
// console.log(typeof n2);

// let n3 = Boolean(n2);
// console.log(n3);
// console.log(typeof n3);

// let str = "sohel";
// let str2 = "abbasi";
// let str3 = str.concat(str2);
// console.log(str3);

// let str4  = str2.toUpperCase();
// console.log(str4);
//---------------------------------------------------

// ------------------ the argument object --------------------------
// function add(){
//        if (arguments==null){
//         console.log("No arguments passed");
//        }
//        else {
//              let sum = 0,i;
//              for ( i=0; i<arguments.length; i++){
//                 sum+=arguments[i];
//              }
//              console.log(sum);

//        }
// }
// add(2,3,4);
//--------------------------------------------------------------------
// ----------------------- Annonymous function -----------------------

// let show  = function(){
//     let age  = 22;
//       console.log('hello ji sohel age is ',age);
// };
// show();
//-------------------------------------------------------
// setTimeout(show,3000);
// setTimeout(function(){
//         console.log("hello ji sohel age is ${age}");
//     },3000);
//-----------------------------------------------------------------------------

// ------------------- Immediately invoke function ------------------------------

// (function (){
//     console.log("hello ji sohel age is 22");
//     alert("hello");
// })();

// it used for instant callback
//--------------------------------------------------------------
// -------------------------- objects in array ---------------
// let person = {
//           firstName : "John",
//           secondName : "wiech",
//           // annonymous function in object
//           sayhello : function(){
//             console.log("sayhello");
//       }
// };
// console.log(person);
// // two ways to print objects
// console.log(person.firstName);
// console.log(person["firstName"]);
// // we can also add value in object
// person.age  = 22;
// console.log(person);
// // it can delete the object property
// delete person.firstName;
// console.log(person);
// // it can check property is exists in object or not and it returns true,false
// console.log("height" in person);
//---------------------------------------------------------------------
// -------------------- for in loop ---------------------------------

// for (let key in person){
//     console.log(key);

//     person.sayhello = function(){
//           console.log("sayhello");
//     }
//     person.sayhello();

//     function greet(){
//         console.log("sayhello");
//   }

//   person.sayhello = greet;
//   person.sayhello();
//-----------------------------------------------------------------
// ---------------------- Math methods(objects) ------------------
// console.log(Math.PI);
// console.log(Math.E);

// let x = 4.6;//5
// let x1 = 4.49;//4
// console.log(Math.round(x1));// 4
// console.log(Math.ceil(x1));// 5
// console.log(Math.floor(x1));// 4
// console.log(Math.trunc(x1));// 4 it's remove . value
// console.log(Math.pow(3,3));// 27 (3 base, 3 power)
// console.log(Math.sqrt(100));// 10
// console.log("min value : "+Math.min(100,4,1,1000));
// console.log("max value : "+Math.max(100,4,1,1000));
// console.log(Math.random()); // it's give random value between 0 - 1
// console.log(Math.random()*10); // it's give random value between 0 - 9
// console.log(Math.random()*100);// it's give random value between 0 - 99
//-----------------------------------------------------------------------
// ------------------------ Date Object ---------------------------------
// let x = new Date(); // it's give real time present time and date
// console.log(x);
// let x1 = new Date(2001,08,24,1,14,15,7);
// // console.log(x1);
// // console.log(x1.getTime()); // its stored time in milliseconds
// // console.log(x1.getFullYear());
// // console.log(x1.getMonth());
// // console.log(x1.getDate());
// // console.log(x1.getHours());
// // if we want to print after 50+ date
// let y = new Date();
// let x2 = y.setDate(x1.getDate() + 50);
// console.log(x2);
//----------------------------------------------------------------------
// Object creation by using 'new' keyword

// let person1 = {
//     name : 'Sohel Abbasi',
//     age : 22,
//     getName: function(){
//         return this.name.toUpperCase();
//     }
// };
// let person  = new Object();
// person.name = "Sohel";
// console.log(person.name);
// console.log(person1.getName());
//-----------------------------------------------------------------------
// -----------------  getter and setter methods  ------------------------
//-----------------------------------------------------------------------
// let person1 = {
//     name : 'Sohel Abbasi',
//     age : 22,
//     // getName: function(){
//     //     return this.name.toUpperCase();
//     // }
//     // getter method to get the name
//     // get getName(){
//     //     return this.name.toUpperCase();
//     // },
//     set setName(n){
//            this.name = n.toUpperCase();
//     }
// };
// person1.setName = "John";
// console.log(person1);
//-----------------------------------------------------------------------
//------------------- Object Constructor function -----------------------
//-----------------------------------------------------------------------
// previous method
// let student = {
//      firstName : "John",
//      lastName : "whick",
//      age : "16",
//      class:"6"
// };
// // function name is same as object name is called constructor
// function Student(firstName, lastName, age, cls){
//     this.firstName = firstName;
//     this.lastName = lastName;
//     this.age = age;
//     this.cls = cls;
// }
// // same Object name as function name

// let student1 = new Student("John", "whick", 18,9);
// let student2 = new Student("Mahesh", "dalle", 17,11);
// // ----------------Object prototype-------------------
// Student.prototype.Nationality = "Indian";
// console.log(student1);
// console.log(student2);
//----------------------------------------------------------------
//-------------------- Nested Object -----------------------------
//----------------------------------------------------------------

// let user = {
//           name : "Mahesh dalle",
//           age : 18,
//           personalInfo : {
//                 street : "kaji pura",
//                 city : "Ratlam",
//                 Address : {
//                     PersonalAddress : "02 new Kaji pura"
//                 }
//         }
// };
// console.log(user);
//----------------------------------------------------------------------

//------------------------- map , filter and reduce functions -----------------------
///====== map function ============
// const arr = [5, 1, 3, 2, 6];
// const arr1 = [5, 1, 3, 2, 6];
// function double(x) {
//     return x * 2;
// }
// function triple(x) {
//     return x * 3;
// }
// function binary(x) {
//     return x.toString(2);
// }
// const result  = arr.map(double);
// const result  = arr.map(triple);
// const result  = arr.map(binary);
//------- their are different variations to write a code -----------
// const result = arr.map((x)=> {
//     return x.toString(2);
// })
// const result = arr.map(function binary(x){
//              return x.toString(2);
// });
// const result1 = arr1.map((x)=>x*2);
// console.log(result);
// console.log(result1);
// function isEven(x){
//     return x%2===0;
// }
// const result = arr.map(isEven);
// const res = arr.filter(isEven);
// console.log(result);
// console.log(res);
//=========== + filter() function +======================
// function isEven(x) {
//     return x % 2 === 0;
// }
// const res = arr.filter(isEven);
// console.log(res);
// const result = arr1.filter((x) => x > 4);
// console.log(result);
// ================== + reduce() function + ================
// function findSum(arr) {
//     let max = arr[0];
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > max) {
//             arr[i] = max;
//         }
//     }
//     return max;
// }
// console.log(findSum(arr));

// const filt = arr.reduce(function (acc, curr) {
//     if (curr > acc) {
//         curr = acc;
//     }
//     return acc;
// }, arr[0]);
// console.log(filt);

// // --- Another example ----

// const users = [
//     { fisrName: 'Sohel', lastName: 'Abbasi', Age: 22 },
//     { fisrName: 'Elone', lastName: 'Musk', Age: 50 },
//     { fisrName: 'Donald', lastName: 'trump', Age: 78 },
//     { fisrName: 'Rahul', lastName: 'Gandhi', Age: 22 },
// ];

// const info = users.map(x => x.fisrName + " " + x.lastName);
// console.log(info);
// //{22:2,50:1,78:1}

// const info1 = users.reduce(function (acc, curr) {
//     if (acc[curr.Age]) {
//         acc[curr.Age] = ++acc[curr.Age];
//     }
//     else {
//         acc[curr.Age] = 1;
//     }
//     return acc;
// }, {});
// console.log(info1);

// const info2 = users.filter(x => x.Age > 30);
// console.log(info2);
// const info3 = users.filter(x => x.Age > 30).map(x => x.fisrName);
// console.log(info3);
//------------DOM Manuplation (Document Object Model) ----------------
//--------------------------------------------------------------------
// -------------------- select element by id -------------------------
// console.log("hello");
// window.console.log("Hello ji");
// //here the window is an object and console.log is a part of window object
// console.dir(window.document);
// it show all the property of document object model

// let h1 = document.getElementById("heading");
// for (let i=0;i<5;i++){
//     h1[i].innerHTML = "<p> hello </p>";

// }
// console.log(h1);

// let ans = document.querySelector("#intro");
// console.log(ans.inneText);
// console.log(ans.innerText = " hello");

// let ans =  document.getElementById("heading");
// console.log(ans.innerText ,  "from apna college");

// let id = document.getElementById("intro");
// console.log(id);

// let idname = id.getAttribute("id");
// console.log(idname);

/*------------------------------------------------------*/
/*------------------- Events in JS ---------------------*/
/*------------------------------------------------------*/

// let btn1 = document.querySelector("#btn1");
// btn1.onclick = ()=>{
//     console.log("btn1 clicked");
// }

// let btn2 = document.querySelector("#btn2");
// btn2.onmouseover = ()=>{
//     for (let i=0;i<5;i++){
//         console.log("btn2 clicked");
//     }
// }
/*------------------- Event Object -------------------*/
// let btn1 = document.querySelector("#btn1");
// btn1.onclick = (e) => {
//   console.log(e); // complete event object
//   console.log(e.target); // button element
//   console.log(e.type); // click
//   console.log(e.clientX, e.clientY); // values
// };

/*---------------------- Event Listners ----------------*/
// let btn1 = document.querySelector("#btn1");
// btn1.addEventListener("click",()=>{
//           console.log("btn1 clicked");
// });

/* --- to set light and dark mode on html page ---*/

// let dark = document.querySelector("#dark");
// dark.addEventListener("click",()=>{
//     document.querySelector("body").style.backgroundColor = "black";
//     document.querySelector("body").style.color = "white";
// });
// let white = document.querySelector("#light");
// white.addEventListener("click",()=>{
//     document.querySelector("body").style.backgroundColor = "white";
//     document.querySelector("body").style.color = "black";
// });

/*--------------------------------------------------------------*/
/*----- Async, Await, promises, Callback and callback hell -----*/
/*--------------------------------------------------------------*/

// console.log("one");
// console.log("two");
// console.log("three");

// setTimeout(()=>{
//     console.log("hello ji");
// },4000);

// console.log("four");
// console.log("five");

/*callbackes - passes function in a function as an argument is known as
callback function*/

// const hello = ()=>{
//     console.log("hello");
// }
// setTimeout(hello,3000);
// here we pass only function name without parantheses that is a callback

// function getData(dataId,getNextData){
//     setTimeout(()=>{
//         console.log(dataId);
//         if(getNextData){
//             getNextData();
//         }
//     },2000);
// }

// getData(1,()=>{
//    getData(2,()=>{
//     getData(3);
//    });
// });
/*---------- promises ------------*/

// let promise = new Promise((resolve, reject) =>{
//     console.log("hello");
//  resolve("hello");
//     reject("some error");
// });
//-----------------------------------------------------------
// function getData(dataId, getNextData) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(dataId);
//             resolve("success");
//             if (getNextData) {
//                 getNextData();
//             }
//         }, 5000);
//     });
// }
// let promise = getData(123);
// console.log(promise);
//---------------------------------------------------
// const getPromise = ()=>{
//     return new Promise((resolve, reject) =>{
//             console.log("hello");
//         //  resolve("hello");
//         reject("network error");

//         });
// };

// let promise = getPromise();
// promise.then((res)=>{
//       console.log("promise is fulfilled",res);
// });
// // when promise is rejected so that we use catch to print error
// promise.catch((err)=>{
//       console.log("promise is rejected",err);
// });
//------------ promise chainings -----------------------------

// function asyncFunc1() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data1");
//             resolve("success");
//         }, 4000);
//     });
// }
// function asyncFunc2() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log("data2");
//             resolve("success");
//         }, 4000);
//     });
// }
// console.log("Fetching data1...");
// let p1 = asyncFunc1();
// p1.then((res) => {
//     console.log(res);
//     console.log("Fetching data2...");
//     let p2 = asyncFunc2();
//     p2.then((res) => {
//         console.log(res);
//     });

// });
// console.log("Fetching data...");
// let p2 = asyncFunc2();
// p2.then((res)=>{
//     console.log(res);
// });

// console.log("Fetching data1...");
// asyncFunc1().then((res) => {
//     console.log("Fetching data2...");
//     asyncFunc2().then((res) => {});

// });
//----------- async and await ------------------------------

// async function getData(){
//     console.log("Getting data...");
// }
// function api() {
//      return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             console.log("Wheather data");
//             resolve(200);
//         },3000);
//      });
// }

// async function getWheatherData() {
//     await api();//1 call then wait
//     await api();//2 call then wait
//     await api();//3 call
// }

// function getData(dataId, getNextData) {
//         return new Promise((resolve, reject) => {
//             setTimeout(() => {
//                 console.log(dataId);
//                 resolve("success");
//                 if (getNextData) {
//                     getNextData();
//                 }
//         }, 3000);
//     });
// }

// async function getAllData(){
//     await getData(1);
//     await getData(2);
//     await getData(3);
// }
// console.log(getAllData());

// ------------------- Fetch API --------------------------------

// const URL = "https://cat-fact.herokuapp.com/facts";
// // let promise = fetch(URL);
// // console.log(promise);
// const btn = document.querySelector("#btn");
// const parafact = document.querySelector("#fact");
// const getFacts = async() =>{
//     console.log("Getting facts...");
//     let promise = await fetch(URL);
//     console.log(promise);
//     let data  = await promise.json();
//     console.log(data);
//     // console.log(data[0].text);
//     parafact.innerText = data[0].text;
// };
// btn.addEventListener('click',getFacts);

// --------------- Exception handling in js ------------
/* Exception handing is most powerful mechanism to handle runtime 
exception so that the normal flow of program can be maintained
exception handling is used to handle runtime exception and errors*/
// try{
//     console.log(age);
// }
// catch(e){
//     console.log(e.name);
//     console.log(e.messaage);
// }

// const a = 2 * 4;
// console.log(a);
/* throw is keyword with the help of throw keyword we can throw
multiple exception*/
// try {
//     const ans = prompt("Are you a robot?");
//     if (ans === 'Y') {
//         // throw {
//         //     name: 'Robot'
//         // };
//         throw new Error('Robot is found')
//     }

// } catch (error) {
//     console.log(error);
// }
// finally{
//     console.log("you are now finally block");
// }
/* finally is a block. finally is always execute whether an exception is raised or not 
it is declared after try catch block finally block is used close the resources like 
database connection etc..*/

/*try block is executed whether the error is not occured when error is occured
try block's excution is stopped and it jumped into catch block and it will return
some kind of exception messages and after that finally block is executed */

/*---------------- clousers and laxical scope----------------------*/

// function outer(){
//     var name = "sohel";
// }
// console.log(name);
// ----------- laxical scope --------------------
// function outer(){
//     let name = "sohel";

//     function inner(){
//         console.log("inner ",name);
//     }
//     inner();
// }
// outer();
// // console.log("outer",name);

// -------------------- clouser --------------------
// function makeFunc(){
//     const name = "clouser";
//     function displayName(){
//         console.log(name);
//     }
//     return displayName;
// }
// const myFunc = makeFunc();
// myFunc();
// ---------------------- Destructuring --------------------------------
// ... is a spread operator that is used to get all values from array and objects, it get values in the form of array
// var arr=[2,1,6,3,7];
// var [a,b,...rest] = arr;

// console.log(a,b,rest);  //= 2 1 [6,3,7]
// console.log(a,b,...rest);  // 2 1 6 3 7
// var [a, , ,...rest]  = arr;
// console.log(a,rest);  // 2 [3,7]
// console.log(a,...rest);  // 2 3 7

// var obj = {a:1,b:2,c:3,d:4,e:5};
// var {a,b,...rest}  = obj;
// console.log(a,b,rest);
// console.log(a,b,...rest); // this will not work for object
// var arr=[2,1,6,3,7];
// var obj1  = {...arr}; // convert array to object
// console.log(obj1);
// var obj = {a:1,b:2,c:3,d:4,e:5};
// var arr1 = [...obj];
// console.log(arr1);
//  var arr=[2,1,6,3,7];

//  function sum(v1,v2,v3){
//         return v1+v2+v3;
//  }
//  console.log(sum(...arr));

// asked question in react js and next js that is

// let obj2 = {
//      name : "harry",
//      company: "company xyz",
//      address: "XYZ"
// }
// console.log({...obj2, name:"pappu", address:"TechMahindra"}); // ovverride vale
// console.log({ name:"pappu", address:"TechMahindra",...obj2}); // not overridable
//----------------------------------------------------------------------------
// ------------------------- Async and Await Again --------------------------------
// Synchronous (sync) :- Sync matlab ek ke baad dusra hoga, jab tak ek command complete na ho , dusra shuru nhi hoga

// Asyncronous (Async) :- sabhi commands ko sath start krdo jiska response pahle aae use capture karlo

/* Asyncrounous (Async) code 
setTimeout
setInterval
promises
fetch
axios
XMLHttpRequest

This all are async functions and methods
*/

// var ans = new Promise((resolve, reject) => {
//   if (true) {
//     return resolve();
//   } else {
//     return reject();
//   }
// });

// ans
//   .then(() => {
//     console.log("Resolve ho gaya");
//   })
//   .catch(() => {
//     console.log("Reject ho gaya");
//   });
//---------------------------------------------------------
// var ans = new Promise((resolve, reject) => {
//   var n = Math.floor(Math.random() * 10);
//   if (n < 5) return resolve(n);
//   else return reject(n);
// });

// ans
//   .then((n) => {
//     console.log(n, "Ha bhai ye 5 se chhota hai -- resolve");
//   })
//   .catch((n) => {
//     console.log(n, "bhai ye 5 se bada hai -- rejected");
//   });
//------------------------------------------------------------
// ------------- promise chainning - -----------------------
// var ans = new Promise((resolve, reject) => {
//   return resolve("sab se pehle ghar aao");
// });

// var p2 = ans.then((data) => {
//   console.log(data);
//   return new Promise((resolve, reject) => {
//     return resolve("gate kholo or fir gate lagao");
//   });
// });

// var p3 = p2.then((data) => {
//   console.log(data);
//   return new Promise((resolve, reject) => {
//     return resolve("khana pakao phir khana khao");
//   });
// });

// p3.then((data) => {
//   console.log(data);
// });
// ----------------- Async Await -----------------------
// function abc() {
//   fetch(`http://randomuser.me/api/`).then((raw) => {
//     return raw.json();
//   }).then((data) => {
//      console.log(data);
//   });
// }      //------ iski jagah ham async and await use kar sakte here we replace one .then() function with one await

// async function abc() {
//   let raw = await fetch(`http://randomuser.me/api/`);
//   let ans = await raw.json();
//   console.log(ans);
// }

// concurrency => js mein sync and Async code ek saath process ho raha tha ye hai concurrency

// parallesm => focus jaada karta hai different processors and unke cores par kaam ko chalaaane par

// throttling => kisi code ko control karna number of executions

// move all zeros to left side
// let arr = [1, 0, 3, 4, 0, 0, 1, 2];

// let nonZero = arr.filter((value) => value !== 0);
// let Zeros = arr.filter((value) => value === 0);

// console.log([...nonZero, ...Zeros]);

// let nonZero = [];

// let zeros = [];
// for (let i = 0; i < arr.length; i++) {
//   if (arr[i] !== 0) {
//     nonZero.push(arr[i]);
//   } else {
//     zeros.push(arr[i]);
//   }
// }
// console.log([...nonZero, ...zeros]);

//  --------------- non Repeating element ---------------

// let arr = [2, 1, 2, 1, 4, 5, 5];
// let n = arr.length;
// function nonRepeating(arr, n) {
//   let visited = new Array(n).fill(false);

//   for (let i = 0; i < n; i++) {
//     if (visited[i]) continue;

//     let count = 1;
//     for (let j = i + 1; j < n; j++) {
//       if (arr[i] === arr[j]) {
//         visited[j] = true;
//         count++;
//       }
//     }
//     if (count === 1) {
//       return arr[i];
//     }
//   }
//   return null;
// }
// let result = nonRepeating(arr, n);
// console.log(result);

// while (true) {
//   console.log("Maksad pura hua");
// }
// -------- place even right side and odd in left sid in an array---
// let arr = [2, 1, 3, 5, 4, 6, 7];
// let n = arr.length;
// let even = [];
// let odd = [];
// even = arr.filter((x) => x % 2 == 0);
// odd = arr.filter((x) => x % 2 != 0);

// let result = [...odd, ...even];
// console.log(result);
// --- by using loop ----
// let arr = [2, 1, 3, 5, 4, 6, 7];
// let n = arr.length;
// let even = [];
// let odd = [];

// for (let i = 0; i < n; i++) {
//   if (arr[i] % 2 == 0) {
//     even.push(arr[i]);
//   } else {
//     odd.push(arr[i]);
//   }
// }

// let result = [...odd, ...even];
// console.log(result);
//------------------ program that was asked in taqpeers -----------------
// questions -- 6! = 720 so return the non zero numbers
// example - 6! = 720 so that non zero number is  7 and 2  that is 2 numbers are non zero

// let n = 6;
// function factorial(n){
//    let factorial  = 1;
//       for (let i=1;i<=n;i++){
//           factorial*=i;
//       }
//       return factorial;
// }

// let sum = factorial(n);
// console.log("factorial is : ",sum);

// let count = 0;
// let num = sum;

// while(num>0){
//   let re = num%10;
//   if (re!=0){
//     count++;
//   }
//   num = Math.floor(num/10);
// }

// console.log("non zero numbers in a factorial : ",count);

//  Question - WAP to find positive integers between given two positive integers as input, where the sum of the digits equals 10 and that contain the digit 2 as one of the digits,
// example - input 20 30 output - 28

// function findNumbers(start,end){
//       const result = [];

//       for (let i=start;i<=end;i++){
//         if (sumOfDigits(i)===10 && digitContain(i,2)){
//           result.push(i);
//         }
//       }
//       return result;
// }

// function sumOfDigits(numbers){
//       return numbers.toString().split('').reduce((sum,digit)=>sum + parseInt(digit),0);
// }

// function digitContain(numbers,digit){
//   return numbers.toString().includes(digit.toString())
// }

// const start = 20,end = 30;

// const result  = findNumbers(start,end);
// console.log(result);

//---------------------------- call, apply and bind ------------------------
// when we want to attach an object with function in that case call apply and bind are used

// let student = {
//   firstName: "Sohail",
//   lastName: "Abbasi",
//   age: 23,
//   getEmail: function () {
//     return `${this.firstName}.${this.lastName}@test.com`;
//   },
// };
// console.log(student.getEmail());

// let teacher = {
//   firstName: "Rekha",
//   lastName: "sharma",
//   age: 23,
//   getEmail: function () {
//     return `${this.firstName}.${this.lastName}@test.com`;
//   },
// };
// console.log(teacher.getEmail());

// here in both objects we want email but in both objects we declare getEmail function we can make this function only single time and we take both object values.

// function getEmail(firstName, lastName) {
//   return `${firstName}.${lastName}@test.com`;
// }

// let student = {
//   firstName: "Sohail",
//   lastName: "Abbasi",
//   age: 23,
//   getEmail: getEmail(this.firstName, this.lastName),
// };
// console.log(student.getEmail); // undefined.undefined@test.com

// let student = {
//   firstName: "Sohail",
//   lastName: "Abbasi",
//   age: 23,
//   getEmail: function () {
//     return `${this.firstName}.${this.lastName}@test.com`;
//   },
// };

// let teacher = {

//   firstName: "Rekha",
//   lastName: "sharma",
//   age: 23,
// };

// console.log(student.getEmail.call(teacher));
// here with the help of call method getEmail function is attached with teacher object so it will print teacher's firstName and lastName
// let teacher = {
//   firstName: "Rekha",
//   lastName: "sharma",
//   age: 23,
// };

// let student = {
//   firstName: "Sohail",
//   lastName: "Abbasi",
//   age: 28,
// };

// function getEmail() {
//   return `${this.firstName}.${this.lastName}@test.com`;
// }
// console.log(getEmail.call(teacher));
// console.log(getEmail.call(student));

// function chooseSubject(sub1, sub2) {
//   return [sub1, sub2];
// }
// console.log(chooseSubject.apply(teacher, ["Hindi", "English"]));

// ------------------------ Generator Function ----------------------------------
// A generator function in a javascript is a special type of function that allows you to pause and resume execution, enabling the creation of iterators in an elegant way. Generator functions are defined using the function* syntax instead of returning a single value. They yield multiple values over time using the yield keyword

// When you call a generator function, it does not execute immediately. Instead, its returns a generator object, which confirms to the iterator protocol.
//  Use the next() method on the generator object to execute the function up to the next yield. Each call to next method, return an object with two properties.
//  -- Value : the yield value
//  -- done : a boolean indicating whether the generator has completed.

// function* numberGenerator() {
//   yield 1;
//   yield 2;
//   yield 3;
// }

// const iterator = numberGenerator();

// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
// console.log(iterator.next());
