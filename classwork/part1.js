//1 

function myForEach(arr,fn)
{
    for(let i = 0; i < arr.length; ++i)
        {
            fn(arr[i],i,arr);
        }
};

myForEach([1,2,3,4],(item,i) => 
{
    console.log(item,i);
})
myForEach([-1,-2,-3],(item,i) => 
{
    console.log(item,i);
})
myForEach(["hello","bye","name"],(item,i) => 
{
    console.log(item,i);
})



//2
/*
function myMap (arr,fn) 
{
    const res = [];
    for(let i = 0; i < arr.length ; ++i){
        
        res.push(fn(arr[i],i,arr));
    }
    return res;
}

console.log(myMap([1,2,3,4], (x) => x * 10));
console.log(myMap([1,1,1,1],(x) => x + 5));
*/

//3
/*
function myFilter(arr,fn)
{
    const res = [];
    for (let i = 0; i < arr.length; ++i)
        {
             if (fn(arr[i],i,arr)) 
                {
                    res.push((arr[i]));
                }
                
        }
        return res;
}
console.log(myFilter([2,4,3,6,5,7,9], (x) => x % 2));
console.log(myFilter(["apple", "kiwi", "banana"], (w) => w.length > 4));
console.log(myFilter([5,5,3], (w) => w > 4));
*/

//4
/*

function myFind (arr,fn)
{
    for(let i = 0; i < arr.length ;++i)
        {
            if (fn(arr[i],i,arr))
                {
                    return arr[i];
                    break;
                }
        }
}

console.log(myFind([2,3,4],(x) => x > 10));
console.log(myFind([1,2,14,5], (k) => k < 12));
console.log(myFind([1], (k) => k < 12));
*/

//5
/*
function myFindINdex(arr,fn)
{
    for (let i = 0; i < arr.length ; ++i)
        {
            if (fn(arr[i],i,arr))
                {
                    return i;
                }
            // ete hasel enq verjin elementin u chi hamapatasxanel miangamic return -1;
            else if (i === arr.length - 1)
            return -1;
        }
}
console.log(myFindINdex([12,14,16], (x) => x % 2 === 0));
console.log(myFindINdex([10,2,30,14], (x) => x > 10));
console.log(myFindINdex([1,3,5,8], (k) => k < 0));
*/


//6
/*
function mySome (arr,fn)
{
    for (let i = 0; i < arr.length; ++i )
        {
            if (fn(arr[i],i,arr))
                {
                    return true;
                    break;
                };
        }
        return false;
}

console.log(mySome([1,2,-1,4], (x) => x < 0 ));
console.log(mySome([23,-4,5], (x) =>  x % 2 ))
console.log(mySome([1,2,3,4] , (x) => x < 0));
*/
/*
function myEvery(arr,fn)
{
    const res = [];
    for (let i = 0; i < arr.length; ++i)
        {
            if ((fn(arr[i],i,arr)) == 0)
                {
                    return false;
                    break
                }
            else {
                return true;
            }
        }
}

console.log(myEvery([12,13,14], (x) => x > 11));
console.log(myEvery([12,13,14], (x) => x < 11));
console.log(myEvery([14,-1,-2,-5],(x) => x < 0));
// [] mySome - y kta true vorovhetev chka paymany xaxtox element
//[] myEvery - in kta false vorovhetev datark zangvacum chka ev voch mi tar 
// vory bavararum e paymanin dra hamar kta false 
*/

//7
function myReduce (arr,fn,initial){
    let accumlulator;
    if (arguments.length < 3 ){
        return "type error";
    }
    else if( arr.length === 0){
        return undefined;
    } 
    accumlulator = initial;
    for (let i = 0; i < arr.length ;++i){
        accumlulator = fn(accumlulator,arr[i],i,arr);
    }
    return accumlulator;
}
console.log(myReduce([1, 2, 3, 4], (acc, x) => acc + x, 0));                    // 10
console.log(myReduce(["a", "b", "c"], (acc, s) => acc + s.toUpperCase(), ""));  // "ABC"
console.log(myReduce([1, 2, 3, 4], (acc, x) => acc + x));                       //type error
console.log(myReduce([], (acc, x) => acc + x,0));                                 // undefined  
