class Rectangle {
   
    constructor(private width : number,private height : number ){};

    get Height ():number{
        return this.height;
    }

    get Width():number {
        return this.width;
    }


    set Width( width : number){
        if (width<= 0 ){
            throw new RangeError("Size must be a positive number!");
        }
        this.width = width;
    }

    set Height(height:number){
        if (height <= 0){
            throw new RangeError("Size must be a positive number");
        }
        this.height = height;
    }

    get_Area():number{
        return this.height * this.width;
    }
}
const rectangle = new Rectangle(10,20);
console.log(rectangle.get_Area());
