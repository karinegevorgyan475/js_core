const animal = {
  eats: true,
  sound() { return "..."; },
};
const dog = Object.create(animal);
dog.sound = function () { return "Woof"; };
 
console.log(dog.eats, dog.sound(), animal.sound());
console.log(Object.keys(dog), "eats" in dog, Object.hasOwn(dog, "eats"));
//1 - dog.eats --true, qani vor dog-y jarangel eat()-y animalic 
//2 - dog.sound() -- "Woof", qani vor implementvac e dog - um
//3 - animal.sound() -- "..." , ayspes e implementvac animal - um
//4 - Object.keys(dog) -- sound , dog-um  miak property-n e mnacacy animalum en 
//5 - "eats" in dog  -- true, true - vorovhetev ir prototype-um "eats"-y chgtneluc heto, dog - i proton kstugi animal - i prototype - um u kgtni "eats" - y   
//6 - object.hasOwn(dog,"eats") -- false , dog - y chuni ir sepakan "eats" - y

function Team(name) {
  this.name = name;
}
Team.prototype.members = [];

const a = new Team("A");
const b = new Team("B");
 
a.members.push("Ani");
console.log(b.members);
 
a.members = ["Aram"];
console.log(a.members, b.members);
//1 - "Aram"
//2 - "Ani","Aram"

//Task 3   What will be printed? Explain why.
function Cat(name) {
  this.name = name;
}
const tom = new Cat("Tom");
 
Cat.prototype.meow = function () {
  return this.name + " meows";
};
console.log(tom.meow());
 
Cat.prototype = {
  purr() { return "purr"; },
};
const kitty = new Cat("Kitty");
 
console.log(typeof tom.purr, typeof kitty.meow, kitty.purr());
console.log(tom instanceof Cat, kitty instanceof Cat);
//Tom meows
//typeof Tom.purr // function;
//typeof kitty.meow // function;
//Kitty meows


