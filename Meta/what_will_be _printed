//Task 1   
const user = {
  name: "Ani",
  "full name": "Ani Petrosyan",
  1: "one",
};
const key = "name";
 
console.log(user.key, user[key]); // undefined(because it will look for "key" - key and won't find it)//
// "Ani": user[key] = name, - name key has value "Ani";
console.log(user["full name"]); //"Ani Petrosyan" - will find the key "full name" and the value of it is "Ani Petrosyan"
console.log(user[1], user["1"]); //"one": key 1 has value "one",
//again "one" because ["1"] and [1] here are the same because as key 1 will be converted to string


//Task 2   
const scores = {};
const ani = { id: 1 };
const aram = { id: 2 };
 
scores[ani] = "first"; //scores[ani] = [[object object]]
scores[aram] = "second"; // [[object object]] = "second"
 
console.log(scores[ani]); //"second" 
console.log(Object.keys(scores)); //[[object object]]

//Task 3   What will be printed? Explain why.
const obj = {
  b: 1,
  2: "two",
  a: 2,
  1: "one",
  [Symbol("s")]: 3,
};
 
console.log(Object.keys(obj)); //at first keys and numbers than string keys : [1,2,b,a]; 
console.log(JSON.stringify(obj)); //["b": "1","2": "two", "a" : "2","1":"one"]


//Task 4 
const user1 = {
  profile: { city: "Yerevan" },
  getAge() { return 20; },
};
 
console.log(user1.profile?.city, user.address?.city); // Yerevan;  undefined - because user object doesn't have address key
console.log(user1.address?.city ?? "unknown"); //"unknown" - because there is no address in user and it will return  
//undefined and nullish operator will return "unknown"
console.log(user1.getAge?.(), user1.getName?.()); // 20, (but if there won't be getAge() it would return undefined); 
//user1.getName() - will return undefined
console.log(user1.address.city); // Typpe error , because it will return undefined in first part and it can't
//  find properties in undefined

//Task 5   What will be printed? Explain why.
const temp = {
  celsius: 25,
  get fahrenheit() {
    return this.celsius * 9 / 5 + 32;
  },
  set fahrenheit(value) {
    this.celsius = (value - 32) * 5 / 9;
  },
};

console.log(temp.fahrenheit); // 25 * 9 /5 + 32  = 77;
temp.fahrenheit = 212;
console.log(temp.celsius, temp.fahrenheit); // 100 -because every time we call
//  farenheit function celsius changes, 212;
console.log(Object.keys(temp)); // ["celsius","farenheit"];- because farenheit 
// was declared with getter setter:




//Task 6   What will be printed? Explain why.
const obj3 = { a: undefined, b: 2 };
 
console.log(obj3.a === obj3.c); //true obj.c === undefined => true
console.log("a" in obj3, "c" in obj3); //true, false
 
delete obj3.b;
console.log(obj3, delete obj3.zzz, Object.keys(obj3).length); // a:undefined -becasue b is deleted
// true - because the value delet function return is boolean and if hasn't happened anythyng
// not letting delete function to delete value than it will return true
// 1 - there is one key in obj3


//Task 7   What will be printed? Explain why.
const secret = Symbol("secret");
const obj4 = { visible: 1, [secret]: 42 };
 
console.log(Object.keys(obj4), JSON.stringify(obj4)); // ["visible"] , {visible: 1} -symbol is not showed in JSON  
console.log(obj4[secret]); //42
console.log(Reflect.ownKeys(obj4)); // will show all keys with their values  
//Reflect shows all type of keys symbol and string


//Task 8   What will be printed? Explain why.
let calls = 0;
const obj5 = {
  get now() {
    calls++;
    return "value";
  },
};
 
obj5.now = "changed";  //now() function doesn't have setter
console.log(obj5.now); //"value" 
 
const copy = { ...obj5 }; // 
console.log(calls); //2 every time now is called calls is incremented by one;
console.log(Object.getOwnPropertyDescriptor(copy, "now")); //// {
//   value: 'value',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }
//spread - operator takes getter returned value not the getter itself 

