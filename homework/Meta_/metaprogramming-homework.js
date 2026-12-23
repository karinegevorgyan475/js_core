// //Task 1
// class Range {
//     constructor (from,to){
//         this.from = from;
//         this.to = to;
//     }

//     [Symbol.iterator] (){
//     let current = this.from ;
//         return {
//             next : ()=> {
//                 if (current <= this.to){
//                     return {
//                         value :++current,
//                         done: false,
//                     }
//                 }

//                 return  {
//                     value: undefined,
//                     done: true,
//                 }
//             }
//         }
//     }
// }

// const r = new Range(1, 5);
// console.log([...r]);           // [ 1, 2, 3, 4, 5 ]
// for (const n of new Range(3, 4)) console.log(n); // 3, then 4
// console.log([...new Range(5, 1)]); // []

// //Task 2
// function countdown(n) {
//   let current = n;
//   return {
//     next: () => {
//       if (current >= 1) {
//         return {
//           value: current--,
//           done: false,
//         };
//       }
//       return {
//         value: undefined,
//         done: true,
//       };
//     },

//     [Symbol.iterator]() {
//       return this;
//     },
//   };
// }
// const it = countdown(3);
// console.log(it.next()); // { value: 3, done: false }
// console.log([...it]); // [ 2, 1 ]
// console.log(it.next()); // { value: undefined, done: true }

// //Task 3
// function* gen() {
//   yield 1;
//   yield 2;
//   return 3;
// }
// const g = gen();
// console.log(g.next());// {value : 1, done :false}
// console.log(g.next());// {value : 2, done: false}
// console.log(g.next());// {value : 3 , done:true}
// console.log(g.next());// {value : undefined , done: true}
// console.log([...gen()]); // [1,2] //yield will take  in [ ] only values whos done is false

// //Task 5
// const user = { name: "Ani" };
// Object.defineProperty(user, "id", {
//   value: 7,
//   writable: false,
//   enumerable: false,
// });
// user.id = 99; //will be ignored in non "strict mode" and will throw TypeError in "strict mode"
// console.log(user.id); //7
// console.log(Object.keys(user), JSON.stringify(user)); // ["name"] - because "id"'s enumerable is false during iteration it won't be showed
// //JSON -{"name":"Ani"} - the same "id"'s enumerable is false it won't be shown
// console.log(Object.getOwnPropertyDescriptor(user, "id")); // {value:7
// //                                                             writable: false,
// //                                                             enumerable: fasle,
// //                                                             configurable: false,
// //(because Object.defineProperty - by default gives false values to descriptors if we don't define them)
// //                                                                  }

// //Task 6
// const a = Object.preventExtensions({ x: 1 }); // new properties can not be added [[Extensible]]: false
// const b = Object.seal({ x: 1 }); //configurable - false + preventExtensions: we can't delete or change already existing properties or add new ones
// const c = Object.freeze({ x: 1 }); // configurable : false + writable:false + preventExtensions
// for (const obj of [a, b, c]) {
//   obj.y = 2; // add
//   obj.x = 5; // change
//   delete obj.x; // delete
// }

// //obj.y = 2 , in a will be ignored in non strict mode: In strict mode will throw Type Error
// //obj.y = 2, in b y:2  will be added
// //obj.y = 2, will be ignored in non strict mode - configurable is false , in strict mode will throw type error

// //obj.x = 2, in a x = 5; writable is true
// //obj.x = 5, in b conf is false , we can't change x (will be ignored or will throw type error)
// //obj.x = 5, in c we can't change x (will be ignored or will throw type error)

// //delete obj.x, in a x will be deleted
// //delete obj.x , in b conf is false we can't delete property x (will be ignored or will throw type error)
// // delete obj.x , in c (will be ignored or will throw type error)
// console.log(a, b, c);
// //a {}
// //b {x : 5 }
// //c {x:1}
// console.log(Object.isExtensible(a), Object.isSealed(b), Object.isFrozen(c));
// //false , true, true - the descriptors will be checked , due to that will be decided

// //Task 7
// class Money {
//     constructor(amount, currency){
//         this.amount = amount,
//         this.currency = currency
//     }

//     [Symbol.toPrimitive] (hint){ //if hint is "string" it will work like this
//         if(hint === "string"){
//             return `${this.amount}${this.currency}`
//         }
//         return this.amount;
//     }
// }
// const price = new Money(1500, "AMD");
// console.log(`${price}`);     // 1500 AMD
// console.log(price + 500);    // 2000
// console.log(price * 2);      // 3000
// console.log(price > 1000);   // true
// console.log(String(price));  // 1500 AMD

// //Task 9
// function withDefault(obj, defaultValue) {
//   return new Proxy(obj, {
//     get(target, value) {
//       if (value in target) {
//         return Reflect.get(target, value);
//       }
//       return defaultValue;
//     },
//   });
// }
// const settings = withDefault({ theme: "dark" }, "not set");
// console.log(settings.theme); // dark
// console.log(settings.language); // not set
// settings.language = "hy";
// console.log(settings.language); // hy

// //Task 10   Write the code
// function validated(obj) {
//   return new Proxy(obj, {
//     set(target, key, value) {
//       if (key === "age") {
//         if (!Number.isInteger(value) || value > 150 || value < 0) {
//           throw new Error("Invalid age");
//         }
//         return Reflect.set(target, key, value);
//       }
//     },
//   });
// }

// const user = validated({ name: "Ani", age: 20 });
// user.age = 21;
// console.log(user.age); // 21
// try {
//   user.age = "old";
// } catch (e) {
//   console.log(e.name, e.message); // TypeError Invalid age
// }
// console.log(user.age); // 21
// user.city = "Yerevan";
// console.log(user.city); // Yerevan
