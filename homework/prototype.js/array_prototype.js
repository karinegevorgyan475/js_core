class MyArray {
    constructor (array){
        this.array = array;
    }

    myForEach(callback){
        for(let i = 0; i < this.array.length;++i ){
            callback(this.array[i],i,this.array);
        }
    }

    myMap(callback){
        let res = [];
        for(let i = 0; i < this.array.length; ++i){
            res.push(callback(this.array[i],i,this.array));
        }
        return res;
        
    }
}

const arr = new MyArray([1,2,3,4,5,6]);
arr.myForEach((item,i) => console.log(item,i));

//myMap
const arr1 = new MyArray([1,2,3,4]);
console.log(arr1.myMap((x) => x * 2));



//Part 1. Array.prototype

class MyArr {
    constructor (array){
        this.array = array;
    }

   myFilter(callback){
        const res = [];
        for(let i = 0; i < this.array.length; ++i){
            if(callback(this.array[i],i,this.array))
            {
                res.push(this.array[i]);
            }
        }
        return res;
    }

    myFind(callback){
        for(let i = 0 ; i < this.array.length; ++i){
            if (callback(this.array[i],i,this.array)){
                return this.array[i];
            }
        }
    }

    myFindIndex(callback){
        for (let i = 0 ; i < this.array.length; ++i){
        if (callback(this.array[i],i,this.array)){
            return i;
            }
        }
   return -1;
    }

    myForSome (callback){
        for(let i = 0; i < this.array.length; ++i){
            if(callback(this.array[i],i,this.array)){
                return true;
            }
        }
        return false;
    }

    myIncludes(value){
        for(let i = 0; i < this.array.length; ++i){
           if(this.array[i] === value){
            return true;
           }
        }
        return false;
        
    }

    //Return the first index of value, starting the search at fromIndex. If fromIndex is not given, start at 0. If the value is not found, return -1.
    fromIndex(callback,index){
        if (index === undefined){
            index = 0;
        }
        for(let i = index; i < this.array.length; ++i){
            if(callback(this.array[i],i,this.array)){
                return i;
            }
        }
        return -1;
    }


    
    myAtIndex(n){
       let len = this.array.length;
        if (n >= 0){
            return this.array[n];
        }
        else if(n < 0){
            n = -n;
            return this.array[len-n];
        }
    }

    myPush(...items){
       
        for(let i = 0; i < items.length;++i){
             let len = this.array.length;
             this.array[len] = items[i];
        }
        return this.array.length;
    }

    mySlice (n,m){
        const res = [];
       for(let i = n; i < m;++i ){
        res.push(this.array[i]);
       }
       return res;
    }
       
}

const arr2 = new MyArr([1,3,7,4,6,8,90,10]);
const arr3 = new MyArr([1,-2,3,4,5,6,7,8]);
const arr4 = new MyArr([]);
console.log(arr2.myFilter((x) => x % 2));
console.log(arr2.myFind((x) => x === 10));
console.log("the index is",arr2.myFindIndex((x) => x % 2));
console.log(arr3.myForSome((x) => x < 0));
console.log(arr2.myForSome((x) => x < 0));
console.log(arr3.myIncludes(4));
console.log(arr3.myIncludes(87));
console.log(arr2.fromIndex((x) => x === 78 , 2));
console.log("the index of that element is",arr2.fromIndex((x) => x === 4));
console.log(arr2.myAtIndex(3));
console.log(arr2.myAtIndex(-3));
console.log(arr2.myAtIndex(0));
const emp = new MyArr([1,2]); 
console.log("this is the length",emp.myPush(1,2,3,4,5,6));
console.log("the length is", emp.myPush(1));
console.log(arr2.mySlice(1,5));
