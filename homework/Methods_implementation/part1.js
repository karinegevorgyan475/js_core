//1 

// function myForEach(arr,fn)
// {
//     for(let i = 0; i < arr.length; ++i)
//         {
//             fn(arr[i],i,arr);
//         }
// }

// myForEach([1,2,3,4],(item,i) => 
// {
//     console.log(item,i);
// })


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
                    break;
                }
            // ete hasel enq verjin elementin u chi hamapatasxanel miangamic return -1;
            else if (i === arr.length - 1)
            return -1;
        }
}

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
}

console.log(mySome([1,2,-1,4], (x) => x < 0 ));
console.log(mySome([1,2,3,4] , (x) => x < 0));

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
// [] mySome - y kta true vorovhetev chka paymany xaxtox element
//[] myEvery - in kta false vorovhetev datark zangvacum chka ev voch mi tar 
// vory bavararum e paymanin dra hamar kta false 
*/

//7
