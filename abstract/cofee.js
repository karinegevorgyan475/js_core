class Drink {
    constructor(name) {
        if (new.target === Drink) {
            throw new Error("Drink is an abstract class");
        }
        this.name = name;
    }



    getPrice() {
        throw new Error("must be implemented");
    }
    getIngredients(){
        throw new Error("must be implemented");
    }

    described(){
        console.log(`${this.name} is ${this.getPrice()} AMD`);
    }


}

class Espresso extends Drink {
    constructor() {
        super("Espresso");
    }

    getPrice() {
        return 800;
    }

    getIngredients() {
        return {
            water: 50,
            coffee: 18,
            milk: 0
        };
    }

     described(){
        return`${this.name} is ${this.getPrice()} AMD`;
    }
}


class Americano extends Drink {
    constructor (){
        super("Americano");
    }

    getPrice(){
        return 1000;
    }

    getIngredients(){
        return {
            water: 200,
            cofee: 18,
            milk: 0
        };
    }

     described(){
        return`${this.name} is ${this.getPrice()} AMD`;
    }
}

class Latte extends Drink{
    constructor(){
        super ("Latte");
    }

    getPrice(){
        return 1200;
    }

    getIngredients(){
        return {
            water: 50,
            coffee: 18,
            milk: 150
        }
    }

     described(){
      return`${this.name} is ${this.getPrice()} AMD`;
    }
}

class coffeeMachine {
    #water
    #coffee
    #milk
    #earnings
    constructor (water,coffee,milk){
        this.#water = water,
        this.#coffee = coffee
        this.#milk = milk,
        this.#earnings = 0;
    }  
  
    canMake(drink){
        if (!(drink instanceof Drink)){
            throw new Error("Error");
        }
       let x = drink.getIngredients();
        
        if(!( this.#water >= x.water && this.#coffee >= x.coffee && this.milk >= x.milk)){
             return false;
        } 

            return true;
        
    }

    makeDrink(drink) {
        if (!(this.canMake(drink))) {
            return null;
        }

        const ingredients = drink.getIngredients();

        this.#water -= ingredients.water;
        this.#coffee -= ingredients.coffee;
        this.#milk -= ingredients.milk;

        this.#earnings += drink.getPrice();
        return `Here is your ${drink.name}`;
}

refill( water,coffee,milk){
    
    if (!Number.isFinite(water) || water <= 0 || !Number.isFinite(coffee) ||coffee <= 0  || !Number.isFinite(mlik) || milk <= 0){
        return false;
    }
    

    this.#water += water;
    this.#coffee += coffee;
    this.#milk += milk;
    return true;
}
}

//let Drink_1 = new Drink("Drink");

//Create an Espresso, a Latte and an Americano and describe them.
let coffee_1 = new Espresso("Espresso_1");
let coffee_2 = new Americano("Americano_2");
let coffee_3 = new Latte("Latte_1");
console.log(coffee_1.described());
console.log(coffee_2.described());
console.log(coffee_3.described());
console.log(coffee_1 instanceof Drink);
// Create a class Cocoa that extends Drink but does not implement the two methods. Describe a Cocoa. Ask for its ingredients.
class Cocoa extends Drink{
    constructor(name){
    super();
    }

}
let Coc_oa = new Cocoa ("Cocoa");
//console.log(Coc_oa.described());
//console.log(Coc_oa.getIngredients());

//Create a machine with water 500, coffee 100, milk 200. Show the supplies.
let Machine = new coffeeMachine(100,500,200);
console.log(Machine);







