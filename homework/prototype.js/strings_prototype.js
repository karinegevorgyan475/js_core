class MyNumber{
    constructor(number){
        this.number = number;
    }

    isEven(){
       let count = 0 ;
       
        if (this.number % 2 === 0){
            return "is even"; 
        }
        else {
            return "is odd";
        }
       
    }
}

const num = new MyNumber(5);
console.log(num.isEven())
