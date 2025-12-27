// amaliyot

// 1-masala
// Array.prototype.myPush = function(...item) {
//     for (let i = 0; i < item.length; i++) {
//         this[this.length] = item[i];
//     }
//     return this.length;
// }
// let arr = [1, 2];
// arr.myPush(3,4)
// console.log(arr);

// 2-masala
// Array.prototype.mySum = function() {
//     let sum = 0;
//     for (let i = 0; i < this.length; i++) {
//         if (typeof this[i] === "number") {
//             sum += this[i];
//         }
//     }
//     return sum;
// }
// let arr=[1,2,3,4,5,6,7,"salom"]
// console.log(arr.mySum());




////////////////////homework////////////////////////


// 1-masala
// Array.prototype.NotInArray = function(num){
// for (let i = 0; i < this.length; i++) {
//     if(this[i]!==(num)){
//      return true
//     }else{
//         return false
//     }
// }
// }
// let arr=[1,2,3,4,5,6,7]
// console.log(arr.NotInArray(10));
// Arrayda kiritilgan son bo'lmasa true chiqadi aks holda false ///////////

// 2-masala
// String.prototype.stringteskarigaogirish = function(){
// let result=""
// for (let i = this.length-1; i >=0; i--) {
//     result+=this[i]
// }
// return result
// }
// let str="salom"
// console.log(str.stringteskarigaogirish());

// 3-masala
// function MyClass(name) {
//     this.name = name;
// }
// MyClass.prototype.sayHello = function() {
//     return `Hello, ${this.name}`;
// }
// let obj = new MyClass("Inomjon");
// console.log(obj.sayHello()); 

// 4-masala
// function MyClass(name) {
//     this.name = name;
// }
// MyClass.prototype.sayHello = function() {
//     return `Hello, ${this.name}`;
// }
// let obj1 = new MyClass("Ali");
// let obj2 = new MyClass("Vali");
// let obj3 = new MyClass("Guli");
// console.log(obj1.sayHello()); 
// console.log(obj2.sayHello()); 
// console.log(obj3.sayHello()); 

// 5-masala
// Array.prototype.myConcat = function(...arrs) {
//     let result = [];
//     for (let i = 0; i < this.length; i++) {
//         result[result.length] = this[i];
//     }
//     for (let arr of arrs) {
//         if (Array.isArray(arr)) { 
//             for (let i = 0; i < arr.length; i++) {
//                 result[result.length] = arr[i];
//             }
//         }
//     }
//     return result;
// }
// let a = [1,2], b = [3,4];
// console.log(a.myConcat(b)); 

// 6-masala
// Object.prototype.Keys = function() {
//     return Object.keys(this);
// }
// let obj = {a:1, b:2, c:3};
// console.log(obj.Keys()); 

// 7-masala
// Object.prototype.sayHello = function() {
//     return "Salom!";
// }
// let obj = {a:1, b:2};
// console.log(obj.sayHello());
// delete Object.prototype.sayHello;
// console.log(obj.sayHello); 

// 8-masala
// String.prototype.capitalizeWords = function() {
//     let words = this.split(' ')
//     let result = []
//     for (let word of words) { 
//         let newWord = ''
//         for (let i = 0; i < word.length; i++) {
//             if (i === 0) {
//                 newWord += word[i].toUpperCase()
//             } else {
//                 newWord += word[i]
//             }
//         }
//         result.push(newWord)
//     }
//     return result.join(' ')
// }
// let str = "hello world from js"
// console.log(str.capitalizeWords()); 

// 9-masala
// Array.prototype.MyMax = function(){
// let max=0
// for (let i = 0; i < this.length; i++) {
//     if(this[i]>max){
//      max=this[i]
//     }
// }
// return max
// }
// let arr=[1,2,3,10,5,6,7]
// console.log(arr.MyMax());

// 10-masala
// Object.prototype.sumValues = function() {
//     let sum = 0
//     for (let key in this) {
//         if (typeof this[key] === 'number') { 
//             sum += this[key]
//         }
//     }
//     return sum
// }
// let obj = {a:10, b:20, c:5}
// console.log(obj.sumValues()); 
